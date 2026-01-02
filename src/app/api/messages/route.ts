import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/messages - Get messages for a user or a conversation
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('userId')
    const matchId = searchParams.get('matchId')

    if (!userId && !matchId) {
      return NextResponse.json(
        { error: 'userId or matchId is required' },
        { status: 400 }
      )
    }

    if (matchId) {
      // Get messages for a specific match/conversation
      const messages = await db.message.findMany({
        where: { matchId },
        orderBy: { createdAt: 'asc' }
      })

      return NextResponse.json({ messages })
    }

    // Get all conversations for a user
    // Find all messages where user is sender or receiver
    const messages = await db.message.findMany({
      where: {
        OR: [
          { senderId: userId! },
          { receiverId: userId! }
        ]
      },
      include: {
        sender: {
          include: {
            profile: true,
            photos: { where: { isPrimary: true } }
          }
        },
        receiver: {
          include: {
            profile: true,
            photos: { where: { isPrimary: true } }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    // Group by conversation (matchId)
    const conversations: any = {}
    messages.forEach(message => {
      const otherUserId = message.senderId === userId ? message.receiverId : message.senderId
      const key = message.matchId || `${userId}-${otherUserId}`

      if (!conversations[key]) {
        conversations[key] = {
          matchId: key,
          otherUserId,
          messages: [],
          lastMessage: message,
          unreadCount: 0
        }
      }

      conversations[key].messages.push(message)

      // Count unread messages
      if (message.receiverId === userId && !message.isRead) {
        conversations[key].unreadCount++
      }
    })

    return NextResponse.json({
      conversations: Object.values(conversations)
    })
  } catch (error) {
    console.error('Error fetching messages:', error)
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 })
  }
}

// POST /api/messages - Send a new message
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { senderId, receiverId, content, matchId } = body

    if (!senderId || !receiverId || !content) {
      return NextResponse.json(
        { error: 'senderId, receiverId, and content are required' },
        { status: 400 }
      )
    }

    // Create message
    const message = await db.message.create({
      data: {
        senderId,
        receiverId,
        content,
        matchId: matchId || `${senderId}-${receiverId}`,
        isRead: false
      },
      include: {
        sender: { include: { profile: true, photos: { where: { isPrimary: true } } } },
        receiver: { include: { profile: true, photos: { where: { isPrimary: true } } } }
      }
    })

    return NextResponse.json(message, { status: 201 })
  } catch (error) {
    console.error('Error creating message:', error)
    return NextResponse.json({ error: 'Failed to create message' }, { status: 500 })
  }
}

// PUT /api/messages - Mark messages as read
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { messageIds, matchId, userId } = body

    if (!messageIds && (!matchId || !userId)) {
      return NextResponse.json(
        { error: 'messageIds or (matchId and userId) are required' },
        { status: 400 }
      )
    }

    if (messageIds) {
      // Mark specific messages as read
      await db.message.updateMany({
        where: {
          id: { in: messageIds },
          receiverId: userId
        },
        data: { isRead: true }
      })
    } else if (matchId && userId) {
      // Mark all messages in a conversation as read for a user
      await db.message.updateMany({
        where: {
          matchId,
          receiverId: userId
        },
        data: { isRead: true }
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating messages:', error)
    return NextResponse.json({ error: 'Failed to update messages' }, { status: 500 })
  }
}

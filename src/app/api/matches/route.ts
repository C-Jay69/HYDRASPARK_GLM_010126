import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/matches - Get matches for a user
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    // Get matches where the user is either user1 or user2
    const matches = await db.match.findMany({
      where: {
        OR: [
          { user1Id: userId },
          { user2Id: userId }
        ],
        isActive: true
      },
      include: {
        // Get the other user's data
        user1: {
          include: {
            profile: true,
            photos: { where: { isPrimary: true } }
          }
        },
        user2: {
          include: {
            profile: true,
            photos: { where: { isPrimary: true } }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    // Transform matches to include the matched user's data
    const transformedMatches = matches.map(match => {
      const otherUser = match.user1Id === userId ? match.user2 : match.user1
      return {
        id: match.id,
        userId: otherUser.id,
        name: otherUser.name,
        displayName: otherUser.profile?.displayName || otherUser.name,
        age: otherUser.profile?.age,
        location: otherUser.profile?.location,
        bio: otherUser.profile?.bio,
        photos: otherUser.photos,
        isVerified: otherUser.profile?.isVerified,
        matchScore: match.matchScore,
        createdAt: match.createdAt
      }
    })

    return NextResponse.json({ matches: transformedMatches })
  } catch (error) {
    console.error('Error fetching matches:', error)
    return NextResponse.json({ error: 'Failed to fetch matches' }, { status: 500 })
  }
}

// POST /api/matches - Create a new match (used for testing/admin)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { user1Id, user2Id, matchScore } = body

    if (!user1Id || !user2Id) {
      return NextResponse.json({ error: 'Both user IDs are required' }, { status: 400 })
    }

    // Check if match already exists
    const existingMatch = await db.match.findFirst({
      where: {
        OR: [
          { user1Id, user2Id },
          { user1Id: user2Id, user2Id: user1Id }
        ]
      }
    })

    if (existingMatch) {
      return NextResponse.json({ error: 'Match already exists' }, { status: 400 })
    }

    // Create match
    const match = await db.match.create({
      data: {
        user1Id,
        user2Id,
        matchScore: matchScore || Math.floor(Math.random() * 30) + 65, // 65-95%
        isActive: true
      },
      include: {
        user1: { include: { profile: true } },
        user2: { include: { profile: true } }
      }
    })

    return NextResponse.json(match, { status: 201 })
  } catch (error) {
    console.error('Error creating match:', error)
    return NextResponse.json({ error: 'Failed to create match' }, { status: 500 })
  }
}

// DELETE /api/matches - Delete or deactivate a match
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const matchId = searchParams.get('id')

    if (!matchId) {
      return NextResponse.json({ error: 'Match ID is required' }, { status: 400 })
    }

    // Deactivate match instead of deleting
    await db.match.update({
      where: { id: matchId },
      data: { isActive: false }
    })

    return NextResponse.json({ message: 'Match deactivated successfully' })
  } catch (error) {
    console.error('Error deactivating match:', error)
    return NextResponse.json({ error: 'Failed to deactivate match' }, { status: 500 })
  }
}

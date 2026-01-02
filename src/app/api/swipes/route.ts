import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/swipes - Get swipes for a user
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('userId')
    const action = searchParams.get('action') // 'like', 'pass', 'spotlight', or all

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    const whereClause: any = { swiperId: userId }
    if (action && action !== 'all') {
      whereClause.action = action
    }

    const swipes = await db.swipe.findMany({
      where: whereClause,
      include: {
        swipee: {
          include: {
            profile: true,
            photos: { where: { isPrimary: true } }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ swipes })
  } catch (error) {
    console.error('Error fetching swipes:', error)
    return NextResponse.json({ error: 'Failed to fetch swipes' }, { status: 500 })
  }
}

// POST /api/swipes - Create a new swipe and check for match
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { swiperId, swipeeId, action } = body

    if (!swiperId || !swipeeId || !action) {
      return NextResponse.json(
        { error: 'swiperId, swipeeId, and action are required' },
        { status: 400 }
      )
    }

    // Check if swipe already exists
    const existingSwipe = await db.swipe.findUnique({
      where: {
        swiperId_swipeeId: {
          swiperId,
          swipeeId
        }
      }
    })

    if (existingSwipe) {
      return NextResponse.json({ error: 'Swipe already exists' }, { status: 400 })
    }

    // Create swipe
    const swipe = await db.swipe.create({
      data: {
        swiperId,
        swipeeId,
        action // 'like', 'pass', 'spotlight'
      }
    })

    // Check for match if action is 'like' or 'spotlight'
    let match = null
    let isMatch = false

    if (action === 'like' || action === 'spotlight') {
      // Check if swipee also liked swiper
      const reciprocalSwipe = await db.swipe.findFirst({
        where: {
          swiperId: swipeeId,
          swipeeId: swiperId,
          action: { in: ['like', 'spotlight'] }
        }
      })

      if (reciprocalSwipe) {
        isMatch = true

        // Check if match already exists
        const existingMatch = await db.match.findFirst({
          where: {
            OR: [
              { user1Id: swiperId, user2Id: swipeeId },
              { user1Id: swipeeId, user2Id: swiperId }
            ]
          }
        })

        if (!existingMatch) {
          // Calculate match score based on vibe answers
          const matchScore = await calculateMatchScore(swiperId, swipeeId)

          // Create match
          match = await db.match.create({
            data: {
              user1Id: swiperId,
              user2Id: swipeeId,
              matchScore,
              isActive: true
            },
            include: {
              user1: { include: { profile: true, photos: { where: { isPrimary: true } } } },
              user2: { include: { profile: true, photos: { where: { isPrimary: true } } } }
            }
          })
        } else {
          match = await db.match.findFirst({
            where: {
              OR: [
                { user1Id: swiperId, user2Id: swipeeId },
                { user1Id: swipeeId, user2Id: swiperId }
              ]
            },
            include: {
              user1: { include: { profile: true, photos: { where: { isPrimary: true } } } },
              user2: { include: { profile: true, photos: { where: { isPrimary: true } } } }
            }
          })
        }
      }
    }

    return NextResponse.json({
      swipe,
      isMatch,
      match
    })
  } catch (error) {
    console.error('Error creating swipe:', error)
    return NextResponse.json({ error: 'Failed to create swipe' }, { status: 500 })
  }
}

// Calculate match score based on vibe answers
async function calculateMatchScore(userId1: string, userId2: string): Promise<number> {
  try {
    // Get vibe answers for both users
    const [answers1, answers2] = await Promise.all([
      db.vibeAnswer.findMany({ where: { userId: userId1 } }),
      db.vibeAnswer.findMany({ where: { userId: userId2 } })
    ])

    // Count matching answers
    let matches = 0
    let total = 0

    for (const answer1 of answers1) {
      const answer2 = answers2.find(a => a.questionId === answer1.questionId)
      if (answer2) {
        total++
        // Simple matching: exact match = 100%, partial = 50%
        if (answer1.answer === answer2.answer) {
          matches++
        }
      }
    }

    // Calculate base score from vibe answers (minimum 65%)
    const vibeScore = total > 0 ? Math.floor((matches / total) * 100) : 75

    // Add some randomness to make it more realistic
    const finalScore = Math.max(65, Math.min(95, vibeScore + Math.floor(Math.random() * 15) - 5))

    return finalScore
  } catch (error) {
    console.error('Error calculating match score:', error)
    return 75 // Default score if calculation fails
  }
}

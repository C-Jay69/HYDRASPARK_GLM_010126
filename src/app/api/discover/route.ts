import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Calculate distance between two coordinates using Haversine formula (returns miles)
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959 // Earth's radius in miles
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c

  return distance
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180)
}

// GET /api/discover - Get potential matches for a user to swipe on
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('userId')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    // Get user's profile to understand preferences
    const currentUser = await db.user.findUnique({
      where: { id: userId },
      include: { profile: true }
    })

    if (!currentUser?.profile) {
      return NextResponse.json({ error: 'User profile not found' }, { status: 404 })
    }

    const { genderPreference, ageMin, ageMax, gender: currentGender, maxDistance, latitude, longitude } = currentUser.profile

    // Get users current user has already swiped on
    const swipedUsers = await db.swipe.findMany({
      where: { swiperId: userId },
      select: { swipeeId: true }
    })

    const swipedUserIds = new Set(swipedUsers.map(s => s.swipeeId))
    swipedUserIds.add(userId) // Don't show yourself

    // Build filter based on preferences
    const whereClause: any = {
      id: { notIn: Array.from(swipedUserIds) },
      profile: {
        age: {
          gte: ageMin || 18,
          lte: ageMax || 50
        }
      }
    }

    // Filter by gender preference
    if (genderPreference && genderPreference !== 'everyone') {
      if (genderPreference === 'men' || genderPreference === 'male') {
        whereClause.profile.gender = 'male'
      } else if (genderPreference === 'women' || genderPreference === 'female') {
        whereClause.profile.gender = 'female'
      }
    }

    // Get potential matches
    const skip = (page - 1) * limit

    const [users, total] = await Promise.all([
      db.user.findMany({
        where: whereClause,
        skip,
        take: limit,
        include: {
          profile: true,
          photos: { orderBy: { order: 'asc' } },
          vibeAnswers: true
        },
        orderBy: { createdAt: 'desc' }
      }),
      db.user.count({ where: whereClause })
    ])

    // Calculate vibe scores and filter by distance
    const usersWithScores = await Promise.all(
      users.map(async (user) => {
        const matchScore = await calculateMatchScore(userId, user.id)

        // Calculate distance if both users have coordinates
        let distance: number | null = null
        if (latitude && longitude && user.profile?.latitude && user.profile?.longitude) {
          distance = calculateDistance(
            latitude,
            longitude,
            user.profile.latitude,
            user.profile.longitude
          )
        }

        return {
          ...user,
          matchScore,
          distance,
          photos: user.photos
        }
      })
    )

    // Filter by distance if maxDistance is set
    const filteredUsers = maxDistance
      ? usersWithScores.filter((user: any) => {
          // Include user if:
          // 1. They have no coordinates (can't calculate distance), OR
          // 2. Current user has no coordinates, OR
          // 3. Distance is within maxDistance
          return user.distance === null || user.distance <= maxDistance
        })
      : usersWithScores

    // Sort by match score (highest first), then by distance
    filteredUsers.sort((a: any, b: any) => {
      // First sort by match score
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore
      }
      // If match scores are equal, sort by distance (closest first)
      if (a.distance !== null && b.distance !== null) {
        return a.distance - b.distance
      }
      return 0
    })

    // Calculate filtered total for pagination
    const filteredTotal = maxDistance
      ? filteredUsers.length // For accurate pagination, we'd need to pre-calculate
      : total

    return NextResponse.json({
      users: filteredUsers,
      pagination: {
        page,
        limit,
        total: filteredTotal,
        pages: Math.ceil(filteredTotal / limit)
      },
      filters: {
        maxDistance,
        genderPreference,
        ageRange: `${ageMin}-${ageMax}`
      }
    })
  } catch (error) {
    console.error('Error fetching discover users:', error)
    return NextResponse.json({ error: 'Failed to fetch discover users' }, { status: 500 })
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
        // Simple matching: exact match = 100%
        if (answer1.answer === answer2.answer) {
          matches++
        }
      }
    }

    // Calculate base score from vibe answers (minimum 65%)
    const vibeScore = total > 0 ? Math.floor((matches / total) * 100) : 75

    // Add some randomness to make it more realistic (range: 65-95%)
    const finalScore = Math.max(65, Math.min(95, vibeScore + Math.floor(Math.random() * 15) - 5))

    return finalScore
  } catch (error) {
    console.error('Error calculating match score:', error)
    return 75 // Default score if calculation fails
  }
}

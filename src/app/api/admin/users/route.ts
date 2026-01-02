import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/admin/users - Get all users with filtering and search
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get('search') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const status = searchParams.get('status') // 'all', 'verified', 'suspended', 'premium'
    const skip = (page - 1) * limit

    // Build where clause based on filters
    const whereClause: any = {}

    // Search filter
    if (search) {
      whereClause.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } }
      ]
    }

    // Status filter
    if (status === 'verified') {
      whereClause.profile = { isVerified: true }
    } else if (status === 'premium') {
      whereClause.subscription = { isActive: true }
    }

    const [users, total] = await Promise.all([
      db.user.findMany({
        where: whereClause,
        skip,
        take: limit,
        include: {
          profile: true,
          photos: { orderBy: { order: 'asc' } },
          subscription: true
        },
        orderBy: { createdAt: 'desc' }
      }),
      db.user.count({ where: whereClause })
    ])

    // Get counts for different statuses
    const [verifiedCount, premiumCount] = await Promise.all([
      db.profile.count({ where: { isVerified: true } }),
      db.subscription.count({ where: { isActive: true } })
    ])

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      },
      counts: {
        total,
        verified: verifiedCount,
        premium: premiumCount
      }
    })
  } catch (error) {
    console.error('Error fetching admin users:', error)
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })
  }
}

// PUT /api/admin/users - Update user (verify, suspend, edit)
export async function PUT(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('id')

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    const body = await request.json()
    const { action, data } = body

    if (action === 'verify') {
      // Verify user
      await db.profile.update({
        where: { userId },
        data: {
          isVerified: true,
          verifiedAt: new Date()
        }
      })
      return NextResponse.json({ message: 'User verified successfully' })
    }

    if (action === 'unverify') {
      // Unverify user
      await db.profile.update({
        where: { userId },
        data: {
          isVerified: false,
          verifiedAt: null
        }
      })
      return NextResponse.json({ message: 'User unverified successfully' })
    }

    if (action === 'suspend') {
      // Suspend user (delete their profile)
      await db.profile.delete({
        where: { userId }
      })
      return NextResponse.json({ message: 'User suspended successfully' })
    }

    if (action === 'unsuspend') {
      // Unsuspend user (restore their profile)
      const user = await db.user.findUnique({
        where: { id: userId },
        include: { profile: true }
      })

      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
      }

      // Only restore if profile was deleted
      if (!user.profile) {
        // Create basic profile
        await db.profile.create({
          data: {
            userId,
            displayName: data?.displayName || user.name || 'User',
            age: data?.age || 18,
            gender: data?.gender || 'other',
            bio: data?.bio || '',
            location: data?.location || '',
            genderPreference: 'everyone',
            ageMin: 18,
            ageMax: 50,
            isVerified: false
          }
        })
      }

      return NextResponse.json({ message: 'User unsuspended successfully' })
    }

    if (action === 'edit') {
      // Edit user profile
      await db.profile.update({
        where: { userId },
        data: {
          ...(data.displayName && { displayName: data.displayName }),
          ...(data.age && { age: data.age }),
          ...(data.gender && { gender: data.gender }),
          ...(data.bio !== undefined && { bio: data.bio }),
          ...(data.location && { location: data.location })
        }
      })

      // Update subscription if provided
      if (data.subscription) {
        const existingSubscription = await db.subscription.findUnique({
          where: { userId }
        })

        if (existingSubscription) {
          await db.subscription.update({
            where: { userId },
            data: {
              ...(data.subscription.isActive !== undefined && { isActive: data.subscription.isActive }),
              ...(data.subscription.planType && { planType: data.subscription.planType })
            }
          })
        } else if (data.subscription.isActive) {
          await db.subscription.create({
            data: {
              userId,
              ...data.subscription,
              startedAt: new Date()
            }
          })
        }
      }

      return NextResponse.json({ message: 'User updated successfully' })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 })
  }
}

// DELETE /api/admin/users - Delete user
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('id')

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    // Delete user (cascades to all related data)
    await db.user.delete({
      where: { id: userId }
    })

    return NextResponse.json({ message: 'User deleted successfully' })
  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 })
  }
}

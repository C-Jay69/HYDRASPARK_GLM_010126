import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/users - Get all users or a specific user
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('id')
    const email = searchParams.get('email')

    if (userId) {
      // Get specific user by ID
      const user = await db.user.findUnique({
        where: { id: userId },
        include: {
          profile: true,
          photos: { orderBy: { order: 'asc' } },
          vibeAnswers: true,
          subscription: true
        }
      })

      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
      }

      return NextResponse.json(user)
    }

    if (email) {
      // Get user by email
      const user = await db.user.findUnique({
        where: { email },
        include: {
          profile: true,
          photos: { orderBy: { order: 'asc' } },
          vibeAnswers: true,
          subscription: true
        }
      })

      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
      }

      return NextResponse.json(user)
    }

    // Get all users (with pagination)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const skip = (page - 1) * limit

    const [users, total] = await Promise.all([
      db.user.findMany({
        skip,
        take: limit,
        include: {
          profile: true,
          photos: { orderBy: { order: 'asc' } }
        },
        orderBy: { createdAt: 'desc' }
      }),
      db.user.count()
    ])

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })
  }
}

// POST /api/users - Create a new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, password, profileData } = body

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 })
    }

    // Create user with profile
    const user = await db.user.create({
      data: {
        email,
        name,
        password,
        profile: profileData ? {
          create: {
            displayName: profileData.displayName || name,
            age: profileData.age || 18,
            gender: profileData.gender,
            bio: profileData.bio || '',
            location: profileData.location || '',
            genderPreference: profileData.genderPreference || 'everyone',
            ageMin: profileData.ageMin || 18,
            ageMax: profileData.ageMax || 50,
            isVerified: false
          }
        } : undefined
      },
      include: {
        profile: true,
        photos: true,
        subscription: true
      }
    })

    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 })
  }
}

// PUT /api/users - Update a user
export async function PUT(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('id')

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    const body = await request.json()
    const { name, profileData, subscriptionData } = body

    // Update user
    const updateData: any = {}
    if (name) updateData.name = name

    const user = await db.user.update({
      where: { id: userId },
      data: updateData,
      include: { profile: true, subscription: true }
    })

    // Update profile if provided
    if (profileData) {
      await db.profile.update({
        where: { userId },
        data: {
          ...(profileData.displayName && { displayName: profileData.displayName }),
          ...(profileData.age && { age: profileData.age }),
          ...(profileData.gender && { gender: profileData.gender }),
          ...(profileData.bio !== undefined && { bio: profileData.bio }),
          ...(profileData.location && { location: profileData.location }),
          ...(profileData.genderPreference && { genderPreference: profileData.genderPreference }),
          ...(profileData.ageMin && { ageMin: profileData.ageMin }),
          ...(profileData.ageMax && { ageMax: profileData.ageMax }),
          ...(profileData.isVerified !== undefined && { isVerified: profileData.isVerified })
        }
      })
    }

    // Update subscription if provided
    if (subscriptionData) {
      const existingSubscription = await db.subscription.findUnique({
        where: { userId }
      })

      if (existingSubscription) {
        await db.subscription.update({
          where: { userId },
          data: subscriptionData
        })
      } else {
        await db.subscription.create({
          data: {
            userId,
            ...subscriptionData
          }
        })
      }
    }

    // Return updated user
    const updatedUser = await db.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        photos: { orderBy: { order: 'asc' } },
        subscription: true
      }
    })

    return NextResponse.json(updatedUser)
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 })
  }
}

// DELETE /api/users - Delete a user
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('id')

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    await db.user.delete({
      where: { id: userId }
    })

    return NextResponse.json({ message: 'User deleted successfully' })
  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 })
  }
}

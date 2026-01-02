import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Simple password verification (in production, use proper auth)
const ADMIN_EMAIL = 'admin@hydraspark.com'
const ADMIN_PASSWORD = 'HydraAdmin2025!'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      return NextResponse.json({
        success: true,
        email: ADMIN_EMAIL,
        message: 'Admin authenticated successfully'
      })
    }

    return NextResponse.json({
      success: false,
      message: 'Invalid credentials'
    }, { status: 401 })
  } catch (error) {
    console.error('Admin login error:', error)
    return NextResponse.json({ error: 'Login failed' }, { status: 500 })
  }
}

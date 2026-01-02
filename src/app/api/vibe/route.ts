import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/vibe - Get vibe questions or user's vibe answers
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('userId')

    if (userId) {
      // Get user's vibe answers
      const answers = await db.vibeAnswer.findMany({
        where: { userId },
        orderBy: { questionId: 'asc' }
      })

      return NextResponse.json({ answers })
    }

    // Return vibe questions
    const vibeQuestions = [
      {
        id: 1,
        question: 'Weekend plans?',
        options: ['Adventure time! 🎢', 'Netflix & chill 📺', 'Gym rat 💪', 'Social butterfly 🦋']
      },
      {
        id: 2,
        question: 'My love language is...',
        options: ['Physical touch 🤗', 'Words of affirmation 💬', 'Acts of service 🎁', 'Quality time ⏰']
      },
      {
        id: 3,
        question: 'Deal breaker?',
        options: ['Bad hygiene 🚫', 'Ghosting 👻', 'Poor communication 😶', 'Bad manners 🍴']
      },
      {
        id: 4,
        question: 'Dinner date type?',
        options: ['Fine dining 🍷', 'Tacos on the beach 🌮', 'Home cooked meal 🍳', 'Food truck tour 🚚']
      },
      {
        id: 5,
        question: 'My music vibe is...',
        options: ['Hip hop/R&B 🎤', 'Indie/Alternative 🎸', 'EDM/Pop 🎧', 'Everything 🎵']
      },
      {
        id: 6,
        question: 'Travel style?',
        options: ['Luxury resort 🏝️', 'Backpacking 🎒', 'Road trip 🚗', 'City explorer 🏙️']
      },
      {
        id: 7,
        question: 'Pet preference?',
        options: ['Dog person 🐕', 'Cat person 🐱', 'Both! 🐾', 'No pets please 🚫']
      },
      {
        id: 8,
        question: 'Social battery?',
        options: ['Extrovert - charge up! ⚡', 'Ambivert - balanced ⚖️', 'Introvert - recharge 🔋', 'Depends on the vibe 🤔']
      },
      {
        id: 9,
        question: 'Movie night pick?',
        options: ['Action/Adventure 💥', 'Rom-Com 😍', 'Horror/Thriller 😱', 'Documentary 🎬']
      },
      {
        id: 10,
        question: 'Exercise routine?',
        options: ['Gym daily 💪', 'Yoga/Pilates 🧘', 'Outdoor activities 🏃', 'Does walking count? 🚶']
      },
      {
        id: 11,
        question: 'Morning or night?',
        options: ['Early bird 🌅', 'Night owl 🦉', 'Somewhere in between 🌄', 'Depends on the day 📅']
      },
      {
        id: 12,
        question: 'Texting style?',
        options: ['Instant replier ⚡', 'Thoughtful responder 🤔', 'Emoji king/queen 😀', 'Short & sweet 💬']
      }
    ]

    return NextResponse.json({ questions: vibeQuestions })
  } catch (error) {
    console.error('Error fetching vibe data:', error)
    return NextResponse.json({ error: 'Failed to fetch vibe data' }, { status: 500 })
  }
}

// POST /api/vibe - Save vibe answers for a user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, answers } = body

    if (!userId || !answers || !Array.isArray(answers)) {
      return NextResponse.json(
        { error: 'userId and answers array are required' },
        { status: 400 }
      )
    }

    // Delete existing answers for this user
    await db.vibeAnswer.deleteMany({
      where: { userId }
    })

    // Create new answers
    const createdAnswers = await Promise.all(
      answers.map((answer: { questionId: number; answer: string }) =>
        db.vibeAnswer.create({
          data: {
            userId,
            questionId: answer.questionId,
            answer: answer.answer
          }
        })
      )
    )

    return NextResponse.json({ answers: createdAnswers }, { status: 201 })
  } catch (error) {
    console.error('Error saving vibe answers:', error)
    return NextResponse.json({ error: 'Failed to save vibe answers' }, { status: 500 })
  }
}

// PUT /api/vibe - Update specific vibe answers
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, questionId, answer } = body

    if (!userId || !questionId || !answer) {
      return NextResponse.json(
        { error: 'userId, questionId, and answer are required' },
        { status: 400 }
      )
    }

    // Upsert the answer
    const vibeAnswer = await db.vibeAnswer.upsert({
      where: {
        userId_questionId: {
          userId,
          questionId
        }
      },
      update: { answer },
      create: {
        userId,
        questionId,
        answer
      }
    })

    return NextResponse.json({ answer: vibeAnswer })
  } catch (error) {
    console.error('Error updating vibe answer:', error)
    return NextResponse.json({ error: 'Failed to update vibe answer' }, { status: 500 })
  }
}

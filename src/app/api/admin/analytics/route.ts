import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/admin/analytics - Get admin dashboard analytics
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const period = searchParams.get('period') || 'today' // today, week, month, all

    // Calculate date ranges
    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0)
    const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0)

    // Get user stats
    const totalUsers = await db.user.count()
    const activeUsers = await db.user.count({
      where: {
        createdAt: {
          gte: period === 'today' ? todayStart :
                 period === 'week' ? weekStart :
                 period === 'month' ? monthStart :
                 new Date(0)
        }
      }
    })
    const verifiedUsers = await db.profile.count({
      where: { isVerified: true }
    })

    // Get subscription stats
    const totalSubscriptions = await db.subscription.count()
    const activeSubscriptions = await db.subscription.count({
      where: { isActive: true }
    })
    const yearlySubscriptions = await db.subscription.count({
      where: { isActive: true, planType: 'yearly' }
    })
    const monthlySubscriptions = await db.subscription.count({
      where: { isActive: true, planType: 'monthly' }
    })

    // Calculate MRR (Monthly Recurring Revenue)
    const yearlyRevenue = yearlySubscriptions * 8.25 // $99/year = $8.25/month
    const monthlyRevenue = monthlySubscriptions * 14.99
    const mrr = yearlyRevenue + monthlyRevenue

    // Get match stats
    const totalMatches = await db.match.count()
    const newMatches = await db.match.count({
      where: {
        createdAt: {
          gte: period === 'today' ? todayStart :
                 period === 'week' ? weekStart :
                 period === 'month' ? monthStart :
                 new Date(0)
        }
      }
    })

    // Get swipe stats
    const totalSwipes = await db.swipe.count()
    const newSwipes = await db.swipe.count({
      where: {
        createdAt: {
          gte: period === 'today' ? todayStart :
                 period === 'week' ? weekStart :
                 period === 'month' ? monthStart :
                 new Date(0)
        }
      }
    })

    // Get message stats
    const totalMessages = await db.message.count()
    const newMessages = await db.message.count({
      where: {
        createdAt: {
          gte: period === 'today' ? todayStart :
                 period === 'week' ? weekStart :
                 period === 'month' ? monthStart :
                 new Date(0)
        }
      }
    })

    // Get daily stats for charts (last 30 days)
    const dailyStats = []
    for (let i = 29; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
      const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0)
      const dayEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59)

      const [dayUsers, daySwipes, dayMatches, dayMessages] = await Promise.all([
        db.user.count({
          where: {
            createdAt: { gte: dayStart, lte: dayEnd }
          }
        }),
        db.swipe.count({
          where: {
            createdAt: { gte: dayStart, lte: dayEnd }
          }
        }),
        db.match.count({
          where: {
            createdAt: { gte: dayStart, lte: dayEnd }
          }
        }),
        db.message.count({
          where: {
            createdAt: { gte: dayStart, lte: dayEnd }
          }
        })
      ])

      dailyStats.push({
        date: dayStart.toISOString().split('T')[0],
        users: dayUsers,
        swipes: daySwipes,
        matches: dayMatches,
        messages: dayMessages
      })
    }

    return NextResponse.json({
      // Overview stats
      overview: {
        totalUsers,
        activeUsers,
        verifiedUsers,
        totalMatches,
        newMatches,
        totalSwipes,
        newSwipes,
        totalMessages,
        newMessages
      },

      // Revenue stats
      revenue: {
        totalSubscriptions,
        activeSubscriptions,
        yearlySubscriptions,
        monthlySubscriptions,
        mrr: Math.round(mrr * 100) / 100,
        period
      },

      // Daily stats for charts
      dailyStats,

      // Growth metrics
      growth: {
        userGrowthPercent: totalUsers > 0 ? ((activeUsers / totalUsers) * 100).toFixed(1) : '0',
        matchGrowthRate: totalMatches > 0 ? ((newMatches / totalMatches) * 100).toFixed(1) : '0'
      }
    })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}

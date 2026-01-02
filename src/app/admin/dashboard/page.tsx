'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield, Users, Heart, MessageSquare, DollarSign,
  TrendingUp, Activity, Search, Filter, CheckCircle,
  XCircle, Lock, Unlock, Crown, LogOut,
  BarChart3, Mail, Check, MoreHorizontal
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type View = 'dashboard' | 'users'

export default function AdminDashboard() {
  const [currentView, setCurrentView] = useState<View>('dashboard')
  const [period, setPeriod] = useState('today')
  const [analytics, setAnalytics] = useState<any>(null)
  const [users, setUsers] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkAuth()
    loadAnalytics()
  }, [period])

  useEffect(() => {
    loadUsers()
  }, [searchTerm, statusFilter])

  const checkAuth = () => {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      window.location.href = '/admin'
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    window.location.href = '/admin'
  }

  const loadAnalytics = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/admin/analytics?period=${period}`)
      const data = await response.json()
      setAnalytics(data)
    } catch (error) {
      console.error('Error loading analytics:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const loadUsers = async () => {
    try {
      const response = await fetch(`/api/admin/users?search=${searchTerm}&status=${statusFilter}`)
      const data = await response.json()
      setUsers(data.users || [])
    } catch (error) {
      console.error('Error loading users:', error)
    }
  }

  const handleUserAction = async (userId: string, action: string) => {
    try {
      const response = await fetch(`/api/admin/users?id=${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action })
      })

      if (response.ok) {
        loadUsers()
        loadAnalytics()
      }
    } catch (error) {
      console.error('Error performing user action:', error)
    }
  }

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return
    }

    try {
      const response = await fetch(`/api/admin/users?id=${userId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        loadUsers()
        loadAnalytics()
      }
    } catch (error) {
      console.error('Error deleting user:', error)
    }
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-neutral-900/95 backdrop-blur-sm border-b-2 border-neutral-800 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 via-fuchsia-500 to-cyan-400 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">HYDRASPARK</h1>
              <p className="text-neutral-400 text-xs">Admin Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => setCurrentView('dashboard')}
              className={`${currentView === 'dashboard' ? 'text-amber-400' : 'text-neutral-400'}`}
            >
              <BarChart3 className="w-5 h-5" />
              <span className="ml-2 hidden sm:inline">Analytics</span>
            </Button>
            <Button
              variant="ghost"
              onClick={() => setCurrentView('users')}
              className={`${currentView === 'users' ? 'text-amber-400' : 'text-neutral-400'}`}
            >
              <Users className="w-5 h-5" />
              <span className="ml-2 hidden sm:inline">Users</span>
            </Button>
            <Button variant="ghost" onClick={handleLogout} className="text-red-400 hover:text-red-300">
              <LogOut className="w-5 h-5" />
              <span className="ml-2 hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 p-6 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {/* Dashboard View */}
          {currentView === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Period Selector */}
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Analytics Overview</h2>
                <Select value={period} onValueChange={(v: any) => setPeriod(v)}>
                  <SelectTrigger className="w-40 bg-neutral-900 border-neutral-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-neutral-900 border-neutral-700">
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="all">All Time</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Stats Grid */}
              {analytics && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Total Users */}
                  <Card className="bg-gradient-to-br from-blue-600/20 to-blue-600/5 border-2 border-blue-500/30 p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Users className="w-8 h-8 text-blue-400" />
                      <Badge className="bg-blue-500 text-white">
                        {analytics.overview.activeUsers}
                      </Badge>
                    </div>
                    <p className="text-3xl font-bold text-white">{analytics.overview.totalUsers}</p>
                    <p className="text-neutral-300 text-sm">Total Users</p>
                  </Card>

                  {/* Total Matches */}
                  <Card className="bg-gradient-to-br from-fuchsia-600/20 to-fuchsia-600/5 border-2 border-fuchsia-500/30 p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Heart className="w-8 h-8 text-fuchsia-400" />
                      <TrendingUp className="w-6 h-6 text-fuchsia-400" />
                    </div>
                    <p className="text-3xl font-bold text-white">{analytics.overview.totalMatches}</p>
                    <p className="text-neutral-300 text-sm">Total Matches</p>
                  </Card>

                  {/* Total Swipes */}
                  <Card className="bg-gradient-to-br from-cyan-600/20 to-cyan-600/5 border-2 border-cyan-500/30 p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Activity className="w-8 h-8 text-cyan-400" />
                      <Activity className="w-6 h-6 text-cyan-400" />
                    </div>
                    <p className="text-3xl font-bold text-white">{analytics.overview.totalSwipes}</p>
                    <p className="text-neutral-300 text-sm">Total Swipes</p>
                  </Card>

                  {/* Messages */}
                  <Card className="bg-gradient-to-br from-amber-600/20 to-amber-600/5 border-2 border-amber-500/30 p-6">
                    <div className="flex items-center justify-between mb-2">
                      <MessageSquare className="w-8 h-8 text-amber-400" />
                      <MessageSquare className="w-6 h-6 text-amber-400" />
                    </div>
                    <p className="text-3xl font-bold text-white">{analytics.overview.totalMessages}</p>
                    <p className="text-neutral-300 text-sm">Messages</p>
                  </Card>
                </div>
              )}

              {/* Revenue Card */}
              {analytics && (
                <Card className="bg-gradient-to-r from-amber-500 to-fuchsia-500 border-2 border-amber-400 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-10 h-10 text-white" />
                      <div>
                        <p className="text-neutral-200 text-sm">Monthly Recurring Revenue</p>
                        <p className="text-4xl font-bold text-white">
                          ${analytics.revenue.mrr?.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-white text-black font-bold text-base">
                      MRR
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div>
                      <p className="text-neutral-200 text-sm">Total Subscriptions</p>
                      <p className="text-2xl font-bold text-white">{analytics.revenue.totalSubscriptions}</p>
                    </div>
                    <div>
                      <p className="text-neutral-200 text-sm">Active Subscriptions</p>
                      <p className="text-2xl font-bold text-green-400">{analytics.revenue.activeSubscriptions}</p>
                    </div>
                    <div>
                      <p className="text-neutral-200 text-sm">Monthly Plans</p>
                      <p className="text-2xl font-bold text-cyan-400">{analytics.revenue.monthlySubscriptions}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-neutral-200 text-sm">Yearly Plans</p>
                        <p className="text-2xl font-bold text-fuchsia-400">{analytics.revenue.yearlySubscriptions}</p>
                      </div>
                      <div>
                        <p className="text-neutral-200 text-sm">Growth Rate</p>
                        <p className="text-2xl font-bold text-amber-400">
                          +{analytics.growth?.userGrowthPercent}%
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              )}
            </motion.div>
          )}

          {/* Users View */}
          {currentView === 'users' && (
            <motion.div
              key="users"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Search and Filter Bar */}
              <Card className="bg-neutral-900 border-2 border-neutral-700 p-4">
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search by name or email..."
                      className="w-full pl-10 pr-4 py-2 bg-neutral-950 border-2 border-neutral-600 text-white rounded-lg focus:border-blue-500"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={(v: any) => setStatusFilter(v)}>
                    <SelectTrigger className="w-48 bg-neutral-950 border-2 border-neutral-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-900 border-neutral-700">
                      <SelectItem value="all">All Users</SelectItem>
                      <SelectItem value="verified">Verified Only</SelectItem>
                      <SelectItem value="premium">Premium Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </Card>

              {/* Users List */}
              <div className="bg-neutral-900 border-2 border-neutral-700 rounded-lg overflow-hidden">
                <div className="max-h-[calc(100vh-280px)] overflow-y-auto">
                  <table className="w-full">
                    <thead className="bg-neutral-950 sticky top-0">
                      <tr className="text-left">
                        <th className="px-4 py-3 text-neutral-400 text-sm font-medium">User</th>
                        <th className="px-4 py-3 text-neutral-400 text-sm font-medium">Status</th>
                        <th className="px-4 py-3 text-neutral-400 text-sm font-medium">Subscription</th>
                        <th className="px-4 py-3 text-neutral-400 text-sm font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800">
                      {users.map((user: any) => (
                        <tr key={user.id} className="hover:bg-neutral-800 transition-colors">
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <Avatar className="w-10 h-10">
                                <AvatarImage src={user.photos?.[0]?.url} alt={user.name} />
                                <AvatarFallback className="text-black bg-neutral-500">
                                  {user.name?.[0] || 'U'}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-white">{user.profile?.displayName || user.name}</p>
                                <p className="text-sm text-neutral-400">{user.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex gap-2">
                              {user.profile?.isVerified && (
                                <Badge className="bg-cyan-500 text-black">Verified</Badge>
                              )}
                              {!user.profile && (
                                <Badge className="bg-red-600">Suspended</Badge>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            {user.subscription?.isActive ? (
                              <Badge className="bg-amber-400 text-black">
                                <Crown className="w-3 h-3 mr-1" />
                                Premium
                              </Badge>
                            ) : (
                              <span className="text-neutral-400 text-sm">Free</span>
                            )}
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedUser(user)
                                  setShowEditDialog(true)
                                }}
                                className="h-8 text-neutral-300 hover:text-white"
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                              {user.profile?.isVerified ? (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUserAction(user.id, 'unverify')}
                                  className="h-8 text-amber-400 hover:text-amber-300"
                                >
                                  <Unlock className="w-4 h-4" />
                                </Button>
                              ) : (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUserAction(user.id, 'verify')}
                                  className="h-8 text-green-400 hover:text-green-300"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                              )}
                              {!user.profile ? (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUserAction(user.id, 'unsuspend')}
                                  className="h-8 text-green-400 hover:text-green-300"
                                >
                                  <Unlock className="w-4 h-4" />
                                </Button>
                              ) : (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUserAction(user.id, 'suspend')}
                                  className="h-8 text-red-400 hover:text-red-300"
                                >
                                  <Lock className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {users.length === 0 && (
                  <div className="p-12 text-center text-neutral-400">
                    <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">No users found</p>
                    <p className="text-sm">Try adjusting your search or filters</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Edit User Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="bg-neutral-900 border-2 border-neutral-700 text-white max-w-md">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>
              Manage {selectedUser?.profile?.displayName || selectedUser?.name}'s account
            </DialogDescription>
          </DialogHeader>

          {selectedUser && (
            <div className="space-y-4 py-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-200">Display Name</label>
                <Input
                  type="text"
                  defaultValue={selectedUser.profile?.displayName || selectedUser.name}
                  placeholder="Display name"
                  className="bg-neutral-950 border-2 border-neutral-600 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-200">Bio</label>
                <textarea
                  defaultValue={selectedUser.profile?.bio || ''}
                  placeholder="User bio"
                  rows={3}
                  className="w-full px-4 py-2 bg-neutral-950 border-2 border-neutral-600 text-white rounded-lg focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-200">Location</label>
                <Input
                  type="text"
                  defaultValue={selectedUser.profile?.location || ''}
                  placeholder="Location"
                  className="bg-neutral-950 border-2 border-neutral-600 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-200">Subscription</label>
                <Select defaultValue={selectedUser.subscription?.isActive ? 'premium' : 'free'}>
                  <SelectTrigger className="bg-neutral-950 border-2 border-neutral-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-neutral-900 border-neutral-700">
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowEditDialog(false)}
                  className="flex-1 border-neutral-600 text-neutral-300"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    handleUserAction(selectedUser.id, 'edit')
                    setShowEditDialog(false)
                  }}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-fuchsia-500"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Simple Input component
function Input({ type, value, onChange, placeholder, className, defaultValue, rows }: any) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      defaultValue={defaultValue}
      placeholder={placeholder}
      className={className}
      rows={rows}
    />
  )
}

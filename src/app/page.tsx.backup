'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

// Types
type View = 'onboarding' | 'discover' | 'matches' | 'chat' | 'profile' | 'premium'

interface UserProfile {
  id: string
  name: string
  age: number
  location: string
  bio: string
  photos: string[]
  vibeScore: number
  isOnline: boolean
  isVerified: boolean
}

interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  timestamp: Date
  isRead: boolean
}

// Mock Data
const mockUsers: UserProfile[] = [
  {
    id: '1',
    name: 'Emma',
    age: 26,
    location: 'San Francisco, CA',
    bio: 'Adventure seeker 🏔️ Coffee enthusiast ☕ Always down for spontaneous road trips.',
    photos: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800'
    ],
    vibeScore: 85,
    isOnline: true,
    isVerified: true
  },
  {
    id: '2',
    name: 'Sophie',
    age: 24,
    location: 'New York, NY',
    bio: 'Artist 🎨 Dog mom 🐕 Netflix enthusiast.',
    photos: [
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800',
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=800',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800'
    ],
    vibeScore: 92,
    isOnline: true,
    isVerified: false
  },
  {
    id: '3',
    name: 'Maya',
    age: 28,
    location: 'Los Angeles, CA',
    bio: 'Yoga instructor 🧘‍♀️ Beach lover 🏖️ Plant-based foodie.',
    photos: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800',
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800'
    ],
    vibeScore: 78,
    isOnline: false,
    isVerified: true
  },
  {
    id: '4',
    name: 'Jessica',
    age: 25,
    location: 'Chicago, IL',
    bio: 'Music lover 🎵 Foodie 🍕 Always exploring the city.',
    photos: [
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800',
      'https://images.unsplash.com/photo-1518448445595-6bd48d789e8b?w=800',
      'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=800'
    ],
    vibeScore: 88,
    isOnline: true,
    isVerified: false
  }
]

const mockMatches: UserProfile[] = [
  mockUsers[0],
  mockUsers[1]
]

const mockMessages: { [userId: string]: Message[] } = {
  '1': [
    { id: '1', senderId: '1', receiverId: 'me', content: 'Hey! I saw you love hiking too! 🏔️', timestamp: new Date(Date.now() - 3600000), isRead: true },
    { id: '2', senderId: 'me', receiverId: '1', content: 'Yes! I absolutely love it. What\'s your favorite trail?', timestamp: new Date(Date.now() - 1800000), isRead: true },
    { id: '3', senderId: '1', receiverId: 'me', content: 'Half Dome is amazing! Have you been there?', timestamp: new Date(Date.now() - 600000), isRead: false }
  ],
  '2': [
    { id: '4', senderId: 'me', receiverId: '2', content: 'Your art is incredible!', timestamp: new Date(Date.now() - 86400000), isRead: true },
    { id: '5', senderId: '2', receiverId: 'me', content: 'Thank you so much! 🎨', timestamp: new Date(Date.now() - 82800000), isRead: true }
  ]
}

const currentUser = {
  name: 'Alex',
  age: 27,
  location: 'San Francisco, CA',
  bio: 'Tech enthusiast, adventure seeker, always curious.',
  photos: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800'],
  isVerified: false,
  isPremium: false,
  spotlightsUsed: 0,
  spotlightsMax: 1
}

// Vibe Questions
const vibeQuestions = [
  { id: 1, question: 'Weekend plans?', options: ['Adventure time! 🎢', 'Netflix & chill 📺', 'Gym rat 💪', 'Social butterfly 🦋'] },
  { id: 2, question: 'My love language is...', options: ['Physical touch 🤗', 'Words of affirmation 💬', 'Acts of service 🎁', 'Quality time ⏰'] },
  { id: 3, question: 'Deal breaker?', options: ['Bad hygiene 🚫', 'Ghosting 👻', 'Poor communication 😶', 'Bad manners 🍴'] },
  { id: 4, question: 'Dinner date type?', options: ['Fine dining 🍷', 'Tacos on the beach 🌮', 'Home cooked meal 🍳', 'Food truck tour 🚚'] },
  { id: 5, question: 'My music vibe is...', options: ['Hip hop/R&B 🎤', 'Indie/Alternative 🎸', 'EDM/Pop 🎧', 'Everything 🎵'] },
  { id: 6, question: 'Travel style?', options: ['Luxury resort 🏝️', 'Backpacking 🎒', 'Road trip 🚗', 'City explorer 🏙️'] },
  { id: 7, question: 'Pet preference?', options: ['Dog person 🐕', 'Cat person 🐱', 'Both! 🐾', 'No pets please 🚫'] },
  { id: 8, question: 'Social battery?', options: ['Extrovert - charge up! ⚡', 'Ambivert - balanced ⚖️', 'Introvert - recharge 🔋', 'Depends on the vibe 🤔'] },
  { id: 9, question: 'Movie night pick?', options: ['Action/Adventure 💥', 'Rom-Com 😍', 'Horror/Thriller 😱', 'Documentary 🎬'] },
  { id: 10, question: 'Exercise routine?', options: ['Gym daily 💪', 'Yoga/Pilates 🧘', 'Outdoor activities 🏃', 'Does walking count? 🚶'] },
  { id: 11, question: 'Morning or night?', options: ['Early bird 🌅', 'Night owl 🦉', 'Somewhere in between 🌄', 'Depends on the day 📅'] },
  { id: 12, question: 'Texting style?', options: ['Instant replier ⚡', 'Thoughtful responder 🤔', 'Emoji king/queen 😀', 'Short & sweet 💬'] }
]

export default function Home() {
  const [currentView, setCurrentView] = useState<View>('onboarding')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [matches, setMatches] = useState<UserProfile[]>(mockMatches)
  const [chatUserId, setChatUserId] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')
  const [messages, setMessages] = useState<{ [userId: string]: Message[] }>(mockMessages)
  const [showMatchModal, setShowMatchModal] = useState(false)
  const [matchedUser, setMatchedUser] = useState<UserProfile | null>(null)
  const [showPremium, setShowPremium] = useState(false)
  const [showSafetyGuard, setShowSafetyGuard] = useState(false)
  const [showSafetyGuardSetup, setShowSafetyGuardSetup] = useState(false)
  const [safetyGuardActive, setSafetyGuardActive] = useState(false)
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [editProfileData, setEditProfileData] = useState({
    displayName: '',
    age: 21,
    gender: '',
    bio: '',
    location: '',
    lookingFor: '',
    interests: ''
  })
  const [safetyCheckIn, setSafetyCheckIn] = useState({
    checkInTime: '',
    emergencyContacts: [{ name: '', phone: '', relationship: '' }]
  })

  // Onboarding state
  const [onboardingStep, setOnboardingStep] = useState(0)
  const [onboardingData, setOnboardingData] = useState({
    name: '',
    age: 21,
    gender: '',
    location: '',
    bio: '',
    genderPreference: '',
    ageMin: 18,
    ageMax: 50,
    maxDistance: 25
  })
  const [vibeAnswers, setVibeAnswers] = useState<{ [questionId: number]: string }>({})
  const [userPhotos, setUserPhotos] = useState<string[]>([])
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSwipe = (direction: 'left' | 'right' | 'up') => {
    if (direction === 'up') {
      if (currentUser.spotlightsUsed < currentUser.spotlightsMax) {
        console.log('Spotlight used')
      }
    } else if (direction === 'right') {
      const user = mockUsers[currentIndex]
      if (Math.random() > 0.5) {
        setMatchedUser(user)
        setShowMatchModal(true)
        setMatches(prev => [...prev, user])
      }
    }

    if (currentIndex < mockUsers.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      setCurrentIndex(0)
    }
  }

  const handleSendMessage = () => {
    if (!chatUserId || !newMessage.trim()) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      receiverId: chatUserId,
      content: newMessage,
      timestamp: new Date(),
      isRead: false
    }

    setMessages(prev => ({
      ...prev,
      [chatUserId]: [...(prev[chatUserId] || []), message]
    }))

    setNewMessage('')
  }

  const handleOnboardingNext = () => {
    if (onboardingStep < 7) {
      setOnboardingStep(prev => prev + 1)
    } else {
      setCurrentView('discover')
    }
  }

  const handleVibeAnswer = (questionId: number, answer: string) => {
    setVibeAnswers(prev => ({ ...prev, [questionId]: answer }))
  }

  const getVibeProgress = () => {
    return Object.keys(vibeAnswers).length / vibeQuestions.length * 100
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    const newFiles = Array.from(files)
    const totalPhotos = userPhotos.length + newFiles.length

    if (totalPhotos > 6) {
      alert('Maximum 6 photos allowed (1 thumbnail + 5 additional)')
      return
    }

    newFiles.forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setUserPhotos(prev => [...prev, result])
        setPhotoPreviews(prev => [...prev, result])
      }
      reader.readAsDataURL(file)
    })
  }

  const handleRemovePhoto = (index: number) => {
    setUserPhotos(prev => prev.filter((_, i) => i !== index))
    setPhotoPreviews(prev => prev.filter((_, i) => i !== index))
  }

  const handleSetPrimaryPhoto = (index: number) => {
    const newPhotos = [...userPhotos]
    const [primary, ...others] = newPhotos.filter((_, i) => i !== index)
    setUserPhotos([newPhotos[index], ...others])
    const newPreviews = [...photoPreviews]
    const [primaryPreview, ...othersPreview] = newPreviews.filter((_, i) => i !== index)
    setPhotoPreviews([newPreviews[index], ...othersPreview])
  }

  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-50 font-sans">
      {/* Match Modal */}
      <Dialog open={showMatchModal} onOpenChange={setShowMatchModal}>
        <DialogContent className="bg-neutral-900 border-2 border-amber-400 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-center text-amber-400">
              It's a Match! 💜
            </DialogTitle>
            <DialogDescription className="text-center text-lg text-neutral-200">
              You and {matchedUser?.name} liked each other!
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center gap-4 my-6">
            <Avatar className="w-24 h-24 ring-4 ring-fuchsia-500">
              <AvatarImage src={currentUser.photos[0]} alt="You" />
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
            <Avatar className="w-24 h-24 ring-4 ring-cyan-400">
              <AvatarImage src={matchedUser?.photos[0]} alt={matchedUser?.name} />
              <AvatarFallback>{matchedUser?.name?.[0]}</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex gap-3">
            <Button
              className="flex-1 bg-neutral-800 border-2 border-neutral-600 text-white hover:bg-neutral-700"
              onClick={() => setShowMatchModal(false)}
            >
              Keep Swiping
            </Button>
            <Button
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => {
                setChatUserId(matchedUser?.id || null)
                setShowMatchModal(false)
                setCurrentView('chat')
              }}
            >
              Send Message
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Onboarding View */}
      {currentView === 'onboarding' && (
        <motion.div
          key="onboarding"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="flex-1 flex items-center justify-center p-4"
        >
          <Card className="w-full max-w-md bg-neutral-900 border-2 border-neutral-700 p-8">
            {/* Progress Bar */}
            <div className="w-full bg-neutral-800 rounded-full h-3 mb-6">
              <motion.div
                className="bg-gradient-to-r from-blue-600 via-fuchsia-500 to-cyan-400 h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((onboardingStep + 1) / 8) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <AnimatePresence mode="wait">
              {onboardingStep === 0 && (
                <motion.div
                  key="step0"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <Sparkles className="w-16 h-16 mx-auto mb-4 text-amber-400" />
                    <h1 className="text-3xl font-bold mb-2 text-white">
                      Welcome to HYDRASPARK
                    </h1>
                    <p className="text-neutral-300 text-lg">
                      Find your electric match with our AI-powered vibe matching
                    </p>
                  </div>
                  <div className="space-y-4">
                    <Input
                      label="Your Name"
                      value={onboardingData.name}
                      onChange={(e) => setOnboardingData({ ...onboardingData, name: e.target.value })}
                      placeholder="Enter your name"
                    />
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-neutral-200">Age</label>
                      <input
                        type="number"
                        value={onboardingData.age}
                        onChange={(e) => setOnboardingData({ ...onboardingData, age: parseInt(e.target.value) || 18 })}
                        className="w-full px-4 py-3 bg-neutral-950 border-2 border-neutral-600 rounded-lg focus:outline-none focus:border-blue-500 text-white text-lg"
                        min="18"
                        max="100"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {onboardingStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-center text-white">What's your gender?</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {['Male', 'Female', 'Non-binary', 'Other'].map((option) => (
                      <button
                        key={option}
                        onClick={() => setOnboardingData({ ...onboardingData, gender: option })}
                        className={`p-4 rounded-lg border-2 transition-all text-lg font-medium ${
                          onboardingData.gender === option
                            ? 'border-blue-600 bg-blue-600/20 text-blue-400'
                            : 'border-neutral-600 bg-neutral-950 text-neutral-300 hover:border-neutral-500'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {onboardingStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-center text-white">Location</h2>
                  <Input
                    label="Your City"
                    value={onboardingData.location}
                    onChange={(e) => setOnboardingData({ ...onboardingData, location: e.target.value })}
                    placeholder="e.g., San Francisco, CA"
                  />
                </motion.div>
              )}

              {onboardingStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-center text-white">Who do you want to match with?</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {['Men', 'Women', 'Everyone'].map((option) => (
                      <button
                        key={option}
                        onClick={() => setOnboardingData({ ...onboardingData, genderPreference: option })}
                        className={`p-4 rounded-lg border-2 transition-all text-lg font-medium ${
                          onboardingData.genderPreference === option
                            ? 'border-fuchsia-500 bg-fuchsia-500/20 text-fuchsia-400'
                            : 'border-neutral-600 bg-neutral-950 text-neutral-300 hover:border-neutral-500'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  <div className="space-y-4 pt-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-neutral-200">
                        Age Range: {onboardingData.ageMin} - {onboardingData.ageMax}
                      </label>
                      <div className="flex gap-4">
                        <input
                          type="range"
                          min="18"
                          max="50"
                          value={onboardingData.ageMin}
                          onChange={(e) => setOnboardingData({ ...onboardingData, ageMin: parseInt(e.target.value) })}
                          className="flex-1 accent-blue-600"
                        />
                        <input
                          type="range"
                          min="18"
                          max="50"
                          value={onboardingData.ageMax}
                          onChange={(e) => setOnboardingData({ ...onboardingData, ageMax: parseInt(e.target.value) })}
                          className="flex-1 accent-fuchsia-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-neutral-200 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-amber-400" />
                        Match Distance: {onboardingData.maxDistance} miles
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {[25, 50, 75, 100].map((distance) => (
                          <button
                            key={distance}
                            onClick={() => setOnboardingData({ ...onboardingData, maxDistance: distance })}
                            className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                              onboardingData.maxDistance === distance
                                ? 'border-amber-400 bg-amber-400/20 text-amber-300'
                                : 'border-neutral-600 bg-neutral-950 text-neutral-300 hover:border-neutral-500'
                            }`}
                          >
                            {distance} mi
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {onboardingStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-center text-white">About You</h2>
                  <Textarea
                    value={onboardingData.bio}
                    onChange={(e) => setOnboardingData({ ...onboardingData, bio: e.target.value })}
                    placeholder="Tell us about yourself... What makes you unique? What are you looking for?"
                    className="min-h-[200px] bg-neutral-950 border-2 border-neutral-600 focus:border-blue-500 text-white"
                    maxLength={500}
                  />
                  <p className="text-sm text-neutral-400 text-right">{onboardingData.bio.length}/500</p>
                </motion.div>
              )}

              {onboardingStep === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-center text-white">Your Photos 📸</h2>
                  <p className="text-neutral-300 text-center mb-4">
                    Add up to 6 photos (1 thumbnail + 5 additional). Tap a photo to set it as your thumbnail.
                  </p>

                  {/* Photo Upload Button */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-neutral-600 bg-neutral-950 hover:border-blue-500 text-neutral-300"
                    disabled={photoPreviews.length >= 6}
                  >
                    <Camera className="w-5 h-5 mr-2" />
                    {photoPreviews.length >= 6 ? 'Maximum Photos Reached' : 'Add Photos'}
                  </Button>

                  {/* Photo Grid */}
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {photoPreviews.map((preview, index) => (
                      <div
                        key={index}
                        onClick={() => handleSetPrimaryPhoto(index)}
                        className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer transition-all ${
                          index === 0
                            ? 'border-4 border-amber-400'
                            : 'border-2 border-neutral-600 hover:border-neutral-500'
                        }`}
                      >
                        <img
                          src={preview}
                          alt={`Photo ${index + 1}`}
                          className="w-full h-full object-cover"
                        />

                        {/* Primary Badge */}
                        {index === 0 && (
                          <div className="absolute top-2 left-2 bg-amber-400 text-black px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            Thumbnail
                          </div>
                        )}

                        {/* Remove Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleRemovePhoto(index)
                          }}
                          className="absolute top-2 right-2 w-8 h-8 bg-red-600 hover:bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-4 h-4 text-white" />
                        </button>

                        {/* Set as Primary Overlay */}
                        {index !== 0 && (
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-white text-xs font-medium">Set as Thumbnail</span>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Add Photo Placeholder */}
                    {photoPreviews.length < 6 && (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="aspect-square rounded-lg border-2 border-dashed border-neutral-600 flex items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-neutral-800 transition-all"
                      >
                        <Plus className="w-12 h-12 text-neutral-400" />
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-neutral-400 text-center">
                    {photoPreviews.length}/6 photos uploaded
                  </p>
                </motion.div>
              )}

              {onboardingStep === 6 && (
                <motion.div
                  key="step6"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-white">Vibe Check ✨</h2>
                    <Badge className="bg-cyan-500 text-black font-bold text-base">
                      {Object.keys(vibeAnswers).length}/{vibeQuestions.length}
                    </Badge>
                  </div>
                  <div className="w-full bg-neutral-800 rounded-full h-2 mb-6">
                    <motion.div
                      className="bg-gradient-to-r from-fuchsia-500 to-cyan-400 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${getVibeProgress()}%` }}
                    />
                  </div>
                  <div className="space-y-4 max-h-64 overflow-y-auto">
                    {vibeQuestions.map((q) => (
                      <div key={q.id} className="space-y-2 p-4 bg-neutral-950 border border-neutral-700 rounded-lg">
                        <p className="font-medium text-white">{q.question}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {q.options.map((option) => (
                            <button
                              key={option}
                              onClick={() => handleVibeAnswer(q.id, option)}
                              className={`p-3 text-sm rounded-lg border transition-all ${
                                vibeAnswers[q.id] === option
                                  ? 'border-amber-400 bg-amber-400/20 text-amber-300'
                                  : 'border-neutral-600 text-neutral-300 hover:border-neutral-500'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {onboardingStep === 7 && (
                <motion.div
                  key="step7"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6 text-center"
                >
                  <Sparkles className="w-20 h-20 mx-auto mb-4 text-fuchsia-500" />
                  <h2 className="text-3xl font-bold text-white">You're All Set! 🎉</h2>
                  <p className="text-neutral-300 text-lg">
                    Your profile is ready. Start discovering people who match your vibe!
                  </p>
                  <div className="p-6 bg-neutral-950 border-2 border-neutral-700 rounded-lg">
                    <p className="text-cyan-400 text-3xl font-bold">
                      {mockUsers.length} potential matches nearby
                    </p>
                  </div>
                  {onboardingData.maxDistance && (
                    <p className="text-neutral-400 text-sm mt-4">
                      Showing matches within {onboardingData.maxDistance} miles
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-3 mt-8">
              {onboardingStep > 0 && (
                <Button
                  variant="outline"
                  className="flex-1 border-2 border-neutral-600 text-neutral-300 hover:bg-neutral-800 hover:text-white"
                  onClick={() => setOnboardingStep(prev => prev - 1)}
                >
                  Back
                </Button>
              )}
              <Button
                className="flex-1 bg-gradient-to-r from-blue-600 to-fuchsia-500 hover:opacity-90 text-white font-semibold text-lg"
                onClick={handleOnboardingNext}
                disabled={onboardingStep === 0 && !onboardingData.name}
              >
                {onboardingStep === 7 ? 'Start Matching' : 'Continue'}
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Main App View */}
      {currentView !== 'onboarding' && (
        <>
          {/* Header */}
          <header className="fixed top-0 left-0 right-0 bg-neutral-950/95 backdrop-blur-sm border-b-2 border-neutral-800 z-50">
            <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentView('discover')}
                className={`text-xl font-bold ${currentView === 'discover' ? 'text-blue-500' : 'text-white'}`}
              >
                HYDRASPARK
              </motion.button>

              <div className="flex items-center gap-2">
                {currentUser.isPremium && (
                  <Badge className="bg-amber-400 text-black font-bold">
                    <Crown className="w-3 h-3 mr-1" />
                    Premium
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowPremium(true)}
                  className="text-amber-400 hover:text-amber-300"
                >
                  <Crown className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 pt-20 pb-20">
            <div className="max-w-lg mx-auto">
              {/* Discover View */}
              {currentView === 'discover' && (
                <motion.div
                  key="discover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-[calc(100vh-9rem)] p-4"
                >
                  {currentIndex < mockUsers.length && (
                    <motion.div
                      key={mockUsers[currentIndex].id}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="h-full relative"
                    >
                      <Card className="h-full overflow-hidden bg-neutral-900 border-2 border-neutral-700">
                        {/* Photo */}
                        <div className="relative h-full">
                          <img
                            src={mockUsers[currentIndex].photos[0]}
                            alt={mockUsers[currentIndex].name}
                            className="w-full h-full object-cover"
                          />

                          {/* Gradient Overlay - stronger for better text readability */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />

                          {/* Profile Info */}
                          <div className="absolute bottom-0 left-0 right-0 p-6">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h2 className="text-3xl font-bold text-white">
                                  {mockUsers[currentIndex].name}, {mockUsers[currentIndex].age}
                                </h2>
                                <p className="text-neutral-200 flex items-center gap-1 text-lg">
                                  <span className="text-cyan-400 font-bold">●</span> {mockUsers[currentIndex].location}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                {mockUsers[currentIndex].isVerified && (
                                  <Badge className="bg-cyan-500 text-black font-bold">
                                    ✓ Verified
                                  </Badge>
                                )}
                                <Badge className="bg-amber-400 text-black font-bold">
                                  💫 {mockUsers[currentIndex].vibeScore}% Match
                                </Badge>
                              </div>
                            </div>
                            <p className="text-white text-lg mb-4">{mockUsers[currentIndex].bio}</p>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-center gap-4 mt-4">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleSwipe('left')}
                                className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center border-4 border-red-400 transition-colors shadow-lg"
                              >
                                <X className="w-8 h-8 text-white" />
                              </motion.button>

                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleSwipe('up')}
                                disabled={currentUser.spotlightsUsed >= currentUser.spotlightsMax && !currentUser.isPremium}
                                className="w-12 h-12 rounded-full bg-amber-500 hover:bg-amber-400 flex items-center justify-center border-4 border-amber-300 transition-colors shadow-lg"
                                title={currentUser.spotlightsUsed >= currentUser.spotlightsMax && !currentUser.isPremium ? 'Upgrade to Premium' : 'Spotlight (1/day)'}
                              >
                                <Zap className="w-6 h-6 text-black" />
                              </motion.button>

                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleSwipe('right')}
                                className="w-14 h-14 rounded-full bg-green-600 hover:bg-green-500 flex items-center justify-center border-4 border-green-400 transition-colors shadow-lg"
                              >
                                <Heart className="w-8 h-8 text-white" />
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  )}

                  {currentIndex >= mockUsers.length && (
                    <div className="h-full flex items-center justify-center text-center p-8">
                      <div>
                        <Flame className="w-20 h-20 mx-auto mb-4 text-fuchsia-500" />
                        <h2 className="text-2xl font-bold mb-2 text-white">You've seen everyone!</h2>
                        <p className="text-neutral-300 text-lg mb-4">Check back later for new matches</p>
                        <Button
                          onClick={() => setCurrentIndex(0)}
                          className="bg-gradient-to-r from-blue-600 to-fuchsia-500 text-white"
                        >
                          Start Over
                        </Button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Matches View */}
              {currentView === 'matches' && (
                <motion.div
                  key="matches"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4"
                >
                  <h1 className="text-2xl font-bold mb-6 text-white">
                    Your Matches {matches.length > 0 && <span className="text-cyan-400">({matches.length})</span>}
                  </h1>
                  <div className="space-y-4">
                    {matches.length === 0 ? (
                      <div className="text-center py-12 text-neutral-400">
                        <Flame className="w-16 h-16 mx-auto mb-4" />
                        <p className="text-lg">No matches yet. Keep swiping!</p>
                      </div>
                    ) : (
                      matches.map((match) => (
                        <motion.div
                          key={match.id}
                          whileHover={{ scale: 1.02 }}
                          className="p-4 bg-neutral-900 rounded-xl border-2 border-neutral-700 cursor-pointer hover:border-blue-500 transition-colors"
                          onClick={() => {
                            setChatUserId(match.id)
                            setCurrentView('chat')
                          }}
                        >
                          <div className="flex items-center gap-4">
                            <div className="relative">
                              <Avatar className="w-16 h-16">
                                <AvatarImage src={match.photos[0]} alt={match.name} />
                                <AvatarFallback className="text-black bg-neutral-500">{match.name[0]}</AvatarFallback>
                              </Avatar>
                              {match.isOnline && (
                                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-neutral-900" />
                              )}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-bold text-xl text-white">{match.name}, {match.age}</h3>
                              <p className="text-neutral-300">{match.location}</p>
                              {messages[match.id] && messages[match.id].length > 0 && (
                                <p className="text-cyan-400 text-sm truncate">
                                  {messages[match.id][messages[match.id].length - 1].content}
                                </p>
                              )}
                            </div>
                            <Button className="bg-blue-600 hover:bg-blue-500 text-white">
                              <MessageCircle className="w-5 h-5" />
                            </Button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}

              {/* Chat View */}
              {currentView === 'chat' && chatUserId && (
                <motion.div
                  key={`chat-${chatUserId}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="h-[calc(100vh-9rem)] flex flex-col"
                >
                  {/* Chat Header */}
                  <div className="p-4 border-b-2 border-neutral-800 bg-neutral-900">
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setChatUserId(null)
                        setCurrentView('matches')
                      }}
                      className="mb-2 text-neutral-300 hover:text-white"
                    >
                      ← Back to Matches
                    </Button>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={matches.find(m => m.id === chatUserId)?.photos[0]}
                          alt={matches.find(m => m.id === chatUserId)?.name}
                        />
                        <AvatarFallback className="text-black bg-neutral-500">
                          {matches.find(m => m.id === chatUserId)?.name?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-bold text-white text-lg">
                          {matches.find(m => m.id === chatUserId)?.name}, {matches.find(m => m.id === chatUserId)?.age}
                        </h3>
                        <p className="text-sm text-green-400 flex items-center gap-1">
                          <span className="w-2 h-2 bg-green-400 rounded-full" />
                          Online
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-950">
                    {messages[chatUserId]?.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] p-4 rounded-2xl ${
                            message.senderId === 'me'
                              ? 'bg-gradient-to-r from-blue-600 to-fuchsia-500 text-white'
                              : 'bg-neutral-800 text-white border-2 border-neutral-700'
                          }`}
                        >
                          <p className="text-base">{message.content}</p>
                          <p className="text-xs text-white/70 mt-1">
                            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 bg-neutral-900 border-t-2 border-neutral-800">
                    <div className="flex gap-2">
                      <Textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                        placeholder="Type a message..."
                        className="min-h-[50px] bg-neutral-950 border-2 border-neutral-600 text-white resize-none focus:border-blue-500"
                      />
                      <Button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className="bg-gradient-to-r from-blue-600 to-fuchsia-500 text-white"
                      >
                        <MessageCircle className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Profile View */}
              {currentView === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4"
                >
                  {/* Profile Header */}
                  <div className="text-center mb-6">
                    <div className="relative inline-block">
                      <Avatar className="w-32 h-32 ring-4 ring-fuchsia-500">
                        <AvatarImage src={currentUser.photos[0]} alt={currentUser.name} />
                        <AvatarFallback className="text-black bg-neutral-500 text-4xl">{currentUser.name[0]}</AvatarFallback>
                      </Avatar>
                      {currentUser.isVerified && (
                        <Badge className="absolute -bottom-1 -right-1 bg-cyan-500 text-black font-bold">
                          ✓ Verified
                        </Badge>
                      )}
                    </div>
                    <h1 className="text-3xl font-bold mt-3 mb-2 text-white">{currentUser.name}, {currentUser.age}</h1>
                    <p className="text-neutral-300 flex items-center justify-center gap-1 text-lg">
                      <span className="text-cyan-400 font-bold">●</span> {currentUser.location}
                    </p>
                  </div>

                  {/* About Me Card */}
                  <Card className="bg-neutral-900 border-2 border-neutral-700 p-6 mb-4">
                    <h2 className="font-bold mb-3 text-xl text-white flex items-center gap-2">
                      <User className="w-5 h-5 text-amber-400" />
                      About Me
                    </h2>
                    <div className="space-y-3">
                      <p className="text-neutral-200 text-base leading-relaxed">{currentUser.bio}</p>
                      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                        <div>
                          <p className="text-sm text-neutral-400 mb-1">Looking For</p>
                          <p className="text-white font-medium">Serious Relationship</p>
                        </div>
                        <div>
                          <p className="text-sm text-neutral-400 mb-1">Distance</p>
                          <p className="text-white font-medium flex items-center gap-1">
                            <span className="text-amber-400">📍</span> Up to {onboardingData.maxDistance || 25} miles
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <Card className="bg-neutral-900 border-2 border-neutral-700 p-6 text-center">
                      <p className="text-3xl font-bold text-fuchsia-500">{matches.length}</p>
                      <p className="text-sm text-neutral-300">Matches</p>
                    </Card>
                    <Card className="bg-neutral-900 border-2 border-neutral-700 p-6 text-center">
                      <p className="text-3xl font-bold text-cyan-400">
                        {currentUser.spotlightsUsed}/{currentUser.spotlightsMax}
                      </p>
                      <p className="text-sm text-neutral-300">Spotlights Today</p>
                    </Card>
                  </div>

                  {/* Safety Guard Toggle */}
                  <Card className="bg-gradient-to-r from-neutral-900 to-green-900/20 border-2 border-green-600/30 p-4 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Shield className="w-6 h-6 text-green-500" />
                        <div>
                          <h3 className="font-bold text-white text-lg">LLM Safety Guard</h3>
                          <p className="text-neutral-300 text-sm">
                            {safetyGuardActive ? 'Active - Protecting your dates' : 'Inactive - Tap to activate'}
                          </p>
                        </div>
                      </div>
                      <Button
                        onClick={() => setShowSafetyGuard(!showSafetyGuard)}
                        className={safetyGuardActive ? 'bg-green-600 text-white' : 'bg-neutral-800 text-green-400 border-2 border-green-500'}
                      >
                        {safetyGuardActive ? 'ON' : 'OFF'}
                      </Button>
                    </div>
                    {safetyGuardActive && (
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <p className="text-green-300 text-sm flex items-center gap-2">
                          <CheckCircle className="w-4 h-4" />
                          Scheduled check-ins: enabled for upcoming dates
                        </p>
                        <Button
                          variant="outline"
                          onClick={() => setShowSafetyGuardSetup(true)}
                          className="w-full border-green-500 text-green-400 hover:bg-green-500/10 mt-2"
                        >
                          Configure Check-ins & Emergency Contacts
                        </Button>
                      </div>
                    )}
                  </Card>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-fuchsia-500 text-white font-semibold py-4">
                      Edit Profile
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-2 border-amber-400 text-amber-400 hover:bg-amber-400/10"
                      onClick={() => setShowPremium(true)}
                    >
                      <Crown className="w-5 h-5 mr-2" />
                      {currentUser.isPremium ? 'Manage Premium' : 'Get Premium'}
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>
          </main>

          {/* Bottom Navigation */}
          <nav className="fixed bottom-0 left-0 right-0 bg-neutral-950/95 backdrop-blur-sm border-t-2 border-neutral-800">
            <div className="max-w-lg mx-auto px-4 py-2">
              <div className="flex items-center justify-around">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentView('discover')}
                  className={`p-3 rounded-lg transition-colors ${
                    currentView === 'discover' ? 'bg-blue-600/20 text-blue-500' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Flame className="w-6 h-6" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentView('matches')}
                  className={`p-3 rounded-lg transition-colors relative ${
                    currentView === 'matches' ? 'bg-fuchsia-500/20 text-fuchsia-500' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-6 h-6" />
                  {matches.length > 0 && (
                    <Badge className="absolute -top-1 -right-1 w-6 h-6 flex items-center justify-center p-0 bg-fuchsia-500 text-white text-xs font-bold">
                      {matches.length}
                    </Badge>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentView('chat')}
                  className={`p-3 rounded-lg transition-colors relative ${
                    currentView === 'chat' ? 'bg-cyan-500/20 text-cyan-400' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <MessageCircle className="w-6 h-6" />
                  {Object.values(messages).flat().filter(m => !m.isRead && m.senderId !== 'me').length > 0 && (
                    <Badge className="absolute -top-1 -right-1 w-6 h-6 flex items-center justify-center p-0 bg-cyan-500 text-black text-xs font-bold">
                      {Object.values(messages).flat().filter(m => !m.isRead && m.senderId !== 'me').length}
                    </Badge>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentView('profile')}
                  className={`p-3 rounded-lg transition-colors ${
                    currentView === 'profile' ? 'bg-amber-400/20 text-amber-400' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <User className="w-6 h-6" />
                </motion.button>
              </div>
            </div>
          </nav>
        </>
      )}

      {/* Edit Profile Dialog */}
      <Dialog open={showEditProfile} onOpenChange={setShowEditProfile}>
        <DialogContent className="bg-neutral-900 border-2 border-fuchsia-500 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              <User className="w-6 h-6 text-fuchsia-500" />
              Edit Profile
            </DialogTitle>
            <DialogDescription>
              Update your profile information
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Display Name */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-neutral-200">Display Name</label>
              <input
                type="text"
                value={editProfileData.displayName}
                onChange={(e) => setEditProfileData({ ...editProfileData, displayName: e.target.value })}
                placeholder="Your display name"
                className="w-full px-4 py-3 bg-neutral-950 border-2 border-neutral-600 text-white rounded-lg focus:border-blue-500"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-neutral-200">Age</label>
              <input
                type="number"
                value={editProfileData.age}
                onChange={(e) => setEditProfileData({ ...editProfileData, age: parseInt(e.target.value) || 21 })}
                min="18"
                max="100"
                className="w-full px-4 py-3 bg-neutral-950 border-2 border-neutral-600 text-white rounded-lg focus:border-blue-500"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-neutral-200">Gender</label>
              <div className="grid grid-cols-4 gap-3">
                {['Male', 'Female', 'Non-binary', 'Other'].map((gender) => (
                  <button
                    type="button"
                    key={gender}
                    onClick={() => setEditProfileData({ ...editProfileData, gender })}
                    className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                      editProfileData.gender === gender
                        ? 'border-fuchsia-500 bg-fuchsia-500/20 text-fuchsia-400'
                        : 'border-neutral-600 bg-neutral-950 text-neutral-300 hover:border-neutral-500'
                    }`}
                  >
                    {gender}
                  </button>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-neutral-200">Bio</label>
              <Textarea
                value={editProfileData.bio}
                onChange={(e) => setEditProfileData({ ...editProfileData, bio: e.target.value })}
                placeholder="Tell people about yourself..."
                className="min-h-[120px] bg-neutral-950 border-2 border-neutral-600 text-white focus:border-blue-500"
                maxLength={500}
              />
              <p className="text-sm text-neutral-400 text-right">{editProfileData.bio.length}/500</p>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-neutral-200 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                Location
              </label>
              <input
                type="text"
                value={editProfileData.location}
                onChange={(e) => setEditProfileData({ ...editProfileData, location: e.target.value })}
                placeholder="e.g., San Francisco, CA"
                className="w-full px-4 py-3 bg-neutral-950 border-2 border-neutral-600 text-white rounded-lg focus:border-blue-500"
              />
            </div>

            {/* Looking For */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-neutral-200">Looking For</label>
              <input
                type="text"
                value={editProfileData.lookingFor}
                onChange={(e) => setEditProfileData({ ...editProfileData, lookingFor: e.target.value })}
                placeholder="e.g., Serious relationship, Dating, Friends"
                className="w-full px-4 py-3 bg-neutral-950 border-2 border-neutral-600 text-white rounded-lg focus:border-blue-500"
              />
            </div>

            {/* Interests */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-neutral-200">Interests (comma separated)</label>
              <input
                type="text"
                value={editProfileData.interests}
                onChange={(e) => setEditProfileData({ ...editProfileData, interests: e.target.value })}
                placeholder="e.g., Hiking, Cooking, Travel, Music"
                className="w-full px-4 py-3 bg-neutral-950 border-2 border-neutral-600 text-white rounded-lg focus:border-blue-500"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowEditProfile(false)}
                className="flex-1 border-2 border-neutral-600 text-neutral-300 hover:bg-neutral-800"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  // Save profile (in production, call API)
                  currentUser.name = editProfileData.displayName
                  currentUser.bio = editProfileData.bio
                  currentUser.location = editProfileData.location
                  setShowEditProfile(false)
                }}
                className="flex-1 bg-gradient-to-r from-blue-600 to-fuchsia-500 text-white font-bold"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Safety Guard Setup Dialog */}
      <Dialog open={showSafetyGuardSetup} onOpenChange={setShowSafetyGuardSetup}>
        <DialogContent className="bg-neutral-900 border-2 border-green-500 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              <Shield className="w-6 h-6 text-green-500" />
              LLM Safety Guard Setup
            </DialogTitle>
            <DialogDescription>
              Configure automatic safety check-ins for your dates
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* How It Works */}
            <div className="p-4 bg-neutral-950 border-2 border-green-500/30 rounded-lg">
              <h3 className="font-bold text-lg mb-3 text-white">How Safety Guard Works:</h3>
              <ul className="space-y-2 text-neutral-200">
                <li className="flex items-start gap-2">
                  <span className="text-green-400">1.</span>
                  <span>Before your date, set a check-in time (e.g., 9PM)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">2.</span>
                  <span>At that time, our system will message you</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">3.</span>
                  <span>If you respond, the system knows you're safe</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">4.</span>
                  <span>If no response, it escalates to your emergency contacts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">5.</span>
                  <span>If still no response, we may contact 911 if deemed necessary</span>
                </li>
              </ul>
            </div>

            {/* Check-in Time */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-neutral-200 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                When would you like the check-in message? (Time before date starts)
              </label>
              <input
                type="time"
                value={safetyCheckIn.checkInTime}
                onChange={(e) => setSafetyCheckIn({ ...safetyCheckIn, checkInTime: e.target.value })}
                className="w-full px-4 py-3 bg-neutral-950 border-2 border-neutral-600 text-white rounded-lg focus:border-green-500 text-lg"
              />
              <p className="text-sm text-neutral-400 mt-1">Example: 21:00 for a 9PM date</p>
            </div>

            {/* Emergency Contacts */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-semibold mb-2 text-neutral-200 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-red-400" />
                  Emergency Contacts (Who should be contacted if you don't respond?)
                </label>
                <Button
                  onClick={() => setSafetyCheckIn({
                    ...safetyCheckIn,
                    emergencyContacts: [...safetyCheckIn.emergencyContacts, { name: '', phone: '', relationship: '' }]
                  })}
                  className="text-sm text-amber-400 hover:text-amber-300"
                >
                  Add Contact
                </Button>
              </div>

              {safetyCheckIn.emergencyContacts.map((contact, index) => (
                <div key={index} className="p-4 bg-neutral-950 border-2 border-neutral-700 rounded-lg mb-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-neutral-400 mb-1">Name</label>
                      <input
                        type="text"
                        value={contact.name}
                        onChange={(e) => {
                          const newContacts = [...safetyCheckIn.emergencyContacts]
                          newContacts[index].name = e.target.value
                          setSafetyCheckIn({ ...safetyCheckIn, emergencyContacts: newContacts })
                        }}
                        placeholder="Contact name"
                        className="w-full px-3 py-2 bg-neutral-900 border border-neutral-600 text-white text-sm rounded focus:border-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-neutral-400 mb-1">Phone</label>
                      <input
                        type="tel"
                        value={contact.phone}
                        onChange={(e) => {
                          const newContacts = [...safetyCheckIn.emergencyContacts]
                          newContacts[index].phone = e.target.value
                          setSafetyCheckIn({ ...safetyCheckIn, emergencyContacts: newContacts })
                        }}
                        placeholder="Phone number"
                        className="w-full px-3 py-2 bg-neutral-900 border border-neutral-600 text-white text-sm rounded focus:border-green-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-neutral-400 mb-1">Relationship</label>
                    <input
                      type="text"
                      value={contact.relationship}
                      onChange={(e) => {
                        const newContacts = [...safetyCheckIn.emergencyContacts]
                        newContacts[index].relationship = e.target.value
                        setSafetyCheckIn({ ...safetyCheckIn, emergencyContacts: newContacts })
                      }}
                      placeholder="e.g., Best friend, Parent, Sibling"
                      className="w-full px-3 py-2 bg-neutral-900 border border-neutral-600 text-white text-sm rounded focus:border-green-500"
                    />
                  </div>
                  <div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const newContacts = safetyCheckIn.emergencyContacts.filter((_, i) => i !== index)
                        setSafetyCheckIn({ ...safetyCheckIn, emergencyContacts: newContacts })
                      }}
                      className="text-red-400 hover:text-red-300"
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Warning */}
            <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-lg">
              <p className="text-red-300 text-sm flex items-start gap-2">
                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Important:</strong> Only add people you trust. This system will attempt to contact them if you don't respond to check-in messages. In extreme cases, we may contact emergency services with your location data.
                </span>
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowSafetyGuardSetup(false)}
                className="flex-1 border-2 border-neutral-600 text-neutral-300 hover:bg-neutral-800"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setSafetyGuardActive(true)
                  setShowSafetyGuardSetup(false)
                }}
                disabled={!safetyCheckIn.checkInTime || safetyCheckIn.emergencyContacts.length === 0}
                className="flex-1 bg-gradient-to-r from-green-600 to-cyan-500 text-white font-bold"
              >
                Activate Safety Guard
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Premium Sheet */}
      <Sheet open={showPremium} onOpenChange={setShowPremium}>
        <SheetContent className="bg-gradient-to-br from-neutral-900 to-neutral-950 border-l-2 border-amber-400 w-full max-w-md">
          <SheetHeader>
            <SheetTitle className="text-3xl font-bold flex items-center gap-2 text-white">
              <Crown className="w-8 h-8 text-amber-400" />
              HYDRASPARK Premium
            </SheetTitle>
            <SheetDescription className="text-lg text-neutral-200">
              Unlock the full dating experience
            </SheetDescription>
          </SheetHeader>

          <div className="mt-8 space-y-6">
            <div className="grid gap-4">
              <Card className="bg-neutral-950 border-2 border-amber-400 p-6 relative overflow-hidden">
                <Badge className="absolute top-4 right-4 bg-amber-400 text-black font-bold">
                  BEST VALUE
                </Badge>
                <h3 className="text-2xl font-bold mb-2 text-white">Yearly</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold text-white">$99</span>
                  <span className="text-neutral-300">/year</span>
                </div>
                <p className="text-sm text-green-400 mb-4 font-medium">Save $80 vs monthly</p>
                <ul className="space-y-2 text-sm mb-4 text-neutral-200">
                  <li>✓ Unlimited spotlights</li>
                  <li>✓ See who likes you</li>
                  <li>✓ Priority verification</li>
                  <li>✓ Ad-free experience</li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-amber-400 to-fuchsia-500 text-black font-bold">
                  Get Yearly - $8.25/mo
                </Button>
              </Card>

              <Card className="bg-neutral-950 border-2 border-neutral-700 p-6">
                <h3 className="text-2xl font-bold mb-2 text-white">Monthly</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold text-white">$14.99</span>
                  <span className="text-neutral-300">/month</span>
                </div>
                <ul className="space-y-2 text-sm mb-4 text-neutral-200">
                  <li>✓ Unlimited spotlights</li>
                  <li>✓ See who likes you</li>
                  <li>✓ Priority verification</li>
                </ul>
                <Button variant="outline" className="w-full border-2 border-blue-600 text-blue-500 hover:bg-blue-600 hover:text-white">
                  Get Monthly - $14.99
                </Button>
              </Card>
            </div>

            <div className="text-center text-sm text-neutral-400">
              <p>Secure payment via Stripe</p>
              <p>Cancel anytime. No hidden fees.</p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

// Helper Input Component
function Input({ label, value, onChange, placeholder, type = 'text' }: any) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2 text-neutral-200">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-neutral-950 border-2 border-neutral-600 rounded-lg focus:outline-none focus:border-blue-500 text-white text-lg"
      />
    </div>
  )
}

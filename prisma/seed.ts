import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Seed data for HYDRASPARK - 67 realistic profiles
const femaleNames = [
  'Emma', 'Sophie', 'Olivia', 'Isabella', 'Mia', 'Charlotte', 'Amelia', 'Harper', 'Evelyn', 'Abigail',
  'Emily', 'Elizabeth', 'Sofia', 'Avery', 'Ella', 'Scarlett', 'Grace', 'Lily', 'Aria', 'Chloe',
  'Victoria', 'Penelope', 'Layla', 'Zoey', 'Mila', 'Nora', 'Hazel', 'Riley', 'Aurora', 'Violet',
  'Nova', 'Isla', 'Quinn', 'Willow', 'Ruby', 'Daisy', 'Lucy', 'Piper', 'Stella', 'Luna'
]

const maleNames = [
  'Liam', 'Noah', 'James', 'William', 'Oliver', 'Benjamin', 'Elijah', 'Lucas', 'Mason', 'Logan',
  'Alexander', 'Ethan', 'Jacob', 'Michael', 'Daniel', 'Henry', 'Jackson', 'Sebastian', 'Aiden', 'Mateo',
  'Jack', 'Owen', 'Theodore', 'Levi', 'Samuel', 'Wyatt', 'John', 'Luke', 'Isaac', 'Caleb',
  'Ryan', 'Dylan', 'Cameron', 'Nathan', 'Chase', 'Kyle', 'Brandon', 'Kevin', 'Tyler', 'Jordan'
]

const locations = [
  'San Francisco, CA', 'Los Angeles, CA', 'New York, NY', 'Chicago, IL', 'Houston, TX',
  'Miami, FL', 'Seattle, WA', 'Denver, CO', 'Boston, MA', 'Austin, TX',
  'Portland, OR', 'Atlanta, GA', 'Phoenix, AZ', 'Nashville, TN', 'San Diego, CA'
]

const bios = [
  'Adventure seeker 🏔️ Coffee enthusiast ☕ Always down for spontaneous road trips.',
  'Artist 🎨 Dog mom 🐕 Netflix enthusiast.',
  'Yoga instructor 🧘‍♀️ Beach lover 🏖️ Plant-based foodie.',
  'Music lover 🎵 Foodie 🍕 Always exploring the city.',
  'Tech nerd 💻 Gym rat 💪 Looking for someone who can keep up.',
  'Travel addict ✈️ Photo enthusiast 📷 30+ countries and counting.',
  'Bookworm 📚 Wine lover 🍷 Cozy nights in.',
  'Fitness coach 🏋️ Nutrition guru 🥗 Health is wealth.',
  'Musician 🎸 Songwriter 🎤 Music is my life.',
  'Doctor 👨‍⚕️ Dog dad 🐕 Saving lives one shift at a time.',
  'Entrepreneur 💼 Coffee addict ☕ Building the future.',
  'Chef 👨‍🍳 Food critic 🍴 Cooking is my love language.',
  'Photographer 📷 Nature lover 🌲 Capturing moments.',
  'Dancer 💃 Yoga lover 🧘‍♀️ Movement is medicine.',
  'Engineer 🔧 Gamer 🎮 Building things, breaking games.',
  'Teacher 👩‍🏫 Plant mom 🌱 Growing minds and gardens.',
  'Lawyer ⚖️ Wine enthusiast 🍷 Fighting for justice.',
  'Architect 🏗️ Design lover 🎨 Building dreams.',
  'Writer ✍️ Coffee shop regular ☕ Crafting stories.',
  'Pilot ✈️ World traveler 🌍 Flying high.'
]

const vibeOptions = [
  'Adventure time! 🎢', 'Netflix & chill 📺', 'Gym rat 💪', 'Social butterfly 🦋',
  'Physical touch 🤗', 'Words of affirmation 💬', 'Acts of service 🎁', 'Quality time ⏰',
  'Bad hygiene 🚫', 'Ghosting 👻', 'Poor communication 😶', 'Bad manners 🍴',
  'Fine dining 🍷', 'Tacos on the beach 🌮', 'Home cooked meal 🍳', 'Food truck tour 🚚',
  'Hip hop/R&B 🎤', 'Indie/Alternative 🎸', 'EDM/Pop 🎧', 'Everything 🎵',
  'Luxury resort 🏝️', 'Backpacking 🎒', 'Road trip 🚗', 'City explorer 🏙️',
  'Dog person 🐕', 'Cat person 🐱', 'Both! 🐾', 'No pets please 🚫',
  'Extrovert - charge up! ⚡', 'Ambivert - balanced ⚖️', 'Introvert - recharge 🔋', 'Depends on the vibe 🤔',
  'Action/Adventure 💥', 'Rom-Com 😍', 'Horror/Thriller 😱', 'Documentary 🎬',
  'Gym daily 💪', 'Yoga/Pilates 🧘', 'Outdoor activities 🏃', 'Does walking count? 🚶',
  'Early bird 🌅', 'Night owl 🦉', 'Somewhere in between 🌄', 'Depends on the day 📅',
  'Instant replier ⚡', 'Thoughtful responder 🤔', 'Emoji king/queen 😀', 'Short & sweet 💬'
]

// Unsplash image URLs for diverse, realistic profiles
const femaleImages = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800',
  'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=800',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800',
  'https://images.unsplash.com/photo-1518448445595-6bd48d789e8b?w=800',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
  'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
  'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=800',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800',
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800',
  'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=800',
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800',
  'https://images.unsplash.com/photo-1514525253440-b393452e3383?w=800',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800',
  'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=800',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800',
  'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=800',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800'
]

const maleImages = [
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800',
  'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=800',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800',
  'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=800',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800',
  'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=800',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800',
  'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=800',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800',
  'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=800',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800',
  'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=800',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800',
  'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=800',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800',
  'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=800'
]

async function main() {
  console.log('🌱 Starting HYDRASPARK seed...')

  // Clear existing data
  await prisma.message.deleteMany()
  await prisma.match.deleteMany()
  await prisma.swipe.deleteMany()
  await prisma.vibeAnswer.deleteMany()
  await prisma.photo.deleteMany()
  await prisma.profile.deleteMany()
  await prisma.subscription.deleteMany()
  await prisma.user.deleteMany()

  console.log('✅ Cleared existing data')

  // Create 67 profiles (32 female, 35 male)
  const createdUsers: any[] = []

  // Female profiles
  for (let i = 0; i < 32; i++) {
    const age = Math.floor(Math.random() * (38 - 21 + 1)) + 21
    const name = femaleNames[i]
    const email = `${name.toLowerCase()}${age}@example.com`
    const location = locations[Math.floor(Math.random() * locations.length)]
    const bio = bios[Math.floor(Math.random() * bios.length)]

    const user = await prisma.user.create({
      data: {
        email,
        name,
        isAdmin: false,
        profile: {
          create: {
            displayName: name,
            age,
            gender: 'female',
            bio,
            location,
            genderPreference: Math.random() > 0.5 ? 'male' : 'everyone',
            ageMin: 18,
            ageMax: 50,
            isVerified: Math.random() > 0.7
          }
        },
        photos: {
          create: [
            { url: femaleImages[i], isPrimary: true, order: 0 },
            { url: femaleImages[(i + 1) % femaleImages.length], isPrimary: false, order: 1 },
            { url: femaleImages[(i + 2) % femaleImages.length], isPrimary: false, order: 2 }
          ]
        }
      }
    })

    // Add vibe answers
    for (let q = 1; q <= 12; q++) {
      const randomAnswer = vibeOptions[Math.floor(Math.random() * vibeOptions.length)]
      await prisma.vibeAnswer.create({
        data: {
          userId: user.id,
          questionId: q,
          answer: randomAnswer
        }
      })
    }

    createdUsers.push(user)
    console.log(`✅ Created female profile: ${name}, ${age}`)
  }

  // Male profiles
  for (let i = 0; i < 35; i++) {
    const age = Math.floor(Math.random() * (38 - 21 + 1)) + 21
    const name = maleNames[i]
    const email = `${name.toLowerCase()}${age}@example.com`
    const location = locations[Math.floor(Math.random() * locations.length)]
    const bio = bios[Math.floor(Math.random() * bios.length)]

    const user = await prisma.user.create({
      data: {
        email,
        name,
        isAdmin: false,
        profile: {
          create: {
            displayName: name,
            age,
            gender: 'male',
            bio,
            location,
            genderPreference: Math.random() > 0.5 ? 'female' : 'everyone',
            ageMin: 18,
            ageMax: 50,
            isVerified: Math.random() > 0.7
          }
        },
        photos: {
          create: [
            { url: maleImages[i], isPrimary: true, order: 0 },
            { url: maleImages[(i + 1) % maleImages.length], isPrimary: false, order: 1 },
            { url: maleImages[(i + 2) % maleImages.length], isPrimary: false, order: 2 }
          ]
        }
      }
    })

    // Add vibe answers
    for (let q = 1; q <= 12; q++) {
      const randomAnswer = vibeOptions[Math.floor(Math.random() * vibeOptions.length)]
      await prisma.vibeAnswer.create({
        data: {
          userId: user.id,
          questionId: q,
          answer: randomAnswer
        }
      })
    }

    createdUsers.push(user)
    console.log(`✅ Created male profile: ${name}, ${age}`)
  }

  // Create admin user
  const admin = await prisma.user.create({
    data: {
      email: 'admin@hydraspark.com',
      name: 'Admin',
      isAdmin: true,
      profile: {
        create: {
          displayName: 'Admin',
          age: 30,
          gender: 'other',
          bio: 'HYDRASPARK Admin',
          location: 'San Francisco, CA',
          genderPreference: 'everyone',
          ageMin: 18,
          ageMax: 50,
          isVerified: true
        }
      },
      photos: {
        create: [
          { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', isPrimary: true, order: 0 }
        ]
      }
    }
  })
  createdUsers.push(admin)
  console.log('✅ Created admin user')

  // Create demo user for testing
  const demoUser = await prisma.user.create({
    data: {
      email: 'demo@hydraspark.com',
      name: 'Alex',
      isAdmin: false,
      profile: {
        create: {
          displayName: 'Alex',
          age: 27,
          gender: 'male',
          bio: 'Tech enthusiast, adventure seeker, always curious. Looking for someone who loves exploring new places! 🌍',
          location: 'San Francisco, CA',
          genderPreference: 'female',
          ageMin: 21,
          ageMax: 35,
          isVerified: false
        }
      },
      photos: {
        create: [
          { url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800', isPrimary: true, order: 0 },
          { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', isPrimary: false, order: 1 }
        ]
      },
      subscription: {
        create: {
          isActive: false,
          planType: 'monthly'
        }
      }
    }
  })
  createdUsers.push(demoUser)
  console.log('✅ Created demo user: demo@hydraspark.com')

  // Add vibe answers for demo user
  for (let q = 1; q <= 12; q++) {
    const randomAnswer = vibeOptions[Math.floor(Math.random() * vibeOptions.length)]
    await prisma.vibeAnswer.create({
      data: {
        userId: demoUser.id,
        questionId: q,
        answer: randomAnswer
      }
    })
  }

  // Fetch all users with profiles for matching
  const allUsers = await prisma.user.findMany({
    include: { profile: true }
  })

  // Create 8 matches for demo user with high vibe score
  const matchableUsers = allUsers.filter(u => u.profile?.gender === 'female' && u.id !== demoUser.id)
  const demoMatches = matchableUsers.slice(0, 8)

  for (const matchUser of demoMatches) {
    // Calculate match score (65-95%)
    const matchScore = Math.floor(Math.random() * (95 - 65 + 1)) + 65

    // Create match
    await prisma.match.create({
      data: {
        user1Id: demoUser.id,
        user2Id: matchUser.id,
        matchScore,
        isActive: true
      }
    })

    // Create mutual swipes
    await prisma.swipe.create({
      data: {
        swiperId: demoUser.id,
        swipeeId: matchUser.id,
        action: 'like'
      }
    })
    await prisma.swipe.create({
      data: {
        swiperId: matchUser.id,
        swipeeId: demoUser.id,
        action: 'like'
      }
    })

    // Create some initial messages
    const messages = [
      'Hey! Great to match with you! 😊',
      'I saw you love hiking too! What\'s your favorite trail?',
      'Your profile is amazing! We should grab coffee sometime ☕',
      'Hi there! How\'s your day going?',
      'Love your bio! What kind of adventures do you like? 🏔️',
      'Hey! I think we have a lot in common',
      'Hi! I love your photos! 📸',
      'Hey there! Looking forward to getting to know you'
    ]

    const initialMessages = Math.floor(Math.random() * 3) + 1
    for (let m = 0; m < initialMessages; m++) {
      const isFromDemo = Math.random() > 0.5
      await prisma.message.create({
        data: {
          senderId: isFromDemo ? demoUser.id : matchUser.id,
          receiverId: isFromDemo ? matchUser.id : demoUser.id,
          content: messages[Math.floor(Math.random() * messages.length)],
          isRead: true,
          matchId: `${demoUser.id}-${matchUser.id}`
        }
      })
    }

    console.log(`✅ Created match: ${demoUser.name} + ${matchUser.profile.displayName} (${matchScore}%)`)
  }

  // Create some random matches between other users
  for (let i = 0; i < 15; i++) {
    const user1 = allUsers[Math.floor(Math.random() * allUsers.length)]
    const user2 = allUsers[Math.floor(Math.random() * allUsers.length)]

    if (user1.id !== user2.id && user1.profile?.gender !== user2.profile?.gender) {
      const existingMatch = await prisma.match.findFirst({
        where: {
          OR: [
            { user1Id: user1.id, user2Id: user2.id },
            { user1Id: user2.id, user2Id: user1.id }
          ]
        }
      })

      if (!existingMatch) {
        const matchScore = Math.floor(Math.random() * (95 - 65 + 1)) + 65
        await prisma.match.create({
          data: {
            user1Id: user1.id,
            user2Id: user2.id,
            matchScore,
            isActive: true
          }
        })

        await prisma.swipe.create({
          data: {
            swiperId: user1.id,
            swipeeId: user2.id,
            action: 'like'
          }
        })
        await prisma.swipe.create({
          data: {
            swiperId: user2.id,
            swipeeId: user1.id,
            action: 'like'
          }
        })

        console.log(`✅ Created random match: ${user1.profile?.displayName} + ${user2.profile?.displayName}`)
      }
    }
  }

  console.log('\n🎉 Seed completed!')
  console.log(`📊 Stats:`)
  console.log(`   - Users: ${createdUsers.length}`)
  console.log(`   - Profiles: ${createdUsers.length}`)
  console.log(`   - Matches: ${await prisma.match.count()}`)
  console.log(`   - Messages: ${await prisma.message.count()}`)
  console.log(`   - Vibe answers: ${await prisma.vibeAnswer.count()}`)
  console.log(`\n🔐 Demo credentials:`)
  console.log(`   Email: demo@hydraspark.com`)
  console.log(`   (No password required for demo)`)
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

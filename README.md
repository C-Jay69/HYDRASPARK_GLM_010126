# HYDRASPARK 💜⚡ - AI-Powered Dating Platform

A modern, production-ready dating platform built with Next.js 15, featuring vibe-based matching, real-time chat, and a stunning electric-blue themed UI.

## ✨ Features

### Core Functionality
- **5-Step Onboarding Flow** - Beautiful animated wizard with Framer Motion
- **Tinder-Style Swiping** - Gesture-based card stack with Like/Pass/Spotlight actions
- **Vibe Matching System** - 12 quirky personality questions powering 65-95% compatibility scores
- **Real-Time Matching** - Automatic match detection when both users like each other
- **Chat System** - Full messaging interface with unread indicators
- **Profile Management** - Complete profile creation and editing
- **Premium Subscription** - Monthly ($14.99) and yearly ($99) tiers with Stripe integration ready

### UI/UX
- **Brand Colors**: Electric Blue (#0000FF), Gold (#FFBF00), Magenta (#FF00FF), Cyan (#00FFFF)
- **Responsive Design** - Mobile-first approach, perfect on all devices
- **Smooth Animations** - Framer Motion transitions throughout
- **Dark Theme** - Premium dark mode aesthetic
- **shadcn/ui Components** - Beautiful, accessible components

## 🚀 Quick Start

### Prerequisites
- Bun runtime
- Node.js 18+

### Installation

1. **Clone and install dependencies:**
   ```bash
   bun install
   ```

2. **Set up the database:**
   ```bash
   bun run db:push
   ```

3. **Seed the database with test data:**
   ```bash
   bun run prisma/seed.ts
   ```

4. **Start the development server:**
   ```bash
   bun run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📊 Database Schema

### Models

**User**
- Authentication data (email, password)
- Admin role flag
- Relations to Profile, Photos, Swipes, Matches, Messages

**Profile**
- Extended user info (displayName, age, gender, bio, location)
- Preferences (genderPreference, ageMin, ageMax)
- Verification status
- Spotlight usage tracking

**Photo**
- User photos with ordering
- Primary photo flag

**Swipe**
- Swipe history (like/pass/spotlight)
- Bidirectional tracking

**Match**
- Mutual matches with compatibility score
- Active/inactive status

**Message**
- Chat messages
- Read status tracking

**VibeAnswer**
- Answers to 12 personality questions
- Powers matching algorithm

**Subscription**
- Premium subscription status
- Stripe integration fields

## 🔌 API Endpoints

### Users
- `GET /api/users` - List all users (with pagination)
- `GET /api/users?id=<id>` - Get specific user
- `GET /api/users?email=<email>` - Get user by email
- `POST /api/users` - Create new user
- `PUT /api/users?id=<id>` - Update user
- `DELETE /api/users?id=<id>` - Delete user

### Discover
- `GET /api/discover?userId=<id>` - Get potential matches based on preferences

### Swipes
- `GET /api/swipes?userId=<id>` - Get swipe history
- `POST /api/swipes` - Record a swipe (returns match if mutual like)

### Matches
- `GET /api/matches?userId=<id>` - Get user's matches
- `POST /api/matches` - Create a match (admin use)
- `DELETE /api/matches?id=<id>` - Deactivate a match

### Messages
- `GET /api/messages?userId=<id>` - Get all conversations
- `GET /api/messages?matchId=<id>` - Get messages for a conversation
- `POST /api/messages` - Send a message
- `PUT /api/messages` - Mark messages as read

### Vibe
- `GET /api/vibe` - Get vibe questions
- `GET /api/vibe?userId=<id>` - Get user's vibe answers
- `POST /api/vibe` - Save vibe answers
- `PUT /api/vibe` - Update specific vibe answer

## 🎨 Tech Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React

### Backend
- **Runtime**: Bun
- **API**: Next.js API Routes
- **Database**: SQLite (via Prisma)
- **ORM**: Prisma

### Other
- **Fonts**: Google Fonts (Montserrat, Inter)
- **Images**: Unsplash (royalty-free)
- **Code Quality**: ESLint

## 📁 Project Structure

```
hydraspark/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts               # Seed data with 69 profiles
├── src/
│   ├── app/
│   │   ├── api/              # API routes
│   │   │   ├── users/        # User management
│   │   │   ├── matches/      # Match management
│   │   │   ├── swipes/       # Swipe handling
│   │   │   ├── messages/     # Chat messages
│   │   │   ├── vibe/         # Vibe questions/answers
│   │   │   └── discover/     # Potential matches
│   │   ├── globals.css       # Global styles + brand colors
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Main app page
│   ├── components/
│   │   └── ui/               # shadcn/ui components
│   └── lib/
│       ├── db.ts              # Prisma client
│       └── utils.ts          # Utility functions
└── package.json
```

## 🎯 Demo Data

The seed script creates:

- **67 realistic user profiles** with:
  - Real Unsplash photos
  - Diverse ages (21-38)
  - Mix of genders
  - Unique bios
  - Locations in major US cities
  - Answers to all 12 vibe questions

- **1 admin user**: `admin@hydraspark.com`
- **1 demo user**: `demo@hydraspark.com` with:
  - 8 pre-created matches
  - Initial message threads
  - Vibe answers

## 🎨 Brand Guidelines

### Primary Colors
- **Electric Blue**: `#0000FF`
- **Gold**: `#FFBF00`
- **Magenta**: `#FF00FF`
- **Cyan**: `#00FFFF`

### Background Colors
- **Dark**: `#0f0f0f`
- **Darker**: `#1a1a1a`

### Typography
- **Headings**: Montserrat (Google Fonts)
- **Body**: Inter (Google Fonts)

## 🚧 Future Enhancements

### Planned Features
- [ ] WebSocket/Socket.IO for real-time chat
- [ ] WebRTC video calling with themed backgrounds
- [ ] "Two Truths One Lie" icebreaker game
- [ ] Stripe payment integration (test mode ready)
- [ ] Admin dashboard with analytics
- [ ] Location-based matching with geolocation
- [ ] Photo upload and verification
- [ ] Push notifications
- [ ] Advanced search and filters

### Technical Improvements
- [ ] Redis caching for match calculations
- [ ] PostgreSQL for production
- [ ] Rate limiting on API endpoints
- [ ] Comprehensive error handling
- [ ] Integration tests
- [ ] Performance optimization

## 📝 Environment Variables

Create a `.env` file in the root:

```env
DATABASE_URL="file:./db/custom.db"

# For Stripe (when implementing payments)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# For Email (when implementing notifications)
SMTP_HOST="smtp.example.com"
SMTP_PORT="587"
SMTP_USER="noreply@hydraspark.com"
SMTP_PASS="your_password"
```

## 🧪 Testing

### Run Seed Data
```bash
bun run prisma/seed.ts
```

### Lint Code
```bash
bun run lint
```

### Check Database
```bash
# View database
sqlite3 db/custom.db
```

## 📄 License

MIT License - Feel free to use this project for learning and development.

## 🙏 Acknowledgments

- **Unsplash** - For beautiful, royalty-free photos
- **shadcn/ui** - For the amazing UI components
- **Framer Motion** - For smooth animations
- **Prisma** - For the excellent ORM

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**HYDRASPARK** - Find Your Electric Match ⚡💜

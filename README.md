# Multi-Insurance Mobile Application

A production-grade mobile application for managing multiple insurance types including Health, Car, Travel, and Life Insurance.

## 📱 Project Structure

```
Multi-Insurance-App/
├── mobile-app/              # Expo React Native Application
│   ├── app/                 # Expo Router (file-based routing)
│   │   ├── (auth)/         # Authentication screens
│   │   │   ├── login.tsx
│   │   │   ├── register.tsx
│   │   │   └── otp.tsx
│   │   ├── (tabs)/         # Main tab navigation
│   │   │   ├── index.tsx   # Home
│   │   │   ├── policies.tsx
│   │   │   ├── claims.tsx
│   │   │   ├── payments.tsx
│   │   │   └── profile.tsx
│   │   └── _layout.tsx
│   ├── components/          # Reusable UI components
│   └── theme/              # Design system (optional)
│
└── insurance-backend/       # NestJS Backend (to be set up)
    └── (backend files)
```

## ✨ Features Implemented

### Mobile App Screens

#### 🏠 Home Screen
- Welcome section with app introduction
- Quick action buttons (Sign In / Sign Up)
- Insurance type cards (Health, Car, Travel, Life)
- Feature highlights (Easy Payments, Quick Claims, Notifications, Security)

#### 📄 Policies Screen
- List of active insurance policies
- Policy details (coverage, premium, expiry date)
- Status badges
- Browse plans button
- Empty state for new users

#### 📋 Claims Screen
- List of submitted claims
- Claim status tracking (Submitted, Under Review, Approved, Rejected, Paid)
- Status color coding
- Document count
- Claim amount display
- Submit new claim button

#### 💳 Payments Screen
- Payment history with details
- Summary card showing total paid
- Payment statistics (Completed/Pending)
- Payment method information
- Transaction ID tracking
- Status indicators

#### 👤 Profile Screen
- User profile information
- Avatar with initials
- Quick stats (Active Policies, Total Claims)
- Account settings menu
- App information
- Logout functionality

#### 🔐 Authentication Screens
- **Login**: Email and password authentication
- **Register**: Full registration form (name, email, phone, password)
- **OTP**: Placeholder for OTP verification

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- npm or yarn
- Expo CLI
- iOS Simulator (macOS) or Android Emulator

### Installation

1. **Install dependencies**:
```bash
cd mobile-app
npm install
```

2. **Install additional required packages**:
```bash
npm install @react-native-async-storage/async-storage @hookform/resolvers
```

3. **Start the development server**:
```bash
npm start
```

4. **Run on platform**:
- Press `i` for iOS
- Press `a` for Android
- Press `w` for web

## 📦 Tech Stack

### Mobile (Implemented)
- **Framework**: Expo 54 with React Native 0.81
- **Routing**: Expo Router (file-based routing)
- **Language**: TypeScript
- **UI**: React Native components with StyleSheet
- **Dependencies**:
  - React Query (for server state)
  - Zustand (for client state)
  - Axios (for API calls)
  - React Hook Form + Zod (for form validation)
  - NativeWind/Tailwind CSS (for styling)

### Backend (To Be Implemented)
- **Framework**: NestJS
- **Database**: PostgreSQL with Prisma ORM
- **Caching**: Redis
- **Authentication**: JWT
- **Background Jobs**: BullMQ
- **File Storage**: AWS S3

## 🎨 Design System

### Colors
- **Primary**: #2196F3 (Blue)
- **Success**: #4CAF50 (Green)
- **Warning**: #FF9800 (Orange)
- **Error**: #F44336 (Red)
- **Neutral**: Various shades of gray

### Insurance Type Colors
- **Health**: #4CAF50 (Green)
- **Car**: #2196F3 (Blue)
- **Travel**: #FF9800 (Orange)
- **Life**: #9C27B0 (Purple)

### Typography
- **Title**: 32px, bold
- **Subtitle**: 20px, bold
- **Body**: 16px, regular
- **Caption**: 12-14px

## 📱 Screens Overview

### 1. Home (index.tsx)
Welcome screen with insurance types and quick actions

### 2. Policies (policies.tsx)
Manage and view insurance policies

### 3. Claims (claims.tsx)
Submit and track insurance claims

### 4. Payments (payments.tsx)
View payment history and manage payments

### 5. Profile (profile.tsx)
User profile and app settings

### 6. Login (auth/login.tsx)
User authentication

### 7. Register (auth/register.tsx)
New user registration

## 🔄 Navigation Flow

```
App Launch
    ↓
Login/Register (Auth Group)
    ↓
Home (Tab Navigation)
    ├── Policies
    ├── Claims
    ├── Payments
    └── Profile
```

## 🎯 Next Steps

### Backend Setup (Required)
```bash
# 1. Create NestJS backend
npx @nestjs/cli new insurance-backend --package-manager npm --skip-git

# 2. Install backend dependencies
cd insurance-backend
npm install @prisma/client @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt @nestjs/bull bullmq ioredis @nestjs/config class-validator class-transformer @aws-sdk/client-s3 multer

# 3. Install dev dependencies
npm install -D prisma @types/passport-jwt @types/bcrypt @types/multer
```

### API Integration
1. Set up API endpoints in backend
2. Connect mobile app to backend
3. Implement real authentication
4. Add data persistence

### Features to Implement
- [ ] Real API integration
- [ ] Policy purchase flow
- [ ] Claim submission with document upload
- [ ] Payment processing
- [ ] Push notifications
- [ ] Dark mode support
- [ ] Offline support
- [ ] Error handling
- [ ] Loading states
- [ ] Form validation

## 🧪 Testing

```bash
# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

## 📝 Environment Variables

Create a `.env` file in the mobile-app directory:

```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

## 🤝 Contributing

This is a production-grade architecture designed for:
- **Scalability**: Modular structure for easy feature addition
- **Maintainability**: Clean code with TypeScript
- **Modularity**: Feature-based organization
- **Reusability**: Component-based UI

## 📄 License

© 2025 Multi-Insurance App

## 🆘 Support

For issues or questions:
1. Check the [ARCHITECTURE.md](./ARCHITECTURE.md) documentation
2. Review the [SETUP.md](./SETUP.md) guide
3. Check Expo documentation
4. Open an issue in the repository

---

**Built with Expo Router, React Native, and TypeScript** ❤️

# Multi-Insurance Mobile Application - Architecture Documentation

## Overview

This document outlines the production-grade architecture implemented for the Multi-Insurance Mobile Application. The architecture is designed to be scalable, modular, and maintainable, following clean architecture principles and feature-based modules.

## Tech Stack

### Mobile Application
- **Framework**: Expo with React Native
- **Routing**: Expo Router (file-based routing)
- **Language**: TypeScript
- **State Management**:
  - React Query (server state)
  - Zustand (client state)
- **API Client**: Axios with interceptors
- **Styling**: NativeWind / Tailwind CSS
- **Forms**: React Hook Form with Zod validation

### Backend (To be implemented)
- **Framework**: NestJS
- **Database**: PostgreSQL with Prisma ORM
- **Caching**: Redis
- **Authentication**: JWT
- **Background Jobs**: BullMQ
- **File Storage**: AWS S3

## Project Structure

```
mobile-app/
├── app/                           # Expo Router (routing layer only)
│   ├── (auth)/                   # Auth group
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── otp.tsx
│   ├── (tabs)/                   # Main tabs
│   │   ├── _layout.tsx
│   │   ├── index.tsx             # Home
│   │   ├── policies.tsx
│   │   ├── claims.tsx
│   │   ├── payments.tsx
│   │   └── profile.tsx
│   └── _layout.tsx               # Root layout
│
├── src/                          # Source code
│   ├── core/                     # Core functionality
│   │   └── api/
│   │       ├── axiosClient.ts    # Axios instance with interceptors
│   │       └── services/         # API services
│   │           ├── auth.service.ts
│   │           ├── policy.service.ts
│   │           ├── claim.service.ts
│   │           ├── payment.service.ts
│   │           └── notification.service.ts
│   │
│   ├── modules/                  # Feature modules
│   │   ├── auth/
│   │   │   ├── screens/
│   │   │   │   ├── LoginScreen.tsx
│   │   │   │   └── RegisterScreen.tsx
│   │   │   └── hooks/
│   │   │       └── useAuth.ts
│   │   ├── policies/
│   │   │   └── screens/
│   │   │       └── PoliciesListScreen.tsx
│   │   └── claims/
│   │       └── screens/
│   │           └── ClaimsListScreen.tsx
│   │
│   ├── store/                    # Zustand stores
│   │   ├── authStore.ts
│   │   ├── notificationStore.ts
│   │   └── index.ts
│   │
│   ├── ui/                       # UI components (abstraction layer)
│   │   ├── atoms/                # Atomic components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Text.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Loader.tsx
│   │   │   ├── Divider.tsx
│   │   │   └── index.ts
│   │   ├── molecules/            # Molecule components
│   │   │   ├── FormField.tsx
│   │   │   ├── PolicyCard.tsx
│   │   │   ├── ClaimCard.tsx
│   │   │   ├── InsuranceTypeCard.tsx
│   │   │   ├── PaymentCard.tsx
│   │   │   └── index.ts
│   │   ├── organisms/            # Organism components
│   │   │   ├── Header.tsx
│   │   │   ├── DocumentUploader.tsx
│   │   │   └── index.ts
│   │   └── index.ts
│   │
│   ├── theme/                    # Design system
│   │   ├── tokens.ts             # Design tokens
│   │   └── theme-provider.tsx    # Theme provider
│   │
│   ├── providers/                # Context providers
│   │   ├── QueryProvider.tsx
│   │   ├── AppProviders.tsx
│   │   └── index.ts
│   │
│   └── types/                    # TypeScript types
│       └── index.ts
```

## Key Architecture Decisions

### 1. Separation of Concerns
- **Routing Layer** (`app/`): Only handles routing, re-exports screens from modules
- **Business Logic** (`src/modules/`): Contains all feature-specific logic
- **UI Layer** (`src/ui/`): Abstracted components that can be replaced without changing business logic

### 2. State Management Strategy

#### Server State (React Query)
- Handles API data fetching, caching, and synchronization
- Automatic request deduplication
- Background refetching
- Optimistic updates

#### Client State (Zustand)
- `authStore`: Authentication state and user data
- `notificationStore`: Notification management
- Persisted to AsyncStorage for offline support

### 3. API Layer Architecture

#### Axios Client Features
- Automatic JWT token injection
- Token refresh on 401 errors
- Request/response interceptors
- Error handling
- Request/response logging in development

#### API Services
Organized by domain:
- `authService`: Login, register, OTP, profile management
- `policyService`: Insurance plans, policy purchase, renewal
- `claimService`: Claim submission, document upload, status tracking
- `paymentService`: Payment processing, history
- `notificationService`: Notification management, push tokens

### 4. Design System

#### Design Tokens
- Colors (primary, secondary, neutral, semantic, insurance types)
- Typography (font sizes, weights, line heights)
- Spacing (consistent spacing scale)
- Border radius
- Shadows
- Dark mode support

#### Atomic Design Pattern
- **Atoms**: Button, Input, Text, Badge, Avatar, Loader, Divider
- **Molecules**: FormField, PolicyCard, ClaimCard, InsuranceTypeCard, PaymentCard
- **Organisms**: Header, DocumentUploader

### 5. Type Safety
Complete TypeScript coverage with:
- API request/response types
- Domain entity types
- Component prop types
- Store state types

## Implemented Features

### ✅ MILESTONE 0: Project Initialization
- [x] Mobile app initialized with Expo
- [x] All dependencies installed
- [x] Folder structure created

### ✅ MILESTONE 1: Mobile Architecture
- [x] Scalable folder structure
- [x] Module-based organization
- [x] Separation of routing and business logic

### ✅ MILESTONE 2: Expo Router Navigation
- [x] Auth group (login, register, OTP)
- [x] Main tabs (Home, Policies, Claims, Payments, Profile)
- [x] Route configuration

### ✅ MILESTONE 3: Design System
- [x] Design tokens with dark mode
- [x] Theme provider
- [x] Atomic design components (atoms, molecules, organisms)
- [x] UI component interfaces

### ✅ MILESTONE 4: State Management
- [x] React Query setup with QueryProvider
- [x] Zustand stores (auth, notifications)
- [x] Caching strategies

### ✅ MILESTONE 5: API Layer
- [x] Axios client with interceptors
- [x] JWT token management
- [x] Automatic token refresh
- [x] Error handling
- [x] API services for all domains

## Next Steps

### Backend Setup (Manual Required)
Due to shell environment issues, the backend needs to be set up manually:

```bash
# Navigate to project root
cd /Users/karimaltohamy/Documents/Multi-Insurance-App

# Create NestJS backend
npx @nestjs/cli new insurance-backend --package-manager npm --skip-git

# Install dependencies
cd insurance-backend
npm install @prisma/client @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt @nestjs/bull bullmq ioredis @nestjs/config class-validator class-transformer @aws-sdk/client-s3 multer

# Install dev dependencies
npm install -D prisma @types/passport-jwt @types/bcrypt @types/multer
```

### Additional Mobile Dependencies
Install AsyncStorage for persistent state:

```bash
cd mobile-app
npm install @react-native-async-storage/async-storage @hookform/resolvers
```

### MILESTONE 6: Backend Architecture
- [ ] Create modular NestJS structure
- [ ] Implement authentication module
- [ ] Set up JWT strategy
- [ ] Create API controllers

### MILESTONE 7: Database Design
- [ ] Design Prisma schema
- [ ] Create migrations
- [ ] Set up relationships
- [ ] Seed initial data

### MILESTONE 8: Policy Management
- [ ] Browse insurance plans API
- [ ] Purchase policy endpoint
- [ ] Policy lifecycle management
- [ ] Mobile screens and hooks

### MILESTONE 9: Claims System
- [ ] Claim submission flow
- [ ] Document upload
- [ ] Status tracking
- [ ] Admin approval workflow

### MILESTONE 10: Payment Integration
- [ ] Payment gateway integration
- [ ] Premium payment flow
- [ ] Payment history
- [ ] Receipt generation

### MILESTONE 11: Notifications
- [ ] Push notification setup
- [ ] Email notifications
- [ ] In-app notifications
- [ ] Notification preferences

### MILESTONE 12: Background Jobs
- [ ] BullMQ setup
- [ ] Claim processing queue
- [ ] Payment processing queue
- [ ] Notification delivery queue

### MILESTONE 13: File Storage
- [ ] AWS S3 integration
- [ ] Document upload/download
- [ ] Secure file access

### MILESTONE 14: Security
- [ ] Refresh token rotation
- [ ] Rate limiting
- [ ] Role-based access control
- [ ] Input validation

### MILESTONE 15: Production Features
- [ ] Redis caching
- [ ] Logging system
- [ ] Error tracking
- [ ] Monitoring
- [ ] Performance optimization

## Running the Application

### Mobile App

```bash
cd mobile-app

# Start the development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android
```

### Backend (Once set up)

```bash
cd insurance-backend

# Development mode
npm run start:dev

# Production mode
npm run start:prod
```

## Environment Variables

Create a `.env` file in the mobile-app directory:

```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

Create a `.env` file in the insurance-backend directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/insurance_db"
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
REDIS_HOST=localhost
REDIS_PORT=6379
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=insurance-documents
```

## Design Principles

1. **Modularity**: Each feature is self-contained
2. **Scalability**: Easy to add new insurance types and features
3. **Maintainability**: Clear separation of concerns
4. **Testability**: Business logic separated from UI
5. **Type Safety**: Full TypeScript coverage
6. **Reusability**: UI components are abstracted and reusable
7. **Clean Architecture**: Dependencies point inward

## Insurance Types Supported

- **Health Insurance**: Medical coverage, prescriptions, hospital stays
- **Car Insurance**: Vehicle coverage, accidents, repairs
- **Travel Insurance**: Trip cancellation, medical emergencies abroad
- **Life Insurance**: Life coverage, beneficiaries

## Contributing

When adding new features:

1. Create a new module in `src/modules/`
2. Define TypeScript types in `src/types/`
3. Create API service in `src/core/api/services/`
4. Create React Query hooks in module's `hooks/` folder
5. Create screens in module's `screens/` folder
6. Add routes in `app/` folder that re-export screens
7. Use UI components from `src/ui/` only

## Notes

- All screens must depend only on the UI layer (`src/ui/`) to ensure they can be replaced by Stitch-generated components via MCP
- The `app/` folder is used only for routing
- Business logic lives in `src/modules/`
- State management is split: React Query for server state, Zustand for client state
- Theme is fully customizable with dark mode support

---

**Built with**: Expo Router, React Native, TypeScript, React Query, Zustand, Axios, and ❤️

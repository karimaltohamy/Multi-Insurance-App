# Setup Guide

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for macOS) or Android Emulator

## Quick Start

### 1. Install Missing Dependencies

```bash
cd mobile-app
npm install @react-native-async-storage/async-storage @hookform/resolvers
```

### 2. Backend Setup

```bash
# Navigate to project root
cd ..

# Create NestJS backend
npx @nestjs/cli new insurance-backend --package-manager npm --skip-git

# Install backend dependencies
cd insurance-backend
npm install @prisma/client @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt @nestjs/bull bullmq ioredis @nestjs/config class-validator class-transformer @aws-sdk/client-s3 multer

# Install dev dependencies
npm install -D prisma @types/passport-jwt @types/bcrypt @types/multer

# Initialize Prisma
npx prisma init
```

### 3. Configure Environment Variables

Create `.env` in mobile-app:
```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

Create `.env` in insurance-backend:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/insurance_db"
JWT_SECRET=your-secret-key-here
JWT_REFRESH_SECRET=your-refresh-secret-here
REDIS_HOST=localhost
REDIS_PORT=6379
```

### 4. Run the Mobile App

```bash
cd mobile-app
npm start
```

Press `i` for iOS simulator or `a` for Android emulator.

### 5. Set Up Database (Backend)

```bash
cd insurance-backend

# Create and run migrations
npx prisma migrate dev --name init

# (Optional) Seed database
npx prisma db seed
```

### 6. Run the Backend

```bash
cd insurance-backend
npm run start:dev
```

## Troubleshooting

### Metro Bundler Issues
```bash
cd mobile-app
npm start -- --reset-cache
```

### TypeScript Errors
```bash
# Restart TypeScript server in VS Code
# Command Palette > TypeScript: Restart TS Server
```

### iOS Simulator Issues
```bash
npx expo start --ios --clear
```

### Android Emulator Issues
```bash
npx expo start --android --clear
```

## Next Steps

1. Review [ARCHITECTURE.md](./ARCHITECTURE.md) for architecture overview
2. Implement Prisma schema (see MILESTONE 7)
3. Build backend API endpoints (see MILESTONE 6)
4. Complete remaining screens
5. Implement authentication flow
6. Add policy management features
7. Implement claims system

## Useful Commands

### Mobile App
```bash
# Start development server
npm start

# Run on specific platform
npm run ios
npm run android

# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

### Backend
```bash
# Development
npm run start:dev

# Production build
npm run build
npm run start:prod

# Database
npx prisma migrate dev
npx prisma studio
npx prisma generate

# Testing
npm run test
npm run test:e2e
```

## Additional Setup

### Expo Account (Optional but Recommended)
```bash
npx expo login
```

### EAS Build (For Production)
```bash
npm install -g eas-cli
eas build:configure
```

### Pre-commit Hooks
```bash
cd mobile-app
npm install -D husky lint-staged
npx husky install
```

## Support

For issues or questions:
1. Check [ARCHITECTURE.md](./ARCHITECTURE.md)
2. Review the Expo documentation
3. Check NestJS documentation
4. Open an issue in the repository

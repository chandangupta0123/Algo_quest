# User Features Roadmap

## Overview
This document outlines the implementation plan for user-facing features in the AlgoQuest LMS.

---

## Phase 1: Auth & Payment Integration (Completed)

### 1.1 Anonymous Course Viewing
- [x] Users can view all course content without logging in
- [x] Auth modal triggers when user clicks "Enroll" or proceeds to payment
- [x] Redirect to payment flow after successful login/signup

### 1.2 Connect Auth to Payment
- [x] Pre-fill checkout form with logged-in user data (name, email)
- [x] Associate payment/order with user ID
- [x] Store enrollment record after successful payment

### 1.3 Track User Enrollments (In-Memory)
- [x] Create enrollments store in `app/data/enrollments.ts`
- [x] Store: userId, cohortId, paymentId, enrolledAt, status
- [x] API endpoint to fetch user's enrolled cohorts (`GET /api/enrollments`)
- [x] API endpoint to check enrollment (`GET /api/enrollments/check`)

---

## Phase 2: User Dashboard & Profile (Completed)

### 2.1 User Dashboard (`/dashboard`)
- [x] Protected route (redirect to login if not authenticated)
- [x] Display enrolled cohorts with progress
- [x] Quick links to continue learning
- [ ] Upcoming live sessions / deadlines (future)

### 2.2 User Profile Page (`/profile`)
- [x] View and edit profile information
- [x] Change name (UI ready, backend pending)
- [x] View email (read-only)
- [ ] Avatar change (UI ready, backend pending)
- [ ] Password change functionality (future)

### 2.3 Navigation Updates
- [x] Add Dashboard link to UserMenu dropdown
- [x] Add Profile link to UserMenu dropdown

---

## Phase 3: Future Enhancements

### 3.1 Email Notifications
- [ ] Welcome email on signup
- [ ] Purchase confirmation email
- [ ] Course reminders

### 3.2 Password Management
- [ ] Forgot password flow
- [ ] Password reset via email
- [ ] Change password from profile

### 3.3 Persistent Storage
- [ ] Migrate from in-memory to database (SQLite/Postgres)
- [ ] User sessions with proper expiry
- [ ] Enrollment history

---

## Technical Notes

### Current Auth Flow
```
Landing Page → View Content → Click Enroll → Auth Modal → Login/Signup → Payment → Enrollment
```

### Data Stores (In-Memory)
- `app/data/users.ts` - User accounts and sessions
- `app/data/enrollments.ts` - User enrollments (to be created)
- `app/data/cohorts.ts` - Cohort information

### API Routes
- `POST /api/auth/login` - Login
- `POST /api/auth/signup` - Signup
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user
- `POST /api/order` - Create payment order
- `POST /api/payment/verify` - Verify payment
- `GET /api/enrollments` - Get user enrollments (to be created)
- `POST /api/enrollments` - Create enrollment (to be created)

---

## Implementation Order

1. **Enrollments store** - Create data store for tracking purchases
2. **Auth gate on payment** - Require login before checkout
3. **Connect auth to payment** - Pre-fill forms, link orders to users
4. **Dashboard page** - Show enrolled courses
5. **Profile page** - View/edit user info
6. **Navigation updates** - Links in UserMenu

---

*Last updated: January 2026*

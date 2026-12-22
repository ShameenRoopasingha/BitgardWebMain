# Bitgard CMS Mobile (`@bitgard/cms-mobile`)

Expo / React Native mobile admin app for Bitgard CMS (`apps/cms`).

## Features
- **Auth & 2FA:** Admin sign-in with `expo-secure-store` token persistence, TOTP authenticator / backup code verification, 2FA setup/disable, and password change.
- **Dashboard:** Live counts and recent activity across all CMS entities.
- **Content Management:** Full CRUD + status toggles + image uploads (to Supabase Storage via `/api/upload`) for:
  - Products
  - Services
  - Blog Posts
  - Team Members
  - Testimonials
- **Contacts Inbox:** Read/unread filtering, message detail view, email reply, and deletion.
- **Vigil Licensing & Telemetry (`SUPER_ADMIN`):** Grant, revoke, reactivate, resync, and copy Vigil license keys, plus view live Vigil workstation and driver GPS sessions.
- **Site Settings:** Edit site metadata, contact info, logos, and social links, plus configure the CMS Server URL.

## Setup & Running
1. Deploy `apps/cms` (Vercel project `bitgard-web-main-cms`) so the Bearer-token REST endpoints (`/api/cms/*`, `/api/auth/me`, `/api/licenses`, `/api/live-users`, `/api/upload`) are live.
2. From the repo root, install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Copy `apps/cms-mobile/.env.example` to `apps/cms-mobile/.env` and set `EXPO_PUBLIC_CMS_API_URL` to your Vercel CMS URL (you can also edit the Server URL directly inside the app's Login or Settings screen).
4. Start Expo:
   ```bash
   npm run dev:cms-mobile
   ```
   Scan the QR code with Expo Go or press `a` (Android) / `i` (iOS).

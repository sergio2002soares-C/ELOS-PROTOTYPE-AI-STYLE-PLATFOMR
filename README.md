# ELYSIAN — Your Personal Stylist, Powered by AI

Luxury Fashion × Sustainable Wardrobe × AI. A React Native / Expo SDK 58 prototype for iOS and Android.

## Current status (December 2026)

- ✅ App navigation (Today, Wardrobe, Community, Profile)
- ✅ Luxury Fashion branding in English
- ✅ Offline demonstration and wardrobe search/filter
- ✅ Photo capture / gallery picker and client WebP resize (max 1080px)
- ✅ Local garment creation, cost per wear and 180-day inactivity flags
- ✅ Outfit recommendations (deterministic baseline) and daily wear logging (local)
- ✅ Free-tier limit of 15 pieces / Pro paywall UI
- ✅ Supabase client scaffold (connected **only when** environment values are supplied)
- ⚠️ No live Supabase project/database deployed yet
- ⚠️ No AI vision, background removal, real-time weather or RevenueCat transaction flow connected
- ⚠️ Sample weather, look score and sustainability figures are illustrative
- ⚠️ Dependencies could not be installed in this authoring environment; runtime verification pending

## Setup

1. Clone the repository and install Node.js 22+.
2. `npm install`.
3. Run `npx expo install --fix` if your Expo SDK reports dependency mismatches.
4. `npx expo start` and open with Expo Go or a development build.
5. For Supabase authentication, copy `.env.example` to `.env.local` and add a real project URL and publishable key. **Do not add private keys.**

The prototype runs without Supabase in Demo Mode. Demo data is stored in device-local SQLite-backed storage. Photos currently use local URIs and are **not** uploaded remotely; after app cache eviction those URIs may no longer work.

## Implementation order

1. Create Supabase project and apply a reviewed migration with strict RLS policies and private Storage bucket.
2. Implement Auth → persisted profile and upload paths; test with two distinct accounts.
3. Secure Edge Function pipeline: remove background → AI structured labels → garment save.
4. Weather integration and hybrid recommendation engine.
5. RevenueCat entitlement webhook, secure 15-item rule, and paywall purchase flow.
6. Device testing for RAM <150 MB and install size <60 MB (these are **targets**, not verified results).

## Security and commercial notes

This repository is currently **public**. Keep it free of service keys, user photos, personal customer data or unlicensed imagery. Personal wardrobes must never be readable by the community by default. Green impact values need a documented estimation model before being shown as real metrics.

Figma design: https://www.figma.com/design/l2QqQ6lmGaDOlPOIWK7Hwu

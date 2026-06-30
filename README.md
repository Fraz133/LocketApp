# PawLoop - Product & Implementation Plan

PawLoop is an interactive, widget-first photo-sharing app designed specifically for pet owners and animal lovers. It is inspired by private widget-sharing apps, but the product direction is its own: pet-first sharing, AI pet remixes, daily prompts, and a bright Gen-Z visual language.

This document details the product design system, Gen-Z branding guidelines, technical architecture, cost breakdown, and step-by-step MVP implementation timeline.

---

## Finalized Decisions & Alignments

1. **Visual Style (Bright Neo-Brutalism & Y2K):** We are avoiding the standard dark-gradient "AI tech" look. Instead, PawLoop will use high-contrast, vibrant neo-brutalism aesthetics with saturated pastels, bold borders, offset card shadows, expressive typography, and custom-drawn 2D stickers/avatars.
2. **Copy & Tone (Gen-Z Witty):** High-energy, casual, and meme-friendly. Onboarding prompts like *"Yo, who's the human behind the screen?"* or *"Bro, how you want to be called??"*, and notifications like *"Your dog is judging you from the home screen, update it 🙄"*.
3. **Hybrid Pet Style:** Users share real pet photos, but the app overlays a custom-made animated 2D pet helper (avatar) on top of the photo.
4. **Flexible Groups:** Support for 1-on-1 pairs as well as "Pet Packs" (group widgets up to 8 friends).
5. **Pricing:** 100% free for the MVP to prioritize organic growth and sharing loops.

---

## Onboarding Flow: Guest-First Playground (Deferred Signup)

To maximize app store conversion, PawLoop utilizes a **"Try-Before-You-Sign-Up"** flow. We do not block the user with a login wall on launch.

```mermaid
flowchart TD
    Launch[App Install & Launch] --> Guest[Guest Mode: Pet Customizer Playground]
    Guest --> Preview[Camera Test & Widget UI Preview]
    Preview --> SaveLocal[Save configuration to Local Device Cache]
    
    SaveLocal --> Trigger{User actions: Add Friend / Create Pack / Save Level}
    Trigger -->|Yes| LoginWall[Onboarding Hook: Let's make this official!]
    Trigger -->|No| Guest
    
    LoginWall --> Signup[Create Account: Google / Apple / Email]
    Signup --> Sync[Migrate local pet state to Firebase Firestore]
    Sync --> FullApp[Active Account: Send invites, update live widgets]
```

### Phase 1: The Guest Playground (Zero Login Wall)
1. **Welcome Screen:** Playful welcome: *"Meet PawLoop. Your pet, on your friends' home screens."*
2. **Pet Builder:** The user is immediately put into a customizer screen where they select a virtual 2D pet companion (e.g., *Sassy Cat* or *Derpy Dog*).
3. **Widget Preview:** They take a mock pet photo, add virtual filters (e.g., party hat), and see a real-time mock rendering of their widget.
4. **Local Persistence:** All choices are cached locally using `AsyncStorage` / SQLite.

### Phase 2: The Conversion Hook (Account Creation)
Registration is triggered only when the guest tries to perform network-dependent actions:
- Trying to add or invite a friend.
- Trying to set up the actual home screen widget data loop.
- Trying to unlock high-level items that require server-side database validation.
- **The Hook Dialog:**
  > *"Wait up! To connect with your friends and make your widget go live, you need a secure cabin. Let's make it official! 🤝"*
- **Signup Options:**
  - **Google / Apple Auth:** 1-click authentication (fastest, keeps friction low).
  - **Email & Password:** Standard backup route.
- **Migration Sync:** Immediately upon successful signup, the app reads the local database and uploads the user's customized pet data and mock photos to Firebase Firestore, ensuring a seamless transition with zero progress loss.

---

## Firebase Free-Tier Optimization Strategy

To ensure PawLoop can support thousands of users without generating a bill, we must design our database, storage, and authentication loops around Firebase's free thresholds.

### 1. Image Storage Optimization (Staying under 5GB)
Standard mobile photos are 3MB to 5MB, which would fill the 5GB free storage limit after only ~1,200 uploads.
- **Client-Side Compression:** Home screen widgets are small. We will compress images in the React Native camera wrapper *before* upload using WebP or JPEG formats:
  - **Resolution:** 500 x 500 pixels.
  - **Quality:** 70% compression.
  - **Resulting File Size:** **~30 KB to 50 KB** per photo.
  - **Storage Impact:** 5GB can hold **over 100,000 active photos** for free.
- **Image Lifecycle Cleanup Policy:**
  - Most users only care about the latest photos on their widgets.
  - We will run a daily scheduled **Firebase Cloud Function** that checks each friendship group ("Pack") and retains only the **15 most recent photos**, deleting older images from Firebase Storage and Firestore. This keeps our active storage footprint tiny and permanently free.

### 2. Free & High-Speed Authentication
- **OAuth (Sign-in with Apple & Google):**
  - **100% Free** with zero limits.
  - Fast onboarding (one tap) which is preferred by Gen-Z.
- **Phone OTP Authentication (Alternative):**
  - Firebase provides **10,000 free SMS verifications/month**.
  - We will use Apple/Google OAuth as the prominent call-to-action buttons, keeping phone sign-ups reserved as a secondary option to prevent SMS overages.

### 3. Firestore Read/Write Conservation (Staying under 50k reads/day)
- **Local Cache Bridge:** Widgets will not query Firestore directly. Instead, the main React Native app listens to Firestore updates and writes the state to the local shared container on the phone. The widget reads locally, which costs **$0** and **0 Firestore reads**.
- **Batching Writes:** When users interact with the app (e.g. pet growth points, levels, or customized accessories), state is saved locally and synced to Firestore in batches, rather than writing on every single click.

### 4. Unlimited Free Push Notifications (FCM)
- **FCM (Firebase Cloud Messaging):**
  - Completely free with no delivery caps.
- **How it wakes the Widget:** When a friend uploads a photo, Firebase sends a *high-priority data notification* to the device. Even if the friend's app is closed, iOS/Android wakes the app background layer to fetch the ~40KB image, write it to local storage, and tell WidgetKit/AppWidget to refresh. The user sees the new photo instantly on their home screen.

---

## Tech Stack Deep-Dive & Architecture

To achieve rapid development, zero runtime costs, and high performance, we will use a **Hybrid Native + React Native** stack.

### 1. The Mobile Client: React Native (Expo)
- **Why Expo:** Expo provides a robust workflow, instant OTA (Over-The-Air) javascript updates (vital for fixing early startup bugs), and outstanding library support for camera, local database access, and push notifications.
- **Cross-Platform:** The main companion app (managing account creation, user profiles, feed viewer, photo customization, camera, and friends list) is built 100% in React Native.

### 2. The Widgets: Native Swift (iOS) & Native Kotlin (Android)
- **The Native Constraint:** Apple (WidgetKit) and Google (AppWidgetProvider) enforce strict performance constraints on home screen widgets. They do not run javascript. Therefore, we **must** build the widget UI using native code:
  - **iOS:** Swift with `WidgetKit` and `SwiftUI`.
  - **Android:** Kotlin with standard `AppWidgetProvider` or `Jetpack Glance` (which compiles to native remote views).
- **The Data Bridge:** When a new photo is received by the React Native app, it is written to the device's shared local container (`Shared App Groups` on iOS, `SharedPreferences` / `FileProvider` on Android). The native widget then reads this container and redraws the UI instantly. This ensures zero battery lag and immediate updates.

---

## Device Permissions & Social Growth Engine

To maximize user acquisition, we will implement native permissions and viral referral flows:

### 1. Permissions & Access Control
- **Camera & Microphone Access:**
  - Standard permission utilizing `expo-camera`.
  - UI copy: *"We need camera access. Otherwise, how are you gonna capture those goofy sleeping angles? 📸"*
- **Photo Library Access:**
  - Allows uploading older memories via `expo-image-picker`.
  - UI copy: *"Let us peek at your camera roll! We only grab the ones you pick, promise. 🐶"*
- **Contacts & Address Book Scanning:**
  - Utilizes `expo-contacts` to scan contacts.
  - Matches active users by securely checking phone number hashes against the database.
  - UI copy: *"Who else is in the pack? Let us scan your contacts to find your friends on PawLoop."*

### 2. Viral Sharing & Linking (Instagram / Snapchat)
- **Custom Story Share Canvas:**
  - Uses `expo-sharing` or native share intent templates to post styled pet updates directly to **Snapchat Stories** or **Instagram Stories**.
  - Generates a sticker of the pet overlayed on the shared photo, complete with a call-to-action (e.g., *"Join my Pack on PawLoop."*).
- **Dynamic Referral Invites:**
  - Shortened deep links (e.g., `pawloop.page.link/invite?code=XYZ`).
  - If the invitee already has the app installed, it automatically sends a friend request. If not, it redirects them to the App/Play store and stores the referrer code in the install payload to automatically connect them upon signup.

---

## Gen-Z Tone & Copy Library

We will inject personality into every corner of the app. Below is the copy map:

| Screen / Event | Boring (Traditional) | PawLoop Style (Gen-Z) |
| :--- | :--- | :--- |
| **Username Input** | "Please enter your username" | *"Bro, how you want to be called??"* / *"Pick a tag (keep it clean, your pet is watching) 🏷️"* |
| **Camera Access** | "Allow camera access to take pictures" | *"We need camera access. Otherwise, how are you gonna capture those goofy sleeping angles? 📸"* |
| **Empty Widget Feed** | "No new photos shared yet." | *"Crickets... 🦗 Go bully your friends into uploading a photo!"* |
| **Error Screen** | "An error occurred. Please try again." | *"Welp, that didn't work. The server hamsters are tired. Try again? 🐹"* |
| **High Screen Time** | "Screen time alert: 5 hours." | *"Bro, 5 hours on your phone today? Please touch some grass, your cat is crying. 😭"* |
| **Daily Reminder** | "Time to share a photo of your pet." | *"Staring contest! Your dog is winning. Update the widget right now to break the streak. 👀"* |

---

## UI Design & Theme (Neo-Brutalism)

To stand out, we will use a **Vibrant Neo-Brutalism** design system:
- **Primary Palette:** Bright pastel yellow (`#FEE180`), mint green (`#A8F2C2`), lilac (`#E2CBF8`), and vibrant coral (`#FF8A8A`).
- **Shadows:** Hard, sharp black shadows (`5px 5px 0px #000000`) instead of soft blurry shadows.
- **Borders:** Thick, defined borders (`3px solid #000000`).
- **Animations:** High-frame-rate snappy spring animations, micro-jiggles on button hover, and bouncy page transitions.

---

## Technical Verification Plan

To ensure the widget runs smoothly without battery drain or lag:
1. **Memory & Performance Audit:** Home screen widgets have strict memory limits (e.g., 30MB on iOS). We will write scripts and run profiling to compress all shared pet photos on the client-side to `< 150KB` before uploading.
2. **Offline Mode:** The widget will cache the last loaded photo and pet state in local storage (Shared App Group / SharedPreferences) so it loads instantly even when offline.
3. **Simulated Trigger Runs:** Create a developer settings menu in the main app to manually trigger different screen-time thresholds, inactivity states, and XP gains to visually verify the widget reactions.

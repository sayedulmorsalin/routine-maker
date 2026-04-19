# 🚀 Routine Maker - Quick Setup Guide

Your flexible routine-building website is ready! Follow these steps to get it fully functional.

## Step 1: Set Up Firebase (2-3 minutes)

1. **Create a Firebase Project**
   - Go to [firebase.google.com](https://firebase.google.com)
   - Click "Get Started" and create a new project
   - Name it "routine-maker" (or whatever you prefer)
   - Enable Google Analytics (optional)

2. **Enable Firestore Database**
   - In Firebase Console, go to "Build" → "Firestore Database"
   - Click "Create Database"
   - Start in **Test mode** (for development)
   - Choose your region

3. **Get Your Configuration**
   - Go to Project Settings (gear icon)
   - Under "Your apps", register a web app
   - Copy the Firebase config object

## Step 2: Configure Environment Variables (1 minute)

1. **Edit `.env.local` file** in the project root:

   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_from_firebase
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

2. **Save and restart the dev server** (if it's running)

## Step 3: Create Firestore Collections (1 minute)

In Firestore Console, create these two collections:

### Collection: `routines`

- Click "+ Create collection"
- Name: `routines`
- Click "Auto ID" for document ID (or choose custom)
- Add a sample document or leave empty (will be populated when you create routines)

### Collection: `progress`

- Click "+ Create collection"
- Name: `progress`
- Leave empty (will be populated when you log progress)

## Step 4: Test the App!

1. **The app is already running** at [http://localhost:3000](http://localhost:3000)
2. **Click "New Routine"** to create your first routine
3. **Fill in the details**:
   - Title: e.g., "Morning Routine"
   - Frequency: Daily, Weekly, etc.
   - Add tasks (e.g., "Drink water", "Exercise")
4. **Save and enjoy!**

## Features to Try

✨ **Create Routines**

- Daily (every day)
- Weekly (choose specific days)
- Monthly (choose day of month)
- Custom (every X days)

📝 **Add Tasks**

- Write task title & description
- Set duration estimates
- Add notes
- Check off completed tasks

📊 **Track Progress**

- See completion percentage
- View task completion history
- Track routines by category

## Folder Structure

```
routine-maker/
├── src/
│   ├── app/              # Pages
│   ├── components/       # Reusable UI components
│   ├── services/         # Firebase operations
│   ├── types/            # TypeScript definitions
│   ├── utils/            # Helper functions
│   └── config/           # Firebase setup
├── .env.example          # Environment variable template
├── .env.local            # Your Firebase credentials (create this)
└── README.md             # Full documentation
```

## Common Issues & Solutions

### Firebase Connection Error

**Problem**: "Firebase: Error (auth/invalid-api-key)"
**Solution**: Make sure `.env.local` has correct Firebase credentials from Project Settings

### Collections Don't Exist

**Problem**: Routine not saving
**Solution**: Create `routines` and `progress` collections in Firestore Console

### Changes Not Showing

**Problem**: Updated but page looks same
**Solution**: Hard refresh browser (Ctrl+Shift+R) or restart dev server

## What's Next?

### Optional Enhancements

- **User Authentication**: Add Firebase Auth (login/signup)
- **Notifications**: Push notifications when routines are due
- **Analytics**: Weekly/monthly statistics dashboard
- **Sharing**: Share routines with friends
- **Dark Mode**: Toggle theme preference
- **Export**: Download routines as PDF/JSON

### Deployment

When ready to launch:

```bash
npm run build    # Build for production
npm start        # Start production server
```

Deploy to:

- **Vercel** (easiest - connects to GitHub)
- **Firebase Hosting**
- **Netlify**
- **AWS Amplify**
- **Docker/VPS**

## File Locations

| File                             | Purpose                                   |
| -------------------------------- | ----------------------------------------- |
| `.env.example`                   | Template for environment variables        |
| `.env.local`                     | Your actual Firebase config (create this) |
| `src/config/firebase.ts`         | Firebase initialization                   |
| `src/services/routineService.ts` | Database operations                       |
| `src/components/RoutineForm.tsx` | Create/Edit routine form                  |
| `src/app/page.tsx`               | Home page with routine list               |

## Terminal Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Format code
npx prettier --write .
```

## Need Help?

1. **Check the README.md** for detailed documentation
2. **Review code comments** in source files
3. **Check browser console** for error messages (F12)
4. **Firebase docs**: firebase.google.com/docs
5. **Next.js docs**: nextjs.org/docs

---

**You're all set! Happy routine building! 🎯**

Questions? The code is well-commented and organized. Dive in and customize as needed!

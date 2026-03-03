# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then edit `.env` with your credentials.

## Step 3: Firebase Configuration

### Get Firebase Admin SDK Credentials:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click on the gear icon ⚙️ next to "Project Overview"
4. Select "Project settings"
5. Go to the "Service accounts" tab
6. Click "Generate new private key"
7. Download the JSON file

### Extract values from the JSON:

Open the downloaded JSON file and copy these values to your `.env`:

```json
{
  "type": "service_account",
  "project_id": "your-project-id",        // → FIREBASE_PROJECT_ID
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...",  // → FIREBASE_PRIVATE_KEY
  "client_email": "firebase-adminsdk-...@your-project.iam.gserviceaccount.com",  // → FIREBASE_CLIENT_EMAIL
  "client_id": "...",
  "auth_uri": "...",
  "token_uri": "...",
  ...
}
```

### Update your `.env` file:

```env
FIREBASE_PROJECT_ID=your-project-id-from-json
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour-key-here\n-----END PRIVATE KEY-----"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
```

**Important:** Keep the `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----` lines, and replace `\n` with actual line breaks or keep them as `\\n` (the code handles both).

## Step 4: Email Configuration (Gmail Example)

### For Gmail Users:

1. **Enable 2-Factor Authentication:**

   - Go to your Google Account settings
   - Security → 2-Step Verification → Enable it

2. **Generate App Password:**

   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and your device
   - Click "Generate"
   - Copy the 16-character password

3. **Update `.env`:**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your.email@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx  # The app password (16 chars, no spaces)
   ```

### For Other Email Providers:

Update the SMTP settings in your `.env`:

```env
EMAIL_HOST=smtp.yourprovider.com
EMAIL_PORT=587  # or 465 for SSL
EMAIL_USER=your@email.com
EMAIL_PASSWORD=your-password
```

## Step 5: Enable Firebase Services

Make sure these services are enabled in your Firebase project:

1. **Firebase Authentication:**

   - Go to Firebase Console → Authentication
   - Click "Get Started"
   - Enable Email/Password sign-in method

2. **Cloud Firestore:**
   - Go to Firebase Console → Firestore Database
   - Click "Create Database"
   - Choose your location
   - Start in test mode (you can set up rules later)

## Step 6: Test the Setup

### Option A: Run the example file

```bash
npm run dev
# Then in another terminal
npx ts-node example.ts
```

### Option B: Use in your code

```typescript
import { handleUserRegistration } from "./src/index";

async function test() {
  const result = await handleUserRegistration(
    "Test",
    "User",
    "+1234567890",
    "test@example.com",
    "testpin123",
    "123 Test St",
    "Test City",
    "user"
  );

  console.log(result);
}

test();
```

## Common Issues & Solutions

### Issue: "Cannot find module 'firebase-admin'"

**Solution:** Run `npm install` again

### Issue: "Email not sending"

**Solutions:**

- Check if email credentials are correct
- For Gmail, make sure you're using App Password, not your regular password
- Check if 2FA is enabled on your Google account
- Verify SMTP host and port

### Issue: "Firebase Admin SDK initialization failed"

**Solutions:**

- Verify all three Firebase environment variables are set correctly
- Make sure the private key includes the BEGIN/END markers
- Check if Firebase project has Auth and Firestore enabled

### Issue: "Permission denied" in Firestore

**Solution:** Set up Firestore security rules:

1. Go to Firebase Console → Firestore Database → Rules
2. For development, you can use:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Next Steps

✅ Your project is now set up!

- Review the [README.md](./README.md) for detailed documentation
- Check [example.ts](./example.ts) for usage examples
- Start building your application!

---

**Need Help?**

- Firebase Docs: https://firebase.google.com/docs/admin/setup
- Nodemailer Docs: https://nodemailer.com/about/

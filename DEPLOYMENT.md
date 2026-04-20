# CodeForge Deployment Notes

## Environment Variables

Do not commit `.env`. Add these variables in your hosting dashboard instead.

For Vercel:
- Project Settings
- Environment Variables
- Add each `VITE_...` value
- Redeploy after saving

For Netlify:
- Site configuration
- Environment variables
- Add each `VITE_...` value
- Redeploy after saving

Required variables:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

Optional generator API:

```env
VITE_CODEFORGE_API_URL=
# Optional OpenAI generator API key
# VITE_OPENAI_API_KEY=
# VITE_OPENAI_MODEL=gpt-4o-mini
# DO NOT SET VITE_GEMINI_API_KEY in production for Netlify hosting
# VITE_GEMINI_API_KEY=
VITE_GEMINI_MODEL=gemini-2.5-flash
```

`VITE_CODEFORGE_API_URL` is tried first. If it is empty or unavailable, CodeForge will try `VITE_OPENAI_API_KEY` next, then `VITE_GEMINI_API_KEY`, and finally fall back to local generated practice content. Because `VITE_` variables are embedded in the browser bundle, restrict any OpenAI or Gemini key by domain in your provider settings. For Netlify static hosting, it's still recommended to use a backend service to proxy AI calls and keep API keys hidden.

## Important Firebase Note

Firebase web config values are not private secrets in a browser app. Vite embeds
`VITE_` variables into the frontend bundle. Protect the project with Firebase
Authentication, Firestore security rules, authorized domains, and API/domain
restrictions in Google Cloud.

## Suggested Build Settings

Build command:

```bash
npm run build
```

Publish directory:

```txt
dist
```

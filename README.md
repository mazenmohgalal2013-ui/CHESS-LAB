# Chess Lab

Chess Lab is an Expo/React Native Android application for Chess.com game review, Stockfish-backed position analysis, chess training, opening study, and local preferences.

## Current implementation

- Expo Router tab navigation
- Interactive chessboard with legal-move highlighting and tap-to-move
- Chess.com public game retrieval by username
- PGN game review with move navigation and board flip
- Stockfish API client with configurable depth and Multi-PV
- Secure credential storage for auth tokens
- Persistent local preferences
- JWT authentication API
- PostgreSQL migration
- Training, opening, and profile screens

## Not yet included by this repository build

- A tested Stockfish 17 Android binary inside the native package
- A hosted PostgreSQL deployment
- A completed adaptive-puzzle database
- Verified leaderboard and rating data
- Google/Apple notification infrastructure

Do not enter credentials in the mobile app. Chess.com passwords are not requested or stored.

## Prerequisites

- Node.js 20 or newer
- PostgreSQL
- An official Stockfish binary for Linux/server use
- Expo account and EAS CLI for Android cloud builds

## Mobile setup

```bash
npm install
cp .env.example .env
npx expo start
```

For an emulator, set `EXPO_PUBLIC_API_URL=http://10.0.2.2:8787`.
For a real device, set it to the reachable LAN/IP URL of the API.

## Backend setup

1. Create a PostgreSQL database.
2. Apply `server/migrations/001_initial.sql`.
3. Download or build an official Stockfish binary.
4. Configure `.env`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/chesslab
JWT_SECRET=generate-a-long-random-secret
STOCKFISH_PATH=/absolute/path/to/stockfish
CORS_ORIGIN=http://localhost:8081
PORT=8787
```

5. Run:

```bash
npm run server:start
```

Health check:

```bash
curl http://localhost:8787/api/health
```

Development environment verification:

- Stockfish 16 binary: `/usr/games/stockfish`
- UCI smoke test passed
- `/api/health` reports the configured engine
- Authenticated `/api/analyze` returned Multi-PV lines at depth 8

The `/api/analyze` endpoint requires a JWT. It accepts `{ fen, depth, multipv }`.

## Android APK build

Pushing to `main` or manually starting **Android APK** in GitHub Actions builds an installable release APK for ARM64 and ARMv7 Android phones. Download the `chess-lab-android-apk` artifact from the completed workflow run. It is signed with the generated debug key for sideload testing; configure a private release keystore before store distribution. No EAS account is needed.

To build locally in an Android SDK environment:

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a,armeabi-v7a
```

The output is `android/app/build/outputs/apk/release/app-release.apk`. This APK connects to the configured analysis API; it does not embed Stockfish in the app. A production-signed release needs a private signing key and a separately verified Stockfish 17 Android distribution.

## Tests

```bash
npm test
npm run typecheck
npx tsc --ignoreConfig --noEmit --target ES2022 --module nodenext --moduleResolution nodenext --esModuleInterop --skipLibCheck server/src/index.ts
```

## Database migrations

Run the SQL migration with a PostgreSQL client:

```bash
psql "$DATABASE_URL" -f server/migrations/001_initial.sql
```

## Security

- Passwords are bcrypt-hashed.
- API auth uses short-lived signing tokens via `JWT_SECRET`.
- JWT auth is required for analysis.
- Postgres access is isolated by `user_id` foreign keys.
- Chess.com data is public and fetched without a password.
- Secrets belong in server environment variables, never in Expo `EXPO_PUBLIC_*` variables.

See `STOCKFISH-COMPLIANCE.md` before distributing a build containing Stockfish.

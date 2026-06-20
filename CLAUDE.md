# Hyrox App — Claude Context

Expo + React Native fitness app for the Hyrox race community. iOS, Android, and Web from a single codebase.

## Stack

- **Framework**: Expo SDK 53, Expo Router v5 (file-based navigation)
- **Language**: TypeScript (strict mode)
- **Styling**: React Native StyleSheet — no external CSS frameworks
- **State**: React built-ins (useState, useContext) for now; add Zustand if complexity grows
- **Navigation**: Expo Router (file-based, lives in `app/`)
- **Storage**: AsyncStorage via `src/lib/storage.ts`
- **API**: Fetch wrapper in `src/lib/api.ts`; base URL from `EXPO_PUBLIC_API_URL`
- **Icons**: `@expo/vector-icons` (MaterialIcons), aliased through `src/components/ui/IconSymbol.tsx`

## Folder Structure

```
app/                  Expo Router screens (file = route)
  (tabs)/             Bottom-tab group
    _layout.tsx       Tab bar configuration
    index.tsx         Home
    workouts.tsx      Workouts
    leaderboard.tsx   Leaderboard
    profile.tsx       Profile
  _layout.tsx         Root layout (fonts, splash, theme)
  +not-found.tsx      404 screen

src/
  components/         Shared UI components
    ui/               Low-level primitives (IconSymbol, TabBarBackground)
    ThemedText.tsx    Text with light/dark support
    ThemedView.tsx    View with light/dark support
    HapticTab.tsx     Tab bar button with haptics
  constants/
    Colors.ts         Brand palette (Hyrox red #E8002D)
  hooks/
    useColorScheme.ts Re-export from react-native
    useThemeColor.ts  Resolves color by scheme + overrides
  lib/
    api.ts            HTTP client
    storage.ts        AsyncStorage wrapper
  types/
    index.ts          Domain types (User, Workout, etc.)

assets/
  fonts/              Custom fonts (add .ttf files here)
  images/             App icon, splash, etc.
```

## Path Aliases

`@/*` maps to `src/*` — always use these, never relative imports that cross directories.

```ts
import { Colors } from '@/constants/Colors';
import { ThemedText } from '@/components/ThemedText';
```

## Code Conventions

- Functional components only, no class components
- Named exports for components; default exports for Expo Router screens
- Keep screens thin — extract logic into hooks under `src/hooks/`
- One component per file; filename matches export name
- No `any` unless unavoidable; annotate with `// eslint-disable-next-line` and a reason
- Colors always from `Colors` constant or `useThemeColor`, never hardcoded hex in components
- No comments unless the WHY is non-obvious

## Adding a New Screen

1. Create `app/<name>.tsx` (or `app/(tabs)/<name>.tsx` for tabs)
2. Add it to `app/(tabs)/_layout.tsx` if it's a tab
3. Update `src/types/index.ts` if new domain types are needed
4. Create a hook in `src/hooks/use<Feature>.ts` for non-trivial data logic

## Adding a New Tab

Edit `app/(tabs)/_layout.tsx`, add a `<Tabs.Screen>` entry, add the icon mapping in `src/components/ui/IconSymbol.tsx`.

## Environment Variables

All public env vars must be prefixed `EXPO_PUBLIC_`. Copy `.env.example` → `.env.local` (git-ignored). Never commit secrets.

## Running the App

```bash
npm install
npm start          # Expo Go / dev client
npm run ios        # iOS simulator
npm run android    # Android emulator
npm run web        # Browser
```

# CODEX AGENT INSTRUCTIONS

## Project Context

You are building a production-ready, fast, secure Expo (React Native) mobile app that replicates the portfolio website at https://portfolio-fullstack-ktou.onrender.com. The app must be testable via Expo Go and deployable to Google Play Store and Apple App Store.

## Global Constraints and Conventions

- Use Expo managed workflow (Expo Go compatible)
- TypeScript-first architecture
- Right-side alignment for key UI elements (headers, CTAs, important actions)
- Modular, clean code structure
- No documentation files unless explicitly requested
- Prefer editing existing files over creating new ones
- Stop at checkpoints and wait for confirmation before proceeding

---

## PROMPT 1: Bootstrap Expo TypeScript Project

### Objective
Initialize a new Expo app with TypeScript, file-based routing, linting, and test setup that runs in Expo Go immediately.

### Instructions

1. **Initialize Expo managed app** (TypeScript template)
   ```bash
   npx create-expo-app@latest . --template expo-template-blank-typescript
   ```

2. **Install core dependencies:**
   ```bash
   npx expo install expo-router react-native-safe-area-context react-native-screens react-native-gesture-handler react-native-reanimated expo-image @expo/vector-icons
   npm install zustand zod @hookform/resolvers react-hook-form
   npm install -D jest @testing-library/react-native @testing-library/jest-native @types/jest
   ```

3. **Create file structure:**
   - `app/`
     - `_layout.tsx` (root stack + theme provider)
     - `index.tsx` (Home screen)
     - `projects/index.tsx` (Projects list)
     - `projects/[id].tsx` (Project detail)
     - `about.tsx` (About screen)
     - `contact.tsx` (Contact form)
     - `settings.tsx` (Settings/theme toggle)
   - `components/`
     - `Header.tsx` (right-aligned header actions)
     - `FooterNav.tsx` (optional tabs/actions)
     - `ProjectCard.tsx`
     - `Section.tsx`
     - `ContactForm.tsx`
   - `data/`
     - `projects.ts` (dummy project data)
   - `lib/`
     - `store.ts` (Zustand store)
     - `theme.ts` (light/dark theme tokens)

4. **Update app.json:**
   ```json
   {
     "expo": {
       "name": "Paramvir Marwah Portfolio",
       "slug": "portfolio-app-expo",
       "scheme": "portfolio",
       "platforms": ["ios", "android"],
       "icon": "./assets/icon.png",
       "splash": {
         "image": "./assets/splash.png",
         "resizeMode": "contain",
         "backgroundColor": "#ffffff"
       }
     }
   }
   ```

5. **Setup EAS:**
   ```bash
   npm install -g eas-cli
   eas init
   ```
   Create `eas.json` with build profiles:
   ```json
   {
     "build": {
       "preview": {
         "distribution": "internal"
       },
       "production": {}
     }
   }
   ```

6. **Ensure app boots:**
   ```bash
   npx expo start
   ```

### Acceptance Criteria
- App boots in Expo Go
- Navigation works across Home, Projects, About, Contact
- No lint or type errors

### Checkpoint
Stop here and request confirmation before implementing UI and data.

---

## PROMPT 2: High-Performance & Security Architecture

### Objective
Lock down performance and security defaults early.

### Instructions

1. **Performance optimizations:**
   - Use `expo-image` for all images with caching enabled
   - Implement lazy loading for screens
   - Memoize expensive components with `React.memo`
   - Use `useCallback` and `useMemo` where appropriate
   - For lists, use `FlatList` with proper optimization props

2. **Security measures:**
   - Prevent unsafe HTML/script injection
   - Client-side validation with Zod schemas
   - Never store secrets in the app
   - Use EAS secrets for runtime config (contact endpoint URL, etc.)
   - Sanitize all user inputs

3. **UI alignment:**
   - Right-side alignment for header actions and CTAs
   - Consistent spacing and layout using theme tokens

### Acceptance Criteria
- Base components wired with memoization and lazy loading
- No client-side secrets; environment config planned via EAS secrets
- Theme system established

### Checkpoint
Stop and request confirmation to proceed with UI implementation.

---

## PROMPT 3: Implement UI Screens & Navigation

### Objective
Build polished screens replicating the website's flow.

### Instructions

1. **Home Screen** (`app/index.tsx`):
   - Hero section: "Paramvir Marwah — Full Stack Developer"
   - Short pitch and value proposition
   - CTAs: View Projects, About Me, Contact
   - Header with right-aligned action (Settings or Contact icon)

2. **Projects List** (`app/projects/index.tsx`):
   - Grid/list of `ProjectCard` components
   - Each card shows: title, tags, short description, dummy thumbnail
   - On press: navigate to `/projects/[id]`
   - Optional: filter by technology tag

3. **Project Detail** (`app/projects/[id].tsx`):
   - Title and full description
   - Tech stack tags
   - Links (GitHub, Live Demo)
   - Image carousel with dummy images
   - Back navigation

4. **About Screen** (`app/about.tsx`):
   - Professional bio
   - Skills summary with icons/tags
   - Experience highlights
   - Education (optional)

5. **Contact Screen** (`app/contact.tsx`):
   - Form fields: Name, Email, Message
   - Validation with zod + react-hook-form
   - Right-aligned submit button
   - Store submissions locally (Zustand) until backend is ready
   - Success/error feedback

6. **Settings Screen** (`app/settings.tsx`):
   - Theme toggle (light/dark)
   - Optional: font size preference
   - Optional: notification preferences

### Acceptance Criteria
- Navigation flows smoothly across all screens
- UI is consistent, fast, and responsive
- Forms validate inputs and show inline errors
- Safe area handling works on all devices

### Checkpoint
Stop and request confirmation before integrating data and polishing.

---

## PROMPT 4: Data Model, Dummy Content & State

### Objective
Seed dummy data to enable meaningful UI rendering.

### Instructions

1. **Define TypeScript types:**
   ```typescript
   interface Project {
     id: string;
     title: string;
     description: string;
     fullDescription: string;
     tags: string[];
     images: string[];
     githubUrl?: string;
     liveUrl?: string;
     featured: boolean;
   }

   interface ContactSubmission {
     id: string;
     name: string;
     email: string;
     message: string;
     timestamp: number;
   }
   ```

2. **Populate dummy data** (`data/projects.ts`):
   - Create 6-10 projects
   - Use placeholder images: `https://picsum.photos/400/300?random=1`
   - Include diverse tech stacks: React, Node, Python, Django, Expo, TypeScript
   - Add realistic descriptions

3. **Zustand store** (`lib/store.ts`):
   ```typescript
   interface AppStore {
     theme: 'light' | 'dark';
     toggleTheme: () => void;
     projects: Project[];
     filterTag: string | null;
     setFilterTag: (tag: string | null) => void;
     contactSubmissions: ContactSubmission[];
     addContactSubmission: (submission: Omit<ContactSubmission, 'id' | 'timestamp'>) => void;
   }
   ```

4. **Wire data to UI:**
   - Connect Projects list to store
   - Implement tag filtering
   - Wire detail screen to project by ID

### Acceptance Criteria
- Projects list renders smoothly with real data
- Detail screen shows complete project information
- Filtering works performantly
- Contact form stores submissions locally

### Checkpoint
Stop and request confirmation before adding performance polish.

---

## PROMPT 5: Performance & Visual Polish

### Objective
Optimize rendering and keep the app smooth in Expo Go.

### Instructions

1. **List optimizations:**
   - Use `FlatList` with:
     - `keyExtractor`
     - `removeClippedSubviews={true}`
     - `maxToRenderPerBatch={10}`
     - `windowSize={21}`
   - Memoize `ProjectCard` component
   - Avoid inline functions in render props

2. **Image optimizations:**
   - Use `expo-image` with `contentFit` and `transition`
   - Enable memory and disk caching
   - Lazy load image carousels

3. **Visual polish:**
   - Add `expo-linear-gradient` for hero backgrounds
   - Smooth animations with `react-native-reanimated`
   - Haptic feedback on interactions (optional)
   - Loading states and skeletons

4. **Safe area handling:**
   - Wrap screens with `SafeAreaView` or use `useSafeAreaInsets`
   - Test on iPhone with notch and Android with different screen sizes

### Acceptance Criteria
- Smooth scrolling on mid-tier devices
- No gesture-handler or reanimated warnings
- Professional animations and transitions
- Proper safe area handling

### Checkpoint
Stop and request confirmation before backend wiring.

---

## PROMPT 6: Contact Backend Integration

### Objective
Add a minimal backend for contact form submission with secure handling.

### Instructions

1. **Backend setup** (separate repo/directory):
   - Create Node.js/Express server
   - POST `/api/contact` endpoint
   - Request validation with Zod
   - Rate limiting by IP (express-rate-limit)
   - Sanitize inputs
   - Email integration (Resend, SendGrid, or Nodemailer)
   - CORS configuration for mobile app

2. **Deploy backend:**
   - Render, Vercel, Fly.io, or Railway
   - Store API keys as environment variables
   - Get production URL

3. **Mobile app integration:**
   - Add backend URL to EAS secrets:
     ```bash
     eas secret:create --name API_BASE_URL --value https://your-backend.com
     ```
   - Create API client in `lib/api.ts`
   - Wire `ContactForm` to backend
   - Add retry logic and error handling
   - Show success/error toasts
   - Disable button during submission

### Acceptance Criteria
- Successful form submission to backend
- Confirmation UI in app (toast/modal)
- No secrets in client code
- Proper error handling and user feedback

### Checkpoint
Stop and request confirmation to proceed to testing setup.

---

## PROMPT 7: Testing Setup & Coverage

### Objective
Ensure the app is testable via unit tests before store builds.

### Instructions

1. **Configure Jest:**
   - Update `jest.config.js` for React Native
   - Setup test environment

2. **Write unit tests:**
   - `ProjectCard.test.tsx`: renders title, tags, handles press
   - `ContactForm.test.tsx`: validates fields, disables submit when invalid
   - `store.test.ts`: theme toggle, filter functionality
   - Navigation smoke tests

3. **Add test scripts** to `package.json`:
   ```json
   {
     "scripts": {
       "test": "jest",
       "test:watch": "jest --watch",
       "test:coverage": "jest --coverage"
     }
   }
   ```

4. **CI setup** (optional):
   - GitHub Actions workflow to run tests on PRs

### Acceptance Criteria
- All tests pass locally
- Coverage for critical components
- CI is green (if setup)

### Checkpoint
Stop and request confirmation before store preparation.

---

## PROMPT 8: Store Build Preparation

### Objective
Prepare app for real store submission.

### Instructions

1. **Update `app.json`/`app.config.js`:**
   ```json
   {
     "expo": {
       "name": "Paramvir Marwah Portfolio",
       "slug": "portfolio-app-expo",
       "version": "1.0.0",
       "orientation": "portrait",
       "icon": "./assets/icon.png",
       "userInterfaceStyle": "automatic",
       "splash": {
         "image": "./assets/splash.png",
         "resizeMode": "contain",
         "backgroundColor": "#ffffff"
       },
       "ios": {
         "supportsTablet": true,
         "bundleIdentifier": "com.paramvirmarwah.portfolio"
       },
       "android": {
         "adaptiveIcon": {
           "foregroundImage": "./assets/adaptive-icon.png",
           "backgroundColor": "#ffffff"
         },
         "package": "com.paramvirmarwah.portfolio"
       },
       "web": {
         "favicon": "./assets/favicon.png"
       }
     }
   }
   ```

2. **Generate assets:**
   - Create app icon (1024x1024)
   - Create splash screen
   - Use placeholder/branded assets

3. **EAS build configuration:**
   - Test preview builds:
     ```bash
     eas build --profile preview --platform ios
     eas build --profile preview --platform android
     ```

4. **App Store metadata preparation:**
   - App description
   - Keywords
   - Screenshots (prepare after build)
   - Privacy policy URL (if needed)

### Acceptance Criteria
- EAS preview builds succeed for both platforms
- App opens on test devices
- No build errors or warnings

### Checkpoint
Stop and request confirmation before final run.

---

## PROMPT 9: Final Run & Validation

### Objective
Start the dev server and validate the app on Expo Go; run backend if applicable.

### Instructions

1. **Start Expo dev server:**
   ```bash
   npx expo start
   ```

2. **Test in Expo Go:**
   - Scan QR code with Expo Go app
   - Validate all screens:
     - Home hero and navigation
     - Projects list and filtering
     - Project detail with images
     - About page content
     - Contact form submission
     - Settings theme toggle

3. **Performance validation:**
   - Smooth scrolling
   - Fast navigation
   - Image loading performance
   - No console warnings/errors

4. **Backend validation** (if deployed):
   - Contact form successfully posts
   - Error handling works
   - Success feedback appears

### Acceptance Criteria
- App runs reliably in Expo Go
- All features functional
- Contact form posts to backend (if deployed)
- No runtime errors
- Ready for production builds

### Checkpoint
Stop here. App is ready for EAS production builds and store submission.

---

## Production Build Commands

### iOS Build:
```bash
eas build --platform ios --profile production
```

### Android Build:
```bash
eas build --platform android --profile production
```

### Submit to Stores:
```bash
eas submit --platform ios
eas submit --platform android
```

---

## Key Principles

1. **Stop at checkpoints** - Wait for confirmation before proceeding
2. **Right-side UI alignment** - Important actions on the right
3. **Performance first** - Optimize from the start
4. **Security by default** - No secrets in code, validate everything
5. **TypeScript strict mode** - Type safety throughout
6. **Test before deploy** - Unit tests for critical paths
7. **Expo Go compatible** - No custom native modules initially
8. **Production ready** - Fast, secure, deployable

---

## Tech Stack Summary

- **Framework**: Expo (React Native)
- **Language**: TypeScript
- **Navigation**: expo-router (file-based)
- **State**: Zustand
- **Forms**: react-hook-form + Zod
- **Images**: expo-image
- **Testing**: Jest + React Native Testing Library
- **Build**: EAS
- **Backend**: Node.js/Express (optional)

---

End of instructions. Follow prompts sequentially and stop at each checkpoint.
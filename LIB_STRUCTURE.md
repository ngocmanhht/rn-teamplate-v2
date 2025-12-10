# Retail App - Libraries & Structure Documentation

## 📚 Overview

This is a React Native application built with TypeScript, designed for retail management. The app uses modern state management, API communication, navigation, and form handling patterns.

---

## 📦 Core Libraries

### UI & Navigation
- **react-native**: v0.82.1 - Core React Native framework
- **react-navigation**: v7.1.14 - Navigation framework
  - `@react-navigation/stack` - Stack-based navigation
  - `@react-navigation/bottom-tabs` - Bottom tab navigation
  - `@react-navigation/native` - Core navigation
- **react-native-screens** - Optimized screen management
- **react-native-gesture-handler** - Gesture handling
- **react-native-safe-area-context** - Safe area handling
- **lucide-react-native** - Icon library

### State Management
- **@reduxjs/toolkit** - Redux state management
- **react-redux** - React bindings for Redux
- **redux-persist** - Redux state persistence
- **react-native-mmkv** - MMKV storage for persistence

### Data Fetching & API
- **axios** - HTTP client
- **@tanstack/react-query** - Data fetching and caching

### Forms
- **react-hook-form** - Performant form handling
- **@hookform/resolvers** - Form validation resolvers
- **yup** - Schema validation

### UI Components
- **react-native-svg** - SVG support
- **react-native-toast-message** - Toast notifications
- **react-native-masked-view** - Masked view component

### Storage
- **react-native-mmkv** - High-performance key-value storage

---

## 🗂️ Project Structure

```
src/
├── assets/                  # Static assets
│   ├── fonts/              # Custom fonts
│   ├── images/             # Image assets
│   └── svg/                # SVG assets
│
├── components/             # Reusable UI components
│   ├── app-button/         # Custom button component
│   ├── app-container/      # Container component
│   ├── app-form-input/     # Form input wrapper
│   ├── app-header/         # Header component
│   ├── app-loading-indicator/  # Loading spinner
│   ├── app-svg/            # SVG wrapper component
│   ├── app-switch/         # Toggle switch component
│   ├── app-text/           # Text component
│   ├── app-text-input/     # Text input component
│   └── form-builder/       # Dynamic form builder
│
├── config/                 # Configuration files
│   └── toast-config.tsx    # Toast message configuration
│
├── const/                  # Constants
│   ├── app-colors.ts       # Color definitions
│   ├── app-font.ts         # Font configurations
│   ├── app-images.ts       # Image imports/paths
│   ├── app-screens.ts      # Screen names
│   ├── app-svg.ts          # SVG imports
│   └── status-code.ts      # HTTP status codes
│
├── hooks/                  # Custom React hooks
│   ├── use-app-toast.ts    # Toast notifications hook
│   ├── use-custom-navigation.ts - Custom navigation hook
│   ├── use-custom-route.ts - Custom route hook
│   ├── use-get-next-params.ts - Parameter passing hook
│   ├── use-is-focused.ts   # Screen focus detection
│   └── use-refresh.ts      # Refresh/reload hook
│
├── model/                  # TypeScript interfaces/types
│   ├── response.ts         # API response types
│   ├── token.ts            # Authentication token types
│   └── user.ts             # User model/interface
│
├── navigation/             # Navigation configuration
│   ├── navigation-service.ts - Navigation service
│   ├── root-navigator.tsx  - Root navigation setup
│   ├── authenticated/      - Authenticated user routes
│   ├── authentication/     - Auth stack (login, register)
│   └── types/              - Navigation type definitions
│
├── schema/                 # Validation schemas
│   └── example.schema.ts   - Example Yup validation schema
│
├── screens/                # Screen components
│   ├── home/               - Home screen
│   ├── login/              - Login screen
│   ├── register/           - Registration screen
│   └── splash/             - Splash/loading screen
│
├── services/               # API & service layer
│   ├── axios-services.ts   - Axios API client with interceptors
│   └── query-client.ts     - React Query configuration
│
├── store/                  # Redux store
│   ├── index.ts            - Store configuration
│   ├── hooks.ts            - Redux hooks (useAppDispatch, useAppSelector)
│   └── slices/             - Redux slices
│       ├── appSlice.ts     - App state (auth, user data)
│       └── uiSlice.ts      - UI state (theme, modals)
│
└── utils/                  # Utility functions
    └── index.ts            - Helper functions

Root Config Files:
├── app.json                - React Native app configuration
├── App.tsx                 - Entry point component
├── babel.config.js         - Babel configuration
├── jest.config.js          - Jest testing configuration
├── metro.config.js         - Metro bundler configuration
├── package.json            - Dependencies & scripts
├── tsconfig.json           - TypeScript configuration
└── index.js                - Application entry

```

---

## 🔌 Key Architecture Patterns

### State Management (Redux + Redux Persist)
- **MMKV Storage**: High-performance key-value storage for persisting Redux state
- **Redux Persist**: Automatically persists and rehydrates app state across sessions
- **Slices**: Modular reducer functions (appSlice, uiSlice)

### API Communication
- **Axios Client** (`services/axios-services.ts`):
  - Centralized API configuration
  - Request/response interceptors
  - Automatic token refresh for expired sessions
  - Error handling with queue management
  - Base URL from environment variables (`@env`)

- **React Query** (`services/query-client.ts`):
  - Data fetching and caching
  - Automatic refetching and synchronization
  - Built-in error handling and retry logic

### Forms
- **React Hook Form**: Performant form state management with minimal re-renders
- **Yup Schemas**: Schema validation with error messages
- **Custom Form Components**: Wrapper components that integrate with React Hook Form

### Navigation
- **React Navigation**: Stack and bottom-tab navigation
- **Navigation Service**: Centralized navigation without passing navigation prop through components
- **Type-safe Routes**: TypeScript types for screen names and parameters

---

## 🎨 Design System Components

### Component Library (`components/`)

#### Atomic Components:
- **app-text**: Typography component with font variants
- **app-button**: Customizable button with loading states
- **app-text-input**: Form input with validation feedback
- **app-switch**: Toggle switch component

#### Composite Components:
- **app-container**: Safe area container wrapper
- **app-header**: Navigation header
- **app-form-input**: Text input integrated with React Hook Form
- **app-loading-indicator**: Loading spinner/skeleton

#### Utilities:
- **app-svg**: SVG wrapper for icon rendering
- **form-builder**: Dynamic form generation from schema

---

## 🔐 Authentication Flow

1. **Splash Screen**: Initial app load, token check
2. **Authentication Stack**: Login → Register → Reset Password
3. **Authenticated Stack**: Main app navigation after successful login
4. **Token Management**: Axios interceptors handle:
   - Token injection in request headers
   - Automatic token refresh when expired
   - Queue management for concurrent requests during refresh

---

## 🛠️ Development Scripts

```bash
# Start development server
yarn start

# Run on Android
yarn android

# Run on iOS
yarn ios

# Run tests
yarn test

# Lint code
yarn lint
```

---

## 📋 Key Files Explanation

### `services/axios-services.ts`
- Axios instance configuration
- Request/response interceptors
- Token refresh logic
- Error handling queue for failed requests

### `store/index.ts`
- Redux store setup
- Redux Persist configuration
- MMKV storage integration

### `navigation/root-navigator.tsx`
- Navigation structure setup
- Stack and tab navigation configuration
- Deep linking setup (if applicable)

### `model/response.ts`
- API response interfaces
- Pagination response types
- Standard error response format

### `hooks/use-app-toast.ts`
- Toast notification helper
- Centralized toast configuration

---

## 📱 Environment Configuration

The app uses environment variables (loaded via `@env` module):
- `API_URL`: Backend API endpoint
- Other environment-specific configurations

Ensure `.env` file is properly configured for development/production.

---

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   yarn install
   ```

2. **Set up environment variables**: Create `.env` file with required variables

3. **Install iOS dependencies** (if developing for iOS):
   ```bash
   bundle install
   bundle exec pod install
   ```

4. **Start development**:
   ```bash
   yarn start
   ```

5. **Run on device/emulator**:
   ```bash
   yarn android  # or
   yarn ios
   ```

---

## 📚 Additional Resources

- [React Native Documentation](https://reactnative.dev)
- [React Navigation Docs](https://reactnavigation.org)
- [Redux Toolkit Docs](https://redux-toolkit.js.org)
- [React Query Docs](https://tanstack.com/query)
- [React Hook Form Docs](https://react-hook-form.com)
- [Yup Validation Docs](https://github.com/jquense/yup)

---

## 📝 Notes

- The app uses TypeScript for type safety
- State is persisted across app sessions via Redux Persist + MMKV
- API calls are centralized through Axios service
- Forms use React Hook Form for performance and simplicity
- All custom components follow consistent naming convention (`app-*`)

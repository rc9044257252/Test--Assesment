# BWStory — React Native App

Discover + Profile screens inspired by BWStory (Blackcoffer) from Play Store.

---

## 📁 File Structure

```
BWStory/
├── App.js                          # Root entry point
├── index.js                        # AppRegistry
├── app.json
├── package.json
├── babel.config.js
├── metro.config.js
│
└── src/
    ├── theme/
    │   └── index.js                # Colors, Spacing, Radius, FontSize
    │
    ├── context/
    │   └── AuthContext.js          # User state, save/like actions, AsyncStorage
    │
    ├── services/
    │   └── api.js                  # NewsAPI integration + fallback data
    │
    ├── hooks/
    │   └── useNews.js              # useDiscover, useSearch, useUserVideos
    │
    ├── components/
    │   └── index.js                # All reusable UI components
    │
    ├── navigation/
    │   └── AppNavigator.js         # Stack + Bottom Tab Navigator
    │
    └── screens/
        ├── DiscoverScreen.js       # Main discover screen (dynamic)
        ├── ProfileScreen.js        # Profile screen (dynamic)
        ├── StoryDetailScreen.js    # Story detail with like/save/share
        └── PlaceholderScreens.js   # Settings, Notifications, etc.
```

---

## 🚀 Setup & Run

### Step 1 — Prerequisites
Make sure you have React Native environment ready:
- Node.js 18+
- JDK 17
- Android Studio + SDK
- Android Emulator or Physical device

### Step 2 — Install Dependencies
```bash
cd BWStory
npm install
```

### Step 3 — Android Setup (link native modules)
```bash
cd android
./gradlew clean
cd ..
```

### Step 4 — Run on Android
```bash
# Start Metro bundler (in one terminal)
npx react-native start

# Run on Android (in another terminal)
npx react-native run-android
```

---

## 🔑 Dynamic Data Setup (NewsAPI)

The app uses **NewsAPI.org** for real news data.

### Get Free API Key:
1. Go to https://newsapi.org/register
2. Sign up for free (100 requests/day on free plan)
3. Copy your API key

### Add Your Key:
Open `src/services/api.js` and replace:
```js
const NEWS_API_KEY = 'YOUR_NEWSAPI_KEY_HERE';
```
with your actual key:
```js
const NEWS_API_KEY = 'abc123yourkey';
```

> **Without API key:** App still works with 10 built-in fallback news stories.

---

## 📱 Features

### Discover Screen
- ✅ Dynamic news from NewsAPI
- ✅ Category filter pills (All, Sports, Politics, Tech, etc.)
- ✅ Tap-to-search with debounced live search
- ✅ Featured story card (trending)
- ✅ Trending horizontal scroll
- ✅ Latest stories vertical list
- ✅ Pull-to-refresh
- ✅ Infinite scroll / pagination
- ✅ Loading skeletons
- ✅ Error state with retry

### Profile Screen
- ✅ Dynamic user data (stored in AsyncStorage)
- ✅ Stats: Stories, Followers, Views, Rating
- ✅ Achievement chips
- ✅ Videos / Liked / Saved tabs
- ✅ 3-column video grid (from real API)
- ✅ Full settings menu with navigation
- ✅ Like & Save articles (persisted)
- ✅ Pull-to-refresh

### Story Detail Screen
- ✅ Full story view
- ✅ Like / Unlike (persisted)
- ✅ Save / Unsave (persisted)
- ✅ Native Share sheet
- ✅ Open original article in browser

### Navigation
- ✅ Bottom Tab Navigator (5 tabs)
- ✅ Stack Navigator for all sub-screens
- ✅ Discover → Story Detail
- ✅ Profile → Edit Profile, Settings, Notifications, Privacy, Help, Terms, Analytics
- ✅ Custom tab bar with upload button

---

## 📦 Build APK

### Debug APK
```bash
cd android
./gradlew assembleDebug
# APK at: android/app/build/outputs/apk/debug/app-debug.apk
```

### Release APK
```bash
# First generate keystore:
keytool -genkey -v -keystore bwstory.keystore -alias bwstory -keyalg RSA -keysize 2048 -validity 10000

# Add to android/gradle.properties:
MYAPP_UPLOAD_STORE_FILE=bwstory.keystore
MYAPP_UPLOAD_KEY_ALIAS=bwstory
MYAPP_UPLOAD_STORE_PASSWORD=yourpassword
MYAPP_UPLOAD_KEY_PASSWORD=yourpassword

# Build:
cd android
./gradlew assembleRelease
# APK at: android/app/build/outputs/apk/release/app-release.apk
```

---

## 🎨 Theme

| Token | Value |
|-------|-------|
| Background | `#0a0a0f` |
| Surface | `#12121a` |
| Accent | `#ff3d5a` |
| Text | `#f5f5fa` |
| Muted | `#6b6b8a` |

---

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `@react-navigation/native` | Navigation |
| `@react-navigation/bottom-tabs` | Tab bar |
| `@react-navigation/native-stack` | Stack nav |
| `axios` | API calls |
| `moment` | Date formatting |
| `@react-native-async-storage/async-storage` | Persist user data |
| `react-native-gesture-handler` | Gesture support |
| `react-native-reanimated` | Animations |
| `react-native-safe-area-context` | Safe area |

---

## 🛠 Troubleshooting

**Metro bundler error:**
```bash
npx react-native start --reset-cache
```

**Android build fails:**
```bash
cd android && ./gradlew clean && cd .. && npx react-native run-android
```

**react-native-vector-icons not showing:**
```bash
npx react-native-asset
```

---

Made with ❤️ — BWStory UI Assignment

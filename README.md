# 📱 Educase React Native Assignment

A simple, production-like mobile application built using **React Native CLI + TypeScript** that demonstrates real-world app architecture, state management, and performance handling.

---

## 🚀 Features

* 📄 **Post Listing Screen**

  * Fetches data from a public API (JSONPlaceholder)
  * Displays a large list using `FlatList`

* 🔍 **Search Functionality**

  * Debounced search for performance
  * Instant filtering of list items

* 🔄 **Infinite Scrolling**

  * Pagination using API
  * Loads more data as user scrolls

* 📑 **Detail Screen**

  * Navigate to post details
  * Data fetched from Redux store (no prop drilling)

* 🧠 **State Management**

  * Implemented using Redux Toolkit
  * Async data fetching with `createAsyncThunk`

* 💾 **Persistence**

  * App state stored using AsyncStorage
  * Restores data after app restart

* 🔁 **App Lifecycle Handling**

  * Saves state when app goes to background
  * Restores state on reopen

* ⚠️ **Error & Empty States**

  * Loading indicator
  * Retry mechanism
  * Empty search handling

* ⚡ **Performance Optimizations**

  * FlatList optimizations (`windowSize`, batching)
  * Memoization (`useMemo`, `useCallback`)
  * Debounced search

---

## 🛠 Tech Stack

* React Native CLI
* TypeScript
* Redux Toolkit
* React Navigation (Native Stack)
* AsyncStorage

---

## 📁 Project Structure

```
src/
 ├── api/            # API calls
 ├── components/     # Reusable UI components
 ├── hooks/          # Custom hooks (debounce)
 ├── navigation/     # Navigation setup
 ├── screens/        # App screens
 ├── store/          # Redux store & slices
 ├── types/          # TypeScript types
 └── utils/          # Utilities (storage)
```

---

## ⚙️ Setup & Run

### 1. Install dependencies

```bash
npm install
```

---

### 2. Start Metro

```bash
npx react-native start
```

---

### 3. Run Android app

```bash
npx react-native run-android
```

> ⚠️ Make sure Android emulator is running or device is connected

---

## 🧪 What to Test

* App loads initial list
* Infinite scrolling works
* Search filters correctly
* Navigation to detail screen works
* Data persists after app restart
* App handles background → resume correctly
* Error state works (disable internet and retry)

---

## 🧠 Key Technical Decisions

### 1. Redux Toolkit

Used for predictable state management and better handling of async API calls using `createAsyncThunk`.

### 2. Debounced Search

Prevents unnecessary filtering operations and improves performance for large lists.

### 3. ID-based Navigation

Instead of passing full objects, only `id` is passed and data is fetched from the store → scalable and clean.

### 4. Persistence Strategy

Entire Redux state is saved and restored using AsyncStorage to simulate real-world offline capability.

### 5. FlatList Optimization

Used batching, windowing, and memoization to ensure smooth scrolling performance.

---

## 🔧 Improvements (With More Time)

* Add offline caching with API sync
* Implement favorites/bookmark feature
* Add unit & integration tests
* Improve UI/UX (animations, better styling)
* Handle network status (online/offline detection)
* Normalize Redux state for scalability

---

## 📌 Notes

* No third-party UI libraries used (as per requirement)
* Focus was on **clean architecture, performance, and real-world handling**
* UI kept minimal intentionally

---

## 👨‍💻 Author

Developed as part of a React Native technical assignment.

---

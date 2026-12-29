# ⚡ QUICK REFERENCE - Run & Launch in 10 Minutes

## 🎯 YOUR 3-STEP LAUNCH GUIDE

```
STEP 1: OPEN PROJECT (2 min)
┌─────────────────────────────────────────────────────────┐
│ • Launch Android Studio                                 │
│ • File → Open                                           │
│ • Select: C:\Users\...\Desktop\project\EmotionalWeatherApp │
│ • Wait for Gradle sync ⏳                               │
└─────────────────────────────────────────────────────────┘

STEP 2: START EMULATOR (3 min)
┌─────────────────────────────────────────────────────────┐
│ • Tools → Device Manager                                │
│ • + Create Device (if needed)                           │
│ • Select Pixel 5, API 30+                               │
│ • Click Play ▶️ to start                                │
│ • Wait for boot ⏳                                      │
└─────────────────────────────────────────────────────────┘

STEP 3: RUN APP (1 min)
┌─────────────────────────────────────────────────────────┐
│ • Click Run ▶️ button (or Shift+F10)                    │
│ • Select emulator                                       │
│ • Click "Run"                                           │
│ • App launches! 🎉                                      │
└─────────────────────────────────────────────────────────┘
```

---

## 🔧 TERMINAL COMMANDS

```bash
# Open Terminal in Android Studio: View → Tool Windows → Terminal

./gradlew clean        # Clean build
./gradlew build        # Build project
./gradlew test         # Run tests
./gradlew installDebug # Install on emulator
```

---

## 📱 WHAT YOU'LL SEE

```
┌──────────────────────────────────────────┐
│  Emotional Weather Forecast              │
│                                          │
│  [Color Box - Emotion Icon]              │
│                                          │
│  Emotion: Happy                          │
│  Weather: Sunny                          │
│  Intensity: 85%                          │
│  Great day ahead - share joy!            │
│                                          │
│  [  REFRESH  ]                           │
├──────────────────────────────────────────┤
│ 7-Day Forecast                           │
│                                          │
│ Mon                                      │
│ Emotion: Calm                            │
│ Weather: Partly Cloudy (60%)             │
│ Tip: Perfect for important tasks         │
│                                          │
│ Tue                                      │
│ Emotion: Excited                         │
│ Weather: Sunny (92%)                     │
│ Tip: Channel energy into passions        │
│ ...                                      │
└──────────────────────────────────────────┘
```

---

## ✅ SUCCESS CHECKLIST

After launch, verify:
- [ ] App opens without crash
- [ ] Current weather displays
- [ ] Color background visible
- [ ] Intensity % shows
- [ ] Forecast list appears
- [ ] Refresh button works
- [ ] No error messages

---

## ⚠️ QUICK FIXES

| Problem | Solution |
|---------|----------|
| Gradle stuck | File → Invalidate Caches → Restart |
| Emulator won't start | Create new device, ensure API 24+ |
| App crashes | Build → Clean Project → Rebuild |
| Resources not found | Build → Rebuild Project |
| "Device offline" | Restart emulator or phone |

---

## 📍 PROJECT LOCATION
```
C:\Users\Prasadarao\OneDrive\Desktop\project\EmotionalWeatherApp
```

---

## 📚 KEY FILES TO KNOW

```
app/src/main/
├── java/com/emotionalweather/
│   ├── MainActivity.java          ← Main screen
│   ├── services/
│   │   └── EmotionalWeatherService.java  ← Logic
│   └── utils/
│       └── EmotionalWeatherGenerator.java ← Data
└── res/
    ├── layout/
    │   ├── activity_main.xml      ← Main screen layout
    │   └── item_forecast.xml      ← List items
    └── values/
        ├── strings.xml            ← Text
        └── colors.xml             ← Colors
```

---

## 🎯 COMMON TASKS

### Build APK for Testing
```bash
./gradlew assembleDebug
# Result: app/build/outputs/apk/debug/app-debug.apk
```

### Build Release APK (for app store)
```bash
./gradlew assembleRelease
# Result: app/build/outputs/apk/release/app-release.apk
```

### Run Unit Tests
```bash
./gradlew test
# Expect: 20+ tests pass ✅
```

### View Logcat (App output)
```
View → Tool Windows → Logcat
```

---

## ⏱️ EXPECTED TIMES

| Action | Time |
|--------|------|
| Gradle first sync | 2-3 min |
| Emulator start | 1-2 min |
| First build | 30-60 sec |
| Refresh button | <1 sec |

---

## 🎓 WHAT YOU'LL LEARN

✅ How to set up Android Studio  
✅ How to use Android emulators  
✅ How to build & run Android apps  
✅ How RecyclerView works  
✅ Material Design principles  

---

## 🎉 YOU'RE READY!

Everything is configured and error-free.

Just follow the 3 steps above and your app will be running! 🚀

---

**Need help? Check:**
- START_HERE.md (2 min read)
- RUN_AND_LAUNCH.md (5 min read)
- README.md (10 min read)

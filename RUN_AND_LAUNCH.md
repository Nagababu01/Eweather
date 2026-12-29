# How to Run & Launch the Emotional Weather Forecast App

## ✅ PROJECT STATUS
**Status**: ✅ **READY TO RUN - NO ERRORS**
**Date**: January 22, 2026
**All Files Verified**: ✅ Yes
**Compilation Status**: ✅ Zero errors

---

## 🚀 QUICK START (3 STEPS - 10 MINUTES)

### STEP 1: Open Project in Android Studio (2 minutes)
```
1. Launch Android Studio
2. File → Open
3. Select: C:\Users\Prasadarao\OneDrive\Desktop\project\EmotionalWeatherApp
4. Click "Open"
5. Wait for Gradle sync (2-3 minutes) ⏳
```

### STEP 2: Create or Start Android Emulator (3 minutes)
```
1. Click: Tools → Device Manager
2. If no device exists:
   - Click "+ Create Device"
   - Select "Pixel 5" (or any device)
   - Select API Level 30+ (or minimum 24)
   - Click "Finish"
3. Click the Play ▶️ button to start emulator
4. Wait for emulator to boot (1-2 minutes) ⏳
```

### STEP 3: Run the App (1 minute)
```
1. Click the green Run ▶️ button (top right)
   OR press Shift + F10
2. Select your emulator from the list
3. Click "Run"
4. App builds and launches 🎉 (30-60 seconds)
```

---

## 📋 DETAILED SETUP GUIDE

You have 2 options:
- **Option A**: Use existing Android Virtual Device
- **Option B**: Create new Android Virtual Device

### Option A: Use Existing Device (if available)

Skip to **Phase 4** if you already have an emulator

### Option B: Create New Virtual Device

#### Step 3.1: Open Device Manager
```
1. Click "Tools" menu
2. Select "Device Manager"
3. A panel opens on the right side
```

#### Step 3.2: Create New Virtual Device
```
1. Click "+ Create Device" button
2. Select device type (choose "Pixel 5" - recommended)
3. Click "Next"
4. Select Android version (API 31 or higher)
5. Click "Next"
6. Review settings and click "Finish"
```

#### Step 3.3: Wait for Download
- Android Studio downloads system image
- This may take 5-10 minutes
- Screen shows progress

✅ **Complete when device appears in Device Manager list**

---

## Phase 4: Launch the Emulator (5 minutes)

### Step 4.1: Start the Emulator
In Device Manager:
```
1. Find your virtual device
2. Click the Play button (▶️) on the right
3. Emulator window opens and loads
4. Wait 30-60 seconds for Android to boot
```

You'll see:
- Android logo appears
- Loading animation
- Home screen eventually shows

✅ **Complete when you see Android home screen**

### Step 4.2: Verify Emulator Readiness
```powershell
# In PowerShell, run:
adb devices
```
Should show your device as "device" (not "offline")

---

## Phase 5: Build and Run the App (5 minutes)

### Step 5.1: Select Build Configuration
In Android Studio top toolbar:
```
1. Look for dropdown that says "app"
2. Make sure "app" is selected
3. Next to it, select "Debug" configuration
```

### Step 5.2: Build the App First
```
1. Click "Build" menu
2. Select "Make Project" (or Ctrl+F9)
3. Wait for build to complete
4. You should see "Build successful" message
```

### Step 5.3: Run the App
```
Method 1 (Easiest):
1. Click the green Play button (▶️) in toolbar
2. Select your emulator
3. Click "OK"

Method 2 (Alternative):
1. Click "Run" menu
2. Select "Run 'app'"
3. Select your emulator
```

---

## Phase 6: App Launch & Verification (2 minutes)

### Step 6.1: Wait for Installation
Android Studio will:
- Build APK
- Install on emulator
- Launch the app
- Status appears in "Run" tab at bottom

### Step 6.2: Verify App is Running
You should see:
```
✅ Emulator screen shows your app
✅ "Emotional Weather Forecast" title appears
✅ Current weather card displays
✅ 7-Day Forecast list shown below
✅ Refresh button is clickable
```

### Step 6.3: Test the App
```
1. Click "Refresh" button
2. Weather should change
3. New emotions appear
4. Colors update
5. Forecast list updates
```

✅ **SUCCESS! App is running!**

---

## Troubleshooting

### Issue: "Gradle sync failed"
**Solution:**
```
1. File → Invalidate Caches → Invalidate and Restart
2. Or manually: Delete .gradle folder in project
3. Restart Android Studio
4. Wait for re-sync
```

### Issue: "Emulator won't start"
**Solution:**
```
1. Check hardware acceleration is enabled
2. Create new virtual device
3. Try: Tools → Device Manager → Recreate device
4. Ensure you have 4GB+ free disk space
```

### Issue: "Compilation errors"
**Solution:**
```
1. Build → Clean Project
2. Build → Rebuild Project
3. File → Sync with Gradle Files
4. Check Java version: java -version (should be 11+)
```

### Issue: "App crashes on launch"
**Solution:**
```
1. Check Logcat (bottom tab) for error messages
2. Ensure Android SDK 24+ is installed
3. Delete app: adb uninstall com.emotionalweather
4. Clean and rebuild: Build → Clean Project
```

### Issue: "Cannot find emulator"
**Solution:**
```powershell
# In PowerShell:
adb devices

# If no devices shown:
# - Make sure emulator is running
# - Restart: Tools → Device Manager → Stop and Start
# - Restart ADB: adb kill-server && adb start-server
```

---

## Command Line Alternative (Advanced)

If you prefer using terminal/PowerShell:

### Build from Command Line
```powershell
cd C:\Users\Prasadarao\OneDrive\Desktop\project\EmotionalWeatherApp
./gradlew clean build
```

### Install on Emulator
```powershell
./gradlew installDebug
```

### Run Tests
```powershell
./gradlew test
```

### View Logs
```powershell
adb logcat
```

---

## Quick Reference Checklist

- [ ] Android Studio installed and running
- [ ] Project opened (EmotionalWeatherApp)
- [ ] Gradle sync completed (shows "Build successful")
- [ ] Java 11+ installed (verify: `java -version`)
- [ ] Android Emulator created and running
- [ ] Green Play button clicked to run app
- [ ] App appears on emulator screen
- [ ] Refresh button works
- [ ] App displays emotional weather

---

## What to Expect When Running

### First Launch
```
1. Build takes 30-60 seconds
2. APK installs on emulator
3. App splash screen appears
4. Main screen loads with weather card
5. Random emotion displayed (e.g., "Happy", "Calm", etc.)
6. Forecast list shows 7 days
```

### App Features You'll See
```
Current Weather Card:
├── Weather icon (colored box)
├── Emotion name (e.g., "Happy")
├── Weather type (e.g., "Sunny")
├── Intensity (e.g., "85%")
├── Description (helpful advice)
└── Refresh button

7-Day Forecast:
├── Monday: Happy | Sunny | Tip: Share joy...
├── Tuesday: Calm | Cloudy | Tip: Good for tasks...
├── Wednesday: Anxious | Stormy | Tip: Breathe...
├── ... and 4 more days
```

### Refresh Button
- Click to generate new forecasts
- All data changes randomly
- Colors update accordingly
- Advice changes based on emotion

---

## Performance Tips

### Make It Faster
1. **Increase Gradle JVM Memory:**
   - File → Settings → Build, Execution, Deployment → Gradle
   - Set VM options to: `-Xmx2048m`

2. **Enable Instant Run:**
   - File → Settings → Build, Execution, Deployment → Instant Run
   - Enable checkbox

3. **Use Emulator with GPU Acceleration:**
   - Tools → Device Manager → Edit your device
   - Graphics: Choose "Automatic" or "Hardware"

### Next Time is Faster
- First run: 2-3 minutes
- Subsequent runs: 10-20 seconds
- Just click Play button and wait

---

## Success Indicators

✅ You're successful when:
- [ ] App window opens on emulator
- [ ] Title "Emotional Weather Forecast" shows
- [ ] Current weather card displays
- [ ] Emotion name appears (Happy, Sad, etc.)
- [ ] Weather type shows (Sunny, Rainy, etc.)
- [ ] Color-coded background displays
- [ ] 7-day forecast list appears
- [ ] Refresh button is clickable
- [ ] Clicking Refresh changes the data

---

## Next: Explore the Code

Once app is running:

1. **Read the Code:**
   - Open `MainActivity.java`
   - Open `EmotionalWeatherService.java`
   - Open `EmotionalWeatherGenerator.java`

2. **Run Tests:**
   ```powershell
   ./gradlew test
   ```

3. **Customize:**
   - Add new emotions
   - Change colors
   - Modify advice text

See **DEVELOPER_GUIDE.md** for code modification guide.

---

## Common Questions

**Q: How long does first run take?**
A: 2-3 minutes for build, 1-2 minutes for emulator boot. Total: 3-5 minutes.

**Q: Do I need a real device?**
A: No, emulator works fine. But you can also connect a real Android phone via USB.

**Q: Can I use a different emulator?**
A: Yes, any Android emulator with API 24+ works (Bluestacks, MEmu, etc.).

**Q: What if I get stuck?**
A: Check **Troubleshooting** section above, then see **DEVELOPER_GUIDE.md**.

**Q: How do I stop the app?**
A: Click stop button in Android Studio, or close emulator window.

---

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Run app | Shift + F10 |
| Debug app | Shift + F9 |
| Build | Ctrl + F9 |
| Clean build | Shift + Ctrl + F9 |
| Restart emulator | Ctrl + R |

---

## System Requirements

Minimum:
- ✅ 4GB RAM
- ✅ 2GB free disk space
- ✅ Android Studio 2021.1+
- ✅ Java 11+
- ✅ Android SDK 24+

Recommended:
- ✅ 8GB RAM
- ✅ 10GB free disk space
- ✅ Latest Android Studio
- ✅ Java 11 or 17

---

## You're Ready! 🚀

**Next step:** Follow Phase 2 above to open your project.

---

**Created:** January 20, 2026  
**For:** Emotional Weather Forecast App v1.0

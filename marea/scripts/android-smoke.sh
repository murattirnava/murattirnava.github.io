#!/usr/bin/env bash
set -euo pipefail
pkg=com.murattirnava.marea.preview
apk=native/android/app/build/outputs/apk/debug/app-debug.apk
adb install -r "$apk"
adb shell settings put global window_animation_scale 0
adb shell settings put global transition_animation_scale 0
adb shell settings put global animator_duration_scale 0
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
# Avoid the first-run navigation tutorial obscuring the game on fresh AVDs.
adb shell settings put secure immersive_mode_confirmations confirmed
start_game() {
  adb shell am start -W -n "$pkg/com.murattirnava.marea.GameActivity"
}
home_ready() {
  for i in $(seq 1 15); do
    sleep 2
    adb shell pidof "$pkg" || break
    adb exec-out screencap -p > "native-$1.png"
    adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 || continue
    adb exec-out cat /sdcard/ui.xml > "/tmp/ui-$1.xml"
    grep -Eiq 'Acente masası|Pazarlık|Otele gir|Bodrum GT' "/tmp/ui-$1.xml" && return 0
  done
  adb logcat -d -t 1200 | grep -Ei 'fatal exception|chromium|uncaught|AndroidRuntime|Marea|WebViewFactory' | tail -35 || true
  head -c 3200 "/tmp/ui-$1.xml" || true
  return 1
}
start_game
home_ready launch
adb shell input keyevent KEYCODE_HOME
sleep 2
adb shell am force-stop "$pkg"
start_game
home_ready restart
echo 'Offline packaged game visible after cold boot and process restart'

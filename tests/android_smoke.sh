#!/usr/bin/env bash
set -euo pipefail
pkg=com.famous37.irregularverbs.plusy
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb logcat -c
for attempt in 1 2; do
  adb shell am force-stop "$pkg"
  adb shell am start -W -n "$pkg/.MainActivity" | tee /tmp/irregular-start.txt
  grep -q 'Status: ok' /tmp/irregular-start.txt
  sleep 8
  adb shell pidof "$pkg" | grep -q '[0-9]'
  adb shell dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity' | grep -F "$pkg"
done
adb shell dumpsys jobscheduler > /tmp/irregular-jobs.txt
grep -F "$pkg/.UpdateJob" /tmp/irregular-jobs.txt
adb logcat -d -s AndroidRuntime:E > /tmp/irregular-crash.txt
if grep -F "Process: $pkg" /tmp/irregular-crash.txt; then cat /tmp/irregular-crash.txt; exit 1; fi
echo "PASS: Android cold start, restart, foreground activity and update job"

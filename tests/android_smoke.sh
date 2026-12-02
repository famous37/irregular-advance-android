#!/usr/bin/env bash
set -euo pipefail
pkg=com.famous37.irregularverbs.plusy
diagnostics() {
  rc=$?
  if [ "$rc" -ne 0 ]; then
    echo "Smoke test failed at line ${BASH_LINENO[0]} (exit $rc)"
    adb exec-out screencap -p > test-artifacts/failure.png || true
    adb shell pidof "$pkg" || true
    adb shell dumpsys activity activities | grep -E 'ResumedActivity|mLastPausedActivity|com.famous37.irregularverbs.plusy' || true
    adb logcat -d -b crash || true
    adb logcat -d -s AndroidRuntime:E IrregularAdvance:V chromium:W ActivityTaskManager:I | tail -n 250 || true
  fi
}
mkdir -p test-artifacts
trap diagnostics EXIT
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard || true
for attempt in 1 2; do
  echo "Cold start $attempt"
  adb shell am force-stop "$pkg"
  adb logcat -c
  adb shell am start -W -n "$pkg/.MainActivity" | tee /tmp/irregular-start.txt
  grep -q 'Status: ok' /tmp/irregular-start.txt
  ready=0
  for i in $(seq 1 20); do
    adb shell dumpsys activity activities > /tmp/irregular-activity.txt
    adb logcat -d -s IrregularAdvance:I > /tmp/irregular-ui.txt
    if adb shell pidof "$pkg" >/dev/null 2>&1 && grep -E 'mResumedActivity|topResumedActivity' /tmp/irregular-activity.txt | grep -F "$pkg" && grep -F 'Web UI ready: true' /tmp/irregular-ui.txt && grep -F 'Edge geometry ready: true' /tmp/irregular-ui.txt && grep -F 'Native edge coverage: true' /tmp/irregular-ui.txt; then
      ready=1
      break
    fi
    sleep 2
  done
  test "$ready" = 1
  sleep 5
  adb exec-out screencap -p > "test-artifacts/cold-start-${attempt}.png"
  if [ "$attempt" = 2 ]; then
    adb shell input swipe 160 470 160 220 350
    sleep 2
    adb exec-out screencap -p > test-artifacts/scrolled-glass.png
  fi
  adb shell pidof "$pkg"
  adb shell dumpsys activity activities > /tmp/irregular-activity.txt
  grep -E 'mResumedActivity|topResumedActivity' /tmp/irregular-activity.txt | grep -F "$pkg"
  adb logcat -d -b crash > /tmp/irregular-crash.txt
  if grep -F "Process: $pkg" /tmp/irregular-crash.txt; then cat /tmp/irregular-crash.txt; exit 1; fi
done
adb shell dumpsys jobscheduler > /tmp/irregular-jobs.txt
grep -F "$pkg/.UpdateJob" /tmp/irregular-jobs.txt
echo "PASS: Android cold start, restart, rendered Web UI, foreground activity and update job"

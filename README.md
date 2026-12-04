# Irregular Advance

**Latest stable release: 2.0.5**

[Download / Завантажити](https://github.com/famous37/irregular-advance-android/releases/latest) · [Feedback / Відгуки](https://github.com/famous37/irregular-advance-android/issues)

Offline English learning for everyday and healthcare communication: 253 irregular verbs, 182 OET-inspired language exercises and 2,912 bundled audio clips. English and Ukrainian, no ads or accounts. The clinical exercises are language practice, not clinical guidance or official OET materials.

**Українською:** застосунок для вивчення англійської мови, неправильних дієслів та професійної медичної лексики. 253 дієслова, 182 мовні завдання у стилі OET, 2 912 аудіозаписів. Українська й англійська мови, автономна робота, без реклами та реєстрації. APK і AAB доступні в останньому релізі.

## Original build & migration notes (v2.0.0)

The following section documents the original project setup and signing migration; the current published release is linked above.

1. Create the GitHub repository `famous37/irregular-advance-android` (empty, main branch). The updater is configured to this exact repository. If using another name change `UpdateJob.REPO` before building.
2. Extract this archive and push the contents (including hidden `.github/` and `.gitignore`). Do not upload the separate signing archive or its contents.
3. Repository Settings → Secrets and variables → Actions → New repository secret. Set `KEYSTORE_BASE64` and `KEYSTORE_PASSWORD` from the separate private key package. Optional `KEYSTORE_ALIAS` and `KEY_PASSWORD` support an existing original key. If replacing an existing release, use the original signing key, not a newly generated one.
4. Run the workflow `Android build and release` on main; it tests JS UI, asset coverage, Java version comparison, Android lint and debug assembly. Review results and install debug APK on a test device.
5. After physical-device verification and confirming content distribution rights, create and push tag `v2.0.0`. The workflow builds signed APK and AAB, verifies signatures and publishes GitHub Release with SHA256SUMS.txt.

```sh
git init -b main
git add .
git commit -m 'Irregular Advance 2.0.0: Android project and UI improvements'
git remote add origin https://github.com/famous37/irregular-advance-android.git
git push -u origin main
# After green CI and physical device checks:
git tag v2.0.0
git push origin v2.0.0
```

Android project: package `com.famous37.irregularverbs.plusy`, versionCode 20, minSdk 24, targetSdk 36. Gradle 8.11.1, AGP 8.10.1, Java 17. Build locally with Android SDK 36 and Gradle installed: `gradle :app:assembleDebug`.

## Signing & migration

Original v1.9.0 certificate SHA256: `633f8d5cb51b68be08fa7dea05acc4a1828b26497b95af00545cdbee27e40b33`.
New key certificate SHA256: `15da8588e95aac6aee79a778efdcca595550c7dbab28f07c25806cd2530b05f07`.
These keys differ. Android will reject an in-place upgrade from the original APK if signed with the new key. Preserve learning data by signing with the original private key. Do not uninstall old app before considering backup; original APK disables Android backup. New key supports future direct-distribution upgrades once installed. Play App Signing and direct GitHub releases may have different keys; if publishing to Play, distribute updates to Play installs via Play, not GitHub APKs. AAB output alone is not certification of Play policy compliance.

## Updates

Persistent Android JobScheduler daily periodic task with network constraint; Android may defer execution. Foreground launch checks are throttled by last successful check. Manual check in Settings bypasses throttle. Stable release tags only; prereleases are excluded. Opens official release page in browser for user-initiated installation. No automatic APK installation. Learning remains offline. Optional update notifications require Android 13+ notification permission (requested on manual check). GitHub API unavailable or repository absent produces an unavailable status. No user learning data is sent by updater.

## Historical verification status (v2.0.0)

Local browser tests and pure Java version comparator passed. Android SDK and GitHub repository creation/publish access were unavailable in the authoring environment; native APK/AAB compilation, actual Android background scheduling, TTS, actual network update requests, signed upgrade and physical-device checks are pending. Test UI uses injected storage and mock native update bridge, not actual Android WebView. Original translations/clinical content preserved; not independently linguistically or clinically audited in entirety. No license added because ownership and distribution rights for every asset were not independently verified.

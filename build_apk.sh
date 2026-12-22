#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="/home/antigravity/toeic-pun-quest"
BUILD_TOOLS="/opt/android-sdk/build-tools/35.0.0"
PLATFORM_JAR="/opt/android-sdk/platforms/android-34/android.jar"

BUILD_DIR="$PROJECT_DIR/build"
RES_DIR="$PROJECT_DIR/app/src/main/res"
ASSETS_DIR="$PROJECT_DIR/app/src/main/assets"
MANIFEST="$PROJECT_DIR/app/src/main/AndroidManifest.xml"
JAVA_SRC="$PROJECT_DIR/app/src/main/java"
KEYSTORE="$PROJECT_DIR/toeic_pun_release.jks"
OUT_APK="$PROJECT_DIR/ToeicPunQuest-v1.0.1.apk"

rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR/compiled_res" "$BUILD_DIR/gen" "$BUILD_DIR/classes" "$BUILD_DIR/dex"

echo "[1/6] Compiling Android resources with aapt2..."
"$BUILD_TOOLS/aapt2" compile --dir "$RES_DIR" -o "$BUILD_DIR/compiled_res/resources.zip"

echo "[2/6] Linking resources, manifest, and assets..."
"$BUILD_TOOLS/aapt2" link \
  -I "$PLATFORM_JAR" \
  --manifest "$MANIFEST" \
  --auto-add-overlay \
  -A "$ASSETS_DIR" \
  --java "$BUILD_DIR/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 34 \
  --version-code 2 \
  --version-name "1.0.1" \
  -o "$BUILD_DIR/app-unaligned.apk" \
  "$BUILD_DIR/compiled_res/resources.zip"

echo "[3/6] Compiling Java 8 bytecode..."
javac --release 8 \
  -classpath "$PLATFORM_JAR" \
  -d "$BUILD_DIR/classes" \
  $(find "$JAVA_SRC" "$BUILD_DIR/gen" -name "*.java")

echo "[4/6] Translating bytecode to DEX with d8..."
"$BUILD_TOOLS/d8" \
  --release \
  --min-api 24 \
  --lib "$PLATFORM_JAR" \
  --output "$BUILD_DIR/dex" \
  $(find "$BUILD_DIR/classes" -name "*.class")

echo "[5/6] Packaging uncompressed classes.dex and aligning APK..."
python3 - << PY
import zipfile
with zipfile.ZipFile("$BUILD_DIR/app-unaligned.apk", "a") as zf:
    zf.write("$BUILD_DIR/dex/classes.dex", "classes.dex", compress_type=zipfile.ZIP_STORED)
PY

"$BUILD_TOOLS/zipalign" -f -p 4 "$BUILD_DIR/app-unaligned.apk" "$BUILD_DIR/app-aligned.apk"

if [ ! -f "$KEYSTORE" ]; then
  echo "Generating signing keystore..."
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -storepass toeicpun2026 \
    -keypass toeicpun2026 \
    -alias toeicpun \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -dname "CN=TOEIC Pun Quest, OU=FamilyEdu, O=ToeicPun, L=Taipei, S=Taiwan, C=TW"
fi

echo "[6/6] Signing APK with apksigner (v1+v2+v3)..."
"$BUILD_TOOLS/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-pass pass:toeicpun2026 \
  --key-pass pass:toeicpun2026 \
  --ks-key-alias toeicpun \
  --v1-signing-enabled true \
  --v2-signing-enabled true \
  --v3-signing-enabled true \
  --out "$OUT_APK" \
  "$BUILD_DIR/app-aligned.apk"

echo "Verifying alignment..."
"$BUILD_TOOLS/zipalign" -c -v 4 "$OUT_APK"

echo "Verifying APK signature..."
"$BUILD_TOOLS/apksigner" verify --verbose "$OUT_APK"

echo "Inspecting APK badging..."
"$BUILD_TOOLS/aapt2" dump badging "$OUT_APK" | head -n 20

ls -lh "$OUT_APK"

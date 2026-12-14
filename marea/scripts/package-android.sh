#!/usr/bin/env bash
# Reproducible local SDK path when remote Gradle dependencies are unavailable.
# Builds only the offline preview. No signing material from the store is used.
set -euo pipefail
cd "$(dirname "$0")/.."
sdk=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}
tools=$(find "$sdk/build-tools" -maxdepth 1 -type d -name '[0-9]*' | sort -V | tail -1)
jar="$sdk/platforms/android-36/android.jar"
test -f "$jar"
export PATH="$tools:$PATH"
app=native/android/app
src="$app/src/main"
out="$app/build/outputs/apk/debug"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp"/{classes,dex,assets/preview,res/drawable} "$out"
cp -r assets mobile NOTICES.txt "$tmp/assets/"
rm -f "$tmp/assets/mobile/offline.js"
cp preview/{sofra29,karsilama28,gt27,lobi27,resif27}.jpg "$tmp/assets/preview/"
cp assets/icon-192.png "$tmp/res/drawable/icon.png"
python3 - "$tmp" <<'PY'
import re,sys
from pathlib import Path
app=Path('native/android/app')
config=(app/'build.gradle').read_text()
get=lambda name:re.search(r"\b"+name+r"\s+'?([\w.\-]+)",config)[1]
m=(app/'src/main/AndroidManifest.xml').read_text().replace('<manifest ',f"""<manifest package="{get('applicationId')}.preview" android:versionName="{get('versionName')}" android:versionCode="{get('versionCode')}" """)
m=m.replace('<uses-feature',f"""<uses-sdk android:minSdkVersion="{get('minSdk')}" android:targetSdkVersion="{get('targetSdk')}"/><uses-feature""")
Path(sys.argv[1],'AndroidManifest.xml').write_text(m)
PY
aapt2 compile --dir "$tmp/res" -o "$tmp/res.zip"
aapt2 link -I "$jar" --manifest "$tmp/AndroidManifest.xml" -o "$tmp/app.apk" -A "$tmp/assets" "$tmp/res.zip"
javac -source 8 -target 8 -bootclasspath "$jar" -d "$tmp/classes" "$src"/java/com/murattirnava/marea/*.java
d8 --min-api 28 --lib "$jar" --output "$tmp/dex" "$tmp"/classes/com/murattirnava/marea/*.class
zip -qj "$tmp/app.apk" "$tmp/dex/classes.dex"
zipalign -f 4 "$tmp/app.apk" "$tmp/aligned.apk"
export PREVIEW_KEY_PASS=$(openssl rand -hex 16)
keytool -genkeypair -alias preview -keystore "$tmp/debug.p12" -keyalg RSA -keysize 2048 -validity 365 -storepass:env PREVIEW_KEY_PASS -dname 'CN=Marea Preview'
apksigner sign --ks "$tmp/debug.p12" --ks-pass env:PREVIEW_KEY_PASS --out "$out/app-debug.apk" "$tmp/aligned.apk"
apksigner verify --verbose "$out/app-debug.apk"

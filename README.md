# Deep Link & Share Sheet App

Ứng dụng minh họa Deep Link và Share Sheet sử dụng React + Vite + Capacitor cho Android/iOS/Web.

## 📋 Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng](#tính-năng)
- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cài đặt](#cài-đặt)
- [Cấu hình](#cấu-hình)
- [Chạy ứng dụng](#chạy-ứng-dụng)
- [Test Deep Link](#test-deep-link)
- [Build Production](#build-production)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Chấm điểm](#chấm-điểm)

## 🎯 Giới thiệu

Dự án này được phát triển nhằm đáp ứng yêu cầu bài tập về Deep Link và Share Sheet. Ứng dụng cho phép:

- Mở app thông qua deep link (ví dụ: `myapp://note?id=123`)
- Chia sẻ nội dung ra ngoài thông qua Share Sheet
- Quản lý lịch sử deep link
- Routing động đến nhiều màn hình khác nhau

## ✨ Tính năng

### Yêu cầu tối thiểu (4 điểm)

- ✅ Xử lý deep link `myapp://note?id=123` và hiển thị nội dung tương ứng
- ✅ Nút chia sẻ link ra ngoài thông qua Share Sheet native

### Tính năng mở rộng (2 điểm)

- ✅ Mapping deep-link đến các màn hình router khác nhau:
  - `myapp://note?id=xxx` → Màn hình chi tiết ghi chú
  - `myapp://list` → Danh sách ghi chú
  - `myapp://history` → Lịch sử deep link
- ✅ Lưu và hiển thị lịch sử 10 deep link gần nhất với timestamp
- ✅ Xóa lịch sử deep link
- ✅ Test mode với các nút test deep link tích hợp sẵn

### UI/UX (2 điểm)

- ✅ Giao diện Material Design hiện đại với Tailwind CSS
- ✅ Bottom Navigation cho điều hướng dễ dàng
- ✅ Responsive trên mọi kích thước màn hình
- ✅ Xử lý lỗi khi không tìm thấy nội dung
- ✅ Không crash, hoạt động ổn định

## 📦 Yêu cầu hệ thống

### Phần mềm cần cài đặt:

- **Node.js** >= 16.0.0
- **npm** hoặc **yarn**
- **Android Studio** (cho Android)
- **Xcode** (cho iOS - chỉ trên macOS)

### Kiểm tra phiên bản:

```bash
node --version
npm --version
```

## 🚀 Cài đặt

### 1. Clone hoặc tạo project mới

```bash
# Tạo project React với Vite
npm create vite@latest deeplink-app -- --template react
cd deeplink-app
```

### 2. Cài đặt dependencies

```bash
# Cài đặt dependencies cơ bản
npm install

# Cài đặt React Router
npm install react-router-dom

# Cài đặt Capacitor
npm install @capacitor/core @capacitor/cli

# Cài đặt các plugin Capacitor
npm install @capacitor/app @capacitor/share @capacitor/android @capacitor/ios
```

### 3. Khởi tạo Capacitor

```bash
# Khởi tạo Capacitor (chỉ chạy 1 lần)
npx cap init
# App name: DeepLinkApp
# Package ID: com.myapp.deeplink

# Thêm platform Android
npx cap add android

# Thêm platform iOS (chỉ trên macOS)
npx cap add ios
```

## ⚙️ Cấu hình

### 1. Cấu hình `capacitor.config.json`

Tạo/sửa file `capacitor.config.json` ở thư mục gốc:

```json
{
  "appId": "com.myapp.deeplink",
  "appName": "DeepLinkApp",
  "webDir": "dist",
  "server": {
    "androidScheme": "https"
  },
  "plugins": {
    "App": {
      "deepLinkScheme": "myapp"
    }
  }
}
```

### 2. Cấu hình Android Deep Link

Mở file `android/app/src/main/AndroidManifest.xml` và thêm intent-filter vào trong tag `<activity>`:

```xml
<activity
    android:name=".MainActivity"
    ...>

    <!-- Intent filter hiện tại -->
    <intent-filter>
        <action android:name="android.intent.action.MAIN" />
        <category android:name="android.intent.category.LAUNCHER" />
    </intent-filter>

    <!-- Thêm intent filter cho deep link -->
    <intent-filter>
        <action android:name="android.intent.action.VIEW" />
        <category android:name="android.intent.category.DEFAULT" />
        <category android:name="android.intent.category.BROWSABLE" />
        <data android:scheme="myapp" />
    </intent-filter>

</activity>
```

### 3. Cấu hình iOS Deep Link (nếu build iOS)

Mở file `ios/App/App/Info.plist` và thêm:

```xml
<key>CFBundleURLTypes</key>
<array>
    <dict>
        <key>CFBundleURLSchemes</key>
        <array>
            <string>myapp</string>
        </array>
    </dict>
</array>
```

### 4. Copy code React

Copy code từ artifact đã tạo vào file `src/App.jsx`

### 5. Cập nhật package.json

Thêm scripts vào `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "sync": "npx cap sync",
    "android": "npx cap open android",
    "ios": "npx cap open ios"
  }
}
```

## 🏃 Chạy ứng dụng

### Chạy trên Web (Development)

```bash
npm run dev
```

Mở trình duyệt tại: `http://localhost:5173`

### Chạy trên Android

```bash
# Build web app
npm run build

# Sync với Capacitor
npm run sync

# Mở Android Studio
npm run android

# Trong Android Studio: Click "Run" ▶️ để chạy trên emulator hoặc thiết bị thật
```

### Chạy trên iOS (macOS only)

```bash
# Build web app
npm run build

# Sync với Capacitor
npm run sync

# Mở Xcode
npm run ios

# Trong Xcode: Click "Run" ▶️ để chạy trên simulator hoặc thiết bị thật
```

## 🧪 Test Deep Link

### Test trong app

Ứng dụng có sẵn phần "Test Deep Links" ở trang chủ với các nút test:

- `myapp://note?id=123`
- `myapp://note?id=456`
- `myapp://note?id=789`
- `myapp://list`

### Test trên Android (qua ADB)

```bash
# Đảm bảo thiết bị đã kết nối
adb devices

# Test deep link
adb shell am start -W -a android.intent.action.VIEW -d "myapp://note?id=123" com.myapp.deeplink

# Test các deep link khác
adb shell am start -W -a android.intent.action.VIEW -d "myapp://list" com.myapp.deeplink
adb shell am start -W -a android.intent.action.VIEW -d "myapp://history" com.myapp.deeplink
```

### Test trên iOS Simulator

```bash
# List tất cả simulators
xcrun simctl list devices

# Test deep link trên simulator đang chạy
xcrun simctl openurl booted "myapp://note?id=123"

# Test các deep link khác
xcrun simctl openurl booted "myapp://list"
xcrun simctl openurl booted "myapp://history"
```

### Test Share Sheet

1. Mở app trên thiết bị thật (không phải emulator/simulator)
2. Vào danh sách ghi chú
3. Click nút "🔗 Chia sẻ" trên bất kỳ ghi chú nào
4. Chọn ứng dụng để chia sẻ (WhatsApp, Messenger, Email, v.v.)

**Lưu ý:** Share Sheet không hoạt động đầy đủ trên emulator/simulator.

## 📦 Build Production

### Build APK cho Android

```bash
# Build web app
npm run build

# Sync
npm run sync

# Mở Android Studio
npm run android

# Trong Android Studio:
# Build > Build Bundle(s) / APK(s) > Build APK(s)
```

APK sẽ được tạo tại: `android/app/build/outputs/apk/debug/app-debug.apk`

### Build cho iOS

```bash
# Build web app
npm run build

# Sync
npm run sync

# Mở Xcode
npm run ios

# Trong Xcode:
# Product > Archive
```

## 📁 Cấu trúc dự án

```
deeplink-app/
├── src/
│   ├── App.jsx              # Component chính với logic deep link
│   ├── main.jsx             # Entry point
│   └── index.css            # Styles
├── android/                 # Android native project
│   └── app/
│       └── src/
│           └── main/
│               └── AndroidManifest.xml  # Cấu hình deep link
├── ios/                     # iOS native project
│   └── App/
│       └── App/
│           └── Info.plist   # Cấu hình deep link
├── capacitor.config.json    # Cấu hình Capacitor
├── package.json
└── README.md
```

## 🐛 Troubleshooting

### Lỗi thường gặp:

1. **Deep link không hoạt động trên Android**

   - Kiểm tra AndroidManifest.xml đã thêm intent-filter chưa
   - Build lại app sau khi sửa: `npm run build && npm run sync`
   - Reinstall app trên thiết bị

2. **Share Sheet không xuất hiện**

   - Đảm bảo test trên thiết bị thật, không phải emulator
   - Kiểm tra plugin @capacitor/share đã cài đúng chưa

3. **App không build được**

   - Xóa node_modules và cài lại: `rm -rf node_modules && npm install`
   - Clear cache: `npm run build && npx cap sync`

4. **Lỗi "Cannot find module"**
   - Đảm bảo đã cài đủ dependencies
   - Chạy lại: `npm install`

## 📚 Tài liệu tham khảo

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Capacitor App Plugin](https://capacitorjs.com/docs/apis/app)
- [Capacitor Share Plugin](https://capacitorjs.com/docs/apis/share)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

## 👨‍💻 Tác giả

- **Sinh viên:** Trương Công Lý
- **MSSV:** 22IT169
- **Lớp:** Phát triển ứng dụng di động đa nền tảng (2)

## 📝 Ghi chú

- Dự án sử dụng mock data cho demo
- Deep link scheme: `myapp://`
- Support cả Android và iOS
- Web version có đầy đủ UI nhưng deep link native chỉ hoạt động trên mobile

## 📄 License

MIT License - Dự án học tập

---

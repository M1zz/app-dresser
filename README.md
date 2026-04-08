# 👗 App Dresser — iOS App Designer

> 옷 갈아입히기처럼 iOS 앱을 디자인하고, 실제 SwiftUI 코드 & Xcode 프로젝트로 내보내세요.

🔗 **Live Demo:** [https://m1zz.github.io/app-dresser/](https://m1zz.github.io/app-dresser/)

## ✨ Features

- **20가지 레이아웃 템플릿** — 앱스토어, 소셜피드, 뮤직, 날씨, 피트니스, 메신저, 쇼핑, 뉴스, 설정, 대시보드, 캘린더, 포토갤러리, 지도, 금융, 팟캐스트, 레시피, 여행, 할일, 비디오, 프로필
- **탭별 레이아웃 지정** — 각 탭마다 다른 레이아웃을 조합
- **8가지 테마 컬러** — Indigo, Ocean, Emerald, Rose, Amber, Violet, Cyan, Fuchsia
- **실시간 프리뷰** — iPhone 프레임 안에서 즉시 확인
- **SwiftUI 코드 생성** — 실제 빌드 가능한 SwiftUI 뷰 코드
- **Xcode 프로젝트 Export** — .xcodeproj 포함 zip 다운로드, 바로 빌드 가능
- **신택스 하이라이팅** — 토큰 기반 Swift 하이라이터

## 🚀 Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/app-dresser.git
git push -u origin main
```

Settings → Pages → Source: `main` / `/ (root)` → Save

## 📁 Project Structure

```
app-dresser/
├── index.html          # Main HTML shell
├── js/
│   ├── data.js         # Theme, template, tab config data
│   ├── highlight.js    # Token-based Swift syntax highlighter
│   ├── thumbnails.js   # SVG thumbnail generators
│   ├── phone.js        # iPhone screen template renderers
│   ├── codegen.js      # Full SwiftUI code generation
│   ├── export.js       # Xcode project & file export (JSZip)
│   └── app.js          # Main app logic & panel management
└── README.md
```

## 📜 License

MIT

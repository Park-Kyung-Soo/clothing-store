# 배포 가이드

## 🚀 Vercel 배포 (가장 추천)

### 방법 1: GitHub 연동 (가장 쉬움)

1. **GitHub에 프로젝트 업로드**
   ```bash
   # Git 초기화 (아직 안 했다면)
   git init
   git add .
   git commit -m "Initial commit"
   
   # GitHub에 새 저장소 생성 후
   git remote add origin https://github.com/사용자명/저장소명.git
   git branch -M main
   git push -u origin main
   ```

2. **Vercel 배포**
   - [vercel.com](https://vercel.com) 접속
   - "Sign Up" → GitHub 계정으로 로그인
   - "Add New Project" 클릭
   - GitHub 저장소 선택
   - 프로젝트 설정:
     - Framework Preset: Next.js (자동 감지됨)
     - Root Directory: `clothing-store` (또는 프로젝트 루트)
     - Build Command: `npm run build` (자동)
     - Output Directory: `.next` (자동)
   - "Deploy" 클릭
   - 완료! 자동으로 배포 URL 제공 (예: `https://your-project.vercel.app`)

3. **자동 배포 설정**
   - GitHub에 push하면 자동으로 재배포됨
   - 각 브랜치마다 프리뷰 URL 생성

### 방법 2: Vercel CLI 사용

```bash
# Vercel CLI 설치
npm i -g vercel

# 프로젝트 디렉토리로 이동
cd clothing-store

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

---

## 🌐 Netlify 배포

### GitHub 연동

1. [netlify.com](https://netlify.com) 접속 및 로그인
2. "Add new site" → "Import an existing project"
3. GitHub 저장소 선택
4. 빌드 설정:
   - Build command: `cd clothing-store && npm run build`
   - Publish directory: `clothing-store/.next`
   - 또는 `clothing-store/out` (정적 내보내기 사용 시)
5. "Deploy site" 클릭

### Netlify 설정 파일 생성 (선택사항)

`netlify.toml` 파일 생성:
```toml
[build]
  command = "cd clothing-store && npm run build"
  publish = "clothing-store/.next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## ☁️ Cloudflare Pages 배포

1. [dash.cloudflare.com](https://dash.cloudflare.com) 접속
2. "Workers & Pages" → "Create application" → "Pages"
3. GitHub 저장소 연결
4. 빌드 설정:
   - Framework preset: Next.js
   - Build command: `cd clothing-store && npm run build`
   - Build output directory: `clothing-store/.next`
5. "Save and Deploy" 클릭

---

## 🚂 Railway 배포

1. [railway.app](https://railway.app) 접속 및 로그인
2. "New Project" → "Deploy from GitHub repo"
3. 저장소 선택
4. 자동으로 Next.js 감지 및 배포
5. 환경 변수 설정 (필요 시)

---

## 📦 Render 배포

1. [render.com](https://render.com) 접속 및 로그인
2. "New" → "Web Service"
3. GitHub 저장소 연결
4. 설정:
   - Build Command: `cd clothing-store && npm install && npm run build`
   - Start Command: `cd clothing-store && npm start`
5. "Create Web Service" 클릭

---

## ⚙️ 배포 전 체크리스트

- [ ] `package.json`에 빌드 스크립트 확인 (`npm run build`)
- [ ] 환경 변수 확인 (필요 시 `.env` 파일)
- [ ] 이미지 최적화 확인
- [ ] 프로덕션 빌드 테스트: `npm run build && npm start`

---

## 🔧 Next.js 정적 내보내기 (GitHub Pages용)

GitHub Pages를 사용하려면 정적 사이트로 빌드해야 합니다:

1. `next.config.ts` 수정:
```typescript
const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // 정적 내보내기 시 필요
  },
  // ... 기존 설정
}
```

2. 빌드:
```bash
npm run build
```

3. `out` 폴더를 GitHub Pages에 배포

---

## 💡 추천 순서

1. **Vercel** - Next.js 최적화, 가장 쉬움
2. **Netlify** - 좋은 무료 플랜, 쉬운 설정
3. **Cloudflare Pages** - 빠른 CDN
4. **Railway/Render** - 백엔드가 필요한 경우

---

## 📝 참고사항

- 모든 플랫폼에서 무료 플랜 제공
- HTTPS 자동 설정
- 커스텀 도메인 연결 가능 (대부분 무료)
- 환경 변수 설정 가능
- 자동 배포 (Git push 시)


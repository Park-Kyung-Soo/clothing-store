# 🚀 Vercel 배포 완벽 가이드 (초보자용)

이 가이드는 처음 배포하는 분들을 위해 매우 자세하게 작성되었습니다. 차근차근 따라하시면 됩니다!

---

## 📋 준비물

1. GitHub 계정 (없으면 [github.com](https://github.com)에서 무료로 가입)
2. Vercel 계정 (GitHub로 가입하면 됩니다)
3. 이 프로젝트 코드

---

## 1단계: GitHub에 코드 업로드하기

Vercel은 GitHub에 있는 코드를 가져와서 배포합니다. 먼저 GitHub에 코드를 올려야 합니다.

### 1-1. GitHub에 새 저장소 만들기

1. [github.com](https://github.com)에 로그인
2. 오른쪽 위의 **"+"** 버튼 클릭 → **"New repository"** 선택
3. 저장소 설정:
   - **Repository name**: `maison-clothing-store` (원하는 이름으로 변경 가능)
   - **Description**: "MAISON 프리미엄 패션 브랜드 웹사이트" (선택사항)
   - **Public** 선택 (무료로 사용하려면 Public이어야 함)
   - **"Add a README file"** 체크 해제 (이미 코드가 있으므로)
   - **"Add .gitignore"** 체크 해제
   - **"Choose a license"** 선택 안 해도 됨
4. **"Create repository"** 버튼 클릭

### 1-2. 로컬에서 Git 설정하기

터미널(명령 프롬프트 또는 PowerShell)을 열고 아래 명령어를 순서대로 실행하세요.

**중요**: `clothing-store` 폴더 안에서 실행해야 합니다!

```bash
# 1. clothing-store 폴더로 이동 (아직 안 했다면)
cd clothing-store

# 2. 모든 변경사항 추가
git add .

# 3. 커밋 (저장소에 저장)
git commit -m "프로젝트 초기 설정 및 채용정보 페이지 추가"

# 4. GitHub 저장소 연결
# ⚠️ 아래 URL에서 '사용자명'과 '저장소명'을 본인이 만든 것으로 변경하세요!
git remote add origin https://github.com/사용자명/저장소명.git

# 예시: git remote add origin https://github.com/honggildong/maison-clothing-store.git

# 5. GitHub에 업로드
git branch -M main
git push -u origin main
```

**5번 명령어 실행 시 GitHub 로그인을 요구할 수 있습니다:**
- 사용자명: GitHub 사용자명 입력
- 비밀번호: GitHub Personal Access Token 입력 필요 (비밀번호가 아님!)
- Personal Access Token 만드는 방법은 아래 참고

### 1-3. GitHub Personal Access Token 만들기 (필요한 경우)

GitHub에 push할 때 비밀번호 대신 토큰이 필요합니다.

1. GitHub → 오른쪽 위 프로필 클릭 → **Settings**
2. 왼쪽 메뉴 맨 아래 **"Developer settings"** 클릭
3. **"Personal access tokens"** → **"Tokens (classic)"** 클릭
4. **"Generate new token"** → **"Generate new token (classic)"** 클릭
5. 설정:
   - **Note**: "Vercel 배포용" (아무거나 입력)
   - **Expiration**: 원하는 기간 선택
   - **Select scopes**: `repo` 체크 (모든 권한)
6. **"Generate token"** 클릭
7. **토큰을 복사해두세요!** (한 번만 보여줍니다)
8. 터미널에서 비밀번호 입력할 때 이 토큰을 붙여넣기

---

## 2단계: Vercel 계정 만들기

1. [vercel.com](https://vercel.com) 접속
2. **"Sign Up"** 클릭
3. **"Continue with GitHub"** 클릭 (GitHub 계정으로 로그인)
4. GitHub 권한 승인
5. 완료!

---

## 3단계: Vercel에 프로젝트 배포하기

### 3-1. 새 프로젝트 추가

1. Vercel 대시보드에서 **"Add New..."** 버튼 클릭
2. **"Project"** 선택
3. **"Import Git Repository"** 화면에서:
   - 방금 만든 GitHub 저장소를 찾아서 클릭
   - 또는 검색창에 저장소 이름 입력

### 3-2. 프로젝트 설정

Vercel이 자동으로 Next.js를 감지합니다. 설정을 확인하세요:

**프로젝트 이름**: 자동으로 설정됨 (원하면 변경 가능)

**Framework Preset**: 
- ✅ **Next.js** (자동 감지됨)

**Root Directory**: 
- ⚠️ **중요**: `clothing-store`로 설정해야 합니다!
- `.` (점 하나) 또는 `./` 입력
- 또는 "Edit" 클릭해서 `clothing-store` 입력

**Build and Output Settings**:
- Build Command: `npm run build` (자동)
- Output Directory: `.next` (자동)
- Install Command: `npm install` (자동)

**Environment Variables**:
- 지금은 필요 없음 (나중에 필요하면 추가 가능)

### 3-3. 배포 시작

1. 모든 설정 확인 후 **"Deploy"** 버튼 클릭
2. 배포가 시작됩니다 (1-3분 정도 소요)
3. 진행 상황을 실시간으로 볼 수 있습니다

### 3-4. 배포 완료!

배포가 완료되면:
- ✅ **"Congratulations!"** 메시지 표시
- 🌐 **배포 URL 제공** (예: `https://maison-clothing-store.vercel.app`)
- 이 URL을 클릭하면 사이트가 열립니다!

---

## 4단계: 배포 확인하기

1. 제공된 URL 클릭해서 사이트가 정상적으로 열리는지 확인
2. 모든 페이지가 잘 작동하는지 테스트:
   - 메인 페이지
   - 채용정보 페이지 (`/careers`)
   - 네비게이션 메뉴

---

## 5단계: 자동 배포 설정 (선택사항)

이미 설정되어 있습니다! 이제부터:
- GitHub에 코드를 push하면
- Vercel이 자동으로 감지해서
- 자동으로 재배포합니다

**테스트해보기:**
1. 코드를 조금 수정
2. GitHub에 push:
   ```bash
   git add .
   git commit -m "업데이트"
   git push
   ```
3. Vercel 대시보드에서 자동 배포되는 것을 확인

---

## 🎉 완료!

축하합니다! 이제 웹사이트가 인터넷에 공개되었습니다!

---

## ❓ 자주 묻는 질문 (FAQ)

### Q1: 배포가 실패했어요
- **원인**: 보통 빌드 오류
- **해결**: Vercel 대시보드의 "Logs" 탭에서 오류 확인
- 로컬에서 `npm run build` 실행해서 오류 확인

### Q2: 이미지가 안 보여요
- **원인**: Unsplash 이미지 로딩 문제
- **해결**: `next.config.ts`에 이미지 도메인 설정 확인 (이미 되어 있음)

### Q3: 커스텀 도메인을 사용하고 싶어요
- Vercel 대시보드 → 프로젝트 → Settings → Domains
- 도메인 추가하면 됩니다 (무료!)

### Q4: 환경 변수를 추가하고 싶어요
- Vercel 대시보드 → 프로젝트 → Settings → Environment Variables
- 변수 추가 후 재배포

---

## 📞 도움이 필요하신가요?

- Vercel 문서: [vercel.com/docs](https://vercel.com/docs)
- Next.js 문서: [nextjs.org/docs](https://nextjs.org/docs)

---

**행운을 빕니다! 🚀**


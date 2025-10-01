# 밀키트 비즈니스 인사이트 대시보드 - 다운로드 가이드

## 📦 다운로드 파일
압축된 프로젝트 파일: `mealkit_dashboard_complete.tar.gz` (약 145KB)

## 📁 포함된 파일들

### 🔧 설정 파일들
- `package.json` - 프로젝트 의존성 및 스크립트
- `vite.config.ts` - Vite 빌드 설정
- `tailwind.config.ts` - Tailwind CSS 설정
- `tsconfig.json` - TypeScript 설정
- `components.json` - shadcn/ui 컴포넌트 설정

### 🎨 스타일 파일들
- `src/index.css` - 글로벌 스타일 및 Tailwind CSS
- `src/App.css` - 앱 전용 스타일

### ⚛️ React 컴포넌트들

#### 메인 대시보드 컴포넌트
- `src/components/CompetitorPriceAnalysis.tsx` (446줄)
  - 15개 제품 가격 분석
  - 제품군별 할인율 차트
  - 감정 분석 파이 차트
  
- `src/components/ExportRequirements.tsx` (410줄)
  - 사실적인 세계지도 SVG
  - 9개 국가별 수출 요구사항
  - 인터랙티브 국가 선택
  
- `src/components/LogisticsLeadtime.tsx` (575줄)
  - 물류 경로 시각화
  - 요금/리드타임 트렌드 차트
  - 실시간 경로 지도
  
- `src/components/MealkitTrends.tsx` (534줄)
  - 9개 국가 트렌드 분석
  - AI 예측 가격 알고리즘
  - 채널별 분포 차트
  
- `src/components/ReviewAnalysis.tsx` (425줄)
  - 워드클라우드 시각화
  - 감정 분석 통계
  - 제품군별 키워드 분석

#### UI 컴포넌트들 (shadcn/ui)
- `src/components/ui/` 폴더 내 50+ 개 컴포넌트
- 버튼, 카드, 차트, 테이블, 탭 등 모든 UI 요소

### 📄 페이지 컴포넌트들
- `src/pages/Index.tsx` - 메인 대시보드 페이지
- `src/pages/NotFound.tsx` - 404 에러 페이지

### 🔨 유틸리티 파일들
- `src/lib/utils.ts` - 공통 유틸리티 함수
- `src/hooks/` - React 커스텀 훅들
- `src/main.tsx` - 앱 진입점

### 📊 데이터 파일들
- `uploaded_files/` - 원본 데이터 파일들
- 경쟁가격, 물류, 트렌드, 리뷰 데이터

## 🚀 설치 및 실행 방법

### 1. 파일 압축 해제
```bash
tar -xzf mealkit_dashboard_complete.tar.gz
cd mealkit_dashboard
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 개발 서버 실행
```bash
npm run dev
```

### 4. 빌드 (배포용)
```bash
npm run build
```

## 📋 주요 의존성

### 프로덕션 의존성
- **React 18.3.1** - UI 라이브러리
- **TypeScript 5.5.3** - 타입 안전성
- **Vite 5.4.1** - 빌드 도구
- **Tailwind CSS 3.4.11** - 스타일링
- **Recharts 2.12.7** - 차트 라이브러리
- **Lucide React 0.462.0** - 아이콘
- **@radix-ui/** - UI 프리미티브들

### 개발 의존성
- **ESLint** - 코드 품질 검사
- **PostCSS** - CSS 후처리
- **Autoprefixer** - CSS 벤더 프리픽스

## 🎯 커스터마이징 포인트

### 데이터 수정
각 컴포넌트 파일 상단의 데이터 배열을 수정하여 새로운 데이터 추가 가능

### 스타일 수정
- `src/index.css` - 글로벌 스타일
- `tailwind.config.ts` - 테마 색상 및 설정

### 새 기능 추가
- `src/components/` 폴더에 새 컴포넌트 추가
- `src/pages/Index.tsx`에서 탭 추가

## 📞 지원
- 프로젝트 구조: `PROJECT_STRUCTURE.md` 참조
- 실행 중 오류 시 `npm install` 재실행
- Node.js 18+ 버전 권장

## 🔗 배포된 버전
라이브 데모: https://vkk2bhrapv.skywork.website
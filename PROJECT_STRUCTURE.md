# 밀키트 비즈니스 인사이트 대시보드 - 프로젝트 구조

## 📁 프로젝트 개요
React + TypeScript + Vite + Tailwind CSS로 구축된 밀키트 비즈니스 분석 대시보드

## 🚀 실행 방법

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

### 3. 빌드
```bash
npm run build
```

## 📂 주요 디렉토리 구조

```
mealkit_dashboard/
├── src/
│   ├── components/           # 메인 대시보드 컴포넌트들
│   │   ├── CompetitorPriceAnalysis.tsx    # 경쟁가격 분석
│   │   ├── ExportRequirements.tsx         # 수출 요구사항
│   │   ├── LogisticsLeadtime.tsx          # 물류 & 리드타임
│   │   ├── MealkitTrends.tsx              # 밀키트 트렌드
│   │   ├── ReviewAnalysis.tsx             # 리뷰 분석
│   │   └── ui/                            # shadcn/ui 컴포넌트들
│   ├── pages/
│   │   ├── Index.tsx                      # 메인 대시보드 페이지
│   │   └── NotFound.tsx                   # 404 페이지
│   ├── hooks/                             # React 훅들
│   ├── lib/                               # 유틸리티 함수들
│   └── main.tsx                           # 앱 진입점
├── uploaded_files/                        # 업로드된 데이터 파일들
├── public/                                # 정적 파일들
└── package.json                           # 프로젝트 설정
```

## 🎯 주요 기능

### 1. 경쟁가격 분석 (CompetitorPriceAnalysis.tsx)
- 15개 제품의 가격 분석
- 제품군별 할인율 시각화
- 제품 선택 시 상세 정보 표시
- 고객 반응 분석 (감정 분석)
- CSV 다운로드 기능

### 2. 수출 요구사항 (ExportRequirements.tsx)
- 사실적인 세계지도 인터페이스
- 9개 국가별 수출 요구사항
- 담당기관 및 참조 링크 제공
- 요구사항 분류별 필터링

### 3. 물류 & 리드타임 (LogisticsLeadtime.tsx)
- 국가간 물류 경로 시각화
- 요금 변동 추이 분석
- 리드타임 추이 분석
- 월별 통계 테이블

### 4. 밀키트 트렌드 (MealkitTrends.tsx)
- 9개 국가별 판매/검색 트렌드
- AI 기반 예측 가격 제시
- 채널별 분포 분석
- 국가별 비교 차트

### 5. 리뷰 분석 (ReviewAnalysis.tsx)
- 감정 분석 (긍정/중립/부정)
- 워드클라우드 시각화
- 제품군별 키워드 분석
- 키워드 상세 통계

## 🛠 기술 스택

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React

## 📊 데이터 구조

### 제품 데이터
```typescript
interface Product {
  id: string;
  name: string;
  category: string;
  regularPrice: number;
  discountRate: number;
  sellingPrice: number;
  reviewCount: number;
  avgSentiment: number;
  sentimentDistribution: {
    positive: number;
    neutral: number;
    negative: number;
  };
  monthlyTrend: number[];
}
```

### 물류 데이터
```typescript
interface LogisticsData {
  month: string;
  originCountry: string;
  destCountry: string;
  mode: "Air" | "Sea";
  serviceType: string;
  carrier: string;
  baseRate: number;
  totalRate: number;
  leadTimeDays: number;
}
```

### 트렌드 데이터
```typescript
interface TrendData {
  date: string;
  countryCode: string;
  country: string;
  channel: "Online" | "Offline";
  salesIndex: number;
  searchIndex: number;
  orderCount: number;
}
```

## 🎨 디자인 시스템

- **색상**: Tailwind CSS 기본 팔레트 + 커스텀 색상
- **타이포그래피**: 시스템 폰트 스택
- **컴포넌트**: shadcn/ui 기반 일관된 디자인
- **반응형**: 모바일 우선 반응형 디자인

## 📈 차트 및 시각화

- **막대 차트**: 제품군별 할인율, 국가별 비교
- **선 차트**: 월별 트렌드, 가격 변동
- **파이 차트**: 감정 분석, 채널별 분포
- **워드클라우드**: 키워드 빈도 시각화
- **지도**: SVG 기반 인터랙티브 세계지도

## 🔧 커스터마이징

### 새로운 제품 추가
`src/components/CompetitorPriceAnalysis.tsx`의 `productData` 배열에 제품 정보 추가

### 새로운 국가 추가
각 컴포넌트의 국가 데이터 배열에 국가 정보 추가

### 새로운 차트 타입 추가
Recharts 라이브러리를 사용하여 새로운 차트 컴포넌트 생성

## 📝 라이선스
MIT License

## 🤝 기여하기
1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 지원
프로젝트 관련 문의사항이 있으시면 이슈를 생성해주세요.
# 척척밥상 공동구매 페이지

척척밥상의 공동구매 상품을 표시하는 Next.js 기반 웹 애플리케이션입니다.

## 기술 스택

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 18**

## 주요 기능

1. **상품 목록 표시**: API에서 받은 상품 데이터를 표시
2. **인덱스 정렬**: 상품을 index 0~49 순서대로 오름차순 정렬
3. **품절 처리**: 품절된 상품(current >= limit)을 하단에 별도 섹션으로 표시
4. **이미지 공간 확보**: 이미지가 null이어도 시인성 좋은 레이아웃 유지
5. **로딩 상태**: 1~5초 지연 시간 동안 로딩 스피너 표시
6. **반응형 디자인**: PC와 모바일 환경 모두 지원

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 생성하고 API 엔드포인트 URL을 설정하세요:

```env
NEXT_PUBLIC_API_URL=https://your-api-endpoint.com/api/products
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 4. 프로덕션 빌드

```bash
npm run build
npm start
```

## 프로젝트 구조

```
chukchuk_Test/
├── app/
│   ├── components/          # 재사용 가능한 컴포넌트
│   │   ├── ProductCard.tsx  # 상품 카드 컴포넌트
│   │   └── LoadingSpinner.tsx # 로딩 스피너
│   ├── types/              # TypeScript 타입 정의
│   │   └── product.ts      # 상품 관련 타입
│   ├── utils/              # 유틸리티 함수
│   │   └── api.ts          # API 호출 및 데이터 처리
│   ├── layout.tsx          # 루트 레이아웃
│   ├── page.tsx            # 메인 페이지
│   └── globals.css         # 전역 스타일
├── public/                 # 정적 파일
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 요구사항 구현

### ✅ 1. 인덱스 정렬
- 상품을 index 0~49 순서대로 오름차순 정렬하여 표시

### ✅ 2. 이미지 공간 확보
- 이미지가 null이어도 aspect-square 비율로 공간 확보
- "이미지 준비중" 플레이스홀더 표시

### ✅ 3. 품절 상품 처리
- `current >= limit`인 상품을 품절로 판단
- 품절 상품은 하단에 별도 섹션으로 표시
- 품절 상품은 반투명 처리 및 "품절" 배지 표시
- 판매 중인 상품은 index 순서 유지

### ✅ 4. 로딩 상태 처리
- API 응답 지연(1~5초) 동안 로딩 스피너 표시
- 에러 발생 시 에러 메시지 및 재시도 버튼 제공

### ✅ 5. 반응형 디자인
- 모바일: 1열 그리드
- 태블릿: 2열 그리드
- 데스크톱: 3~4열 그리드
- Tailwind CSS의 반응형 유틸리티 활용

## 배포

### Vercel 배포 (권장)

1. [Vercel](https://vercel.com)에 프로젝트 연결
2. 환경 변수 `NEXT_PUBLIC_API_URL` 설정
3. 자동 배포 완료

### 기타 플랫폼

Next.js는 다양한 플랫폼에서 배포 가능합니다:
- Netlify
- AWS Amplify
- Cloudflare Pages
- 자체 서버 (Node.js 환경)

## 라이선스

이 프로젝트는 테스트 목적으로 제작되었습니다.


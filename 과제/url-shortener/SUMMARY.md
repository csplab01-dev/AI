# URL Shortener 과제 구현 요약

본 문서는 TDD(Test-Driven Development) 방식으로 구현된 URL 단축 서비스의 요구사항과 최종 구현 내용을 정리한 보고서입니다.

## 1. 초기 요구사항 (Prompt)
- **과제**: URL 단축 서비스의 핵심 기능 구현
- **핵심 기능**:
  - `createShortUrl`: 긴 URL을 짧은 키로 변환 (중복 방지)
  - `redirectToOriginal`: 단축 키를 통한 원본 URL 반환
  - `trackAccessCount`: 조회수(count) 추적
  - `handleExpiration`: 24시간 TTL(Time To Live) 만료 처리
  - `validateUrlFormat`: URL 유효성 검증 (http/https 포함)
- **기술 스택**: Next.js 최신 버전, Shadcn UI, Jest
- **테스트 원칙**: 각 기능당 3개 이상의 테스트 케이스, 한글 설명 포함

## 2. 구현 상세

### 2.1 비즈니스 로직 및 TDD (`src/lib/url-shortener.ts`)
- **데이터 구조**: `UrlMap` 인터페이스를 통한 엄격한 타입 정의
- **데이터 유지**: Next.js 개발 환경에서의 영속성을 위해 `globalThis` 객체에 데이터 바인딩
- **TDD 결과**: 총 15개의 유닛 테스트 케이스를 작성하고 모두 통과 (PASS)

### 2.2 사용자 인터페이스 (`src/app/page.tsx`)
- **디자인**: Shadcn UI를 기반으로 한 프리미엄 다크 모드 인터페이스 구현
- **통신**: `Server Actions`를 사용하여 클라이언트와 서버 간의 데이터 동기화
- **사용자 경험**: 실시간 클릭 수 확인, 클릭 시 새 탭 이동, 클립보드 복사 기능 포함

### 2.3 리다이렉션 라우트 (`src/app/[shortKey]/route.ts`)
- **다이내믹 라우팅**: `/[shortKey]` 경로로 접속 시 서버 사이드에서 원본 URL로 즉시 리다이렉트
- **예외 처리**: 존재하지 않거나 만료된 키 접근 시 404 에러 응답

## 3. 해결된 주요 이슈
- **데이터 휘발 문제**: 인메모리 변수가 개발 서버 HMR 시 초기화되던 문제를 Global 변수 바인딩으로 해결
- **리다이렉트 오류**: `try-catch` 문이 Next.js의 `redirect()` 에러를 가로채 `NEXT_REDIRECT` 메시지가 노출되던 현상 수정

## 4. 실행 방법
### 테스트 실행
```bash
npm test
```
### 개발 서버 실행
```bash
npm run dev
```

---
**구현 완료일**: 2026-05-02
**구현자**: Antigravity (AI Assistant)

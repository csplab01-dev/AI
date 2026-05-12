# URL 단축기 (URL Shortener) TDD 구현 결과

Next.js 최신 환경에서 핵심 비즈니스 로직에 대한 TDD 개발을 완료했습니다.

## 구현 상세

### 1. 테스트 케이스 (`src/lib/url-shortener.test.ts`)
총 5가지 핵심 기능에 대해 각각 3개 이상의 테스트 케이스(총 15개)를 작성했습니다.
- **단축 URL 생성**: 고유 키 생성 및 중복 URL 처리 검증.
- **원본 리다이렉트**: 키 조회, 에러 핸들링(미존재/만료) 검증.
- **조회수 추적**: 접근 시 카운트 증가 및 독립성 검증.
- **만료 처리**: 24시간 TTL(Time To Live) 정확성 검증.
- **형식 검증**: `http/https` 프로토콜 포함 유효성 검증.

### 2. 비즈니스 로직 (`src/lib/url-shortener.ts`)
테스트를 통과하기 위한 핵심 로직을 구현했습니다.
- `UrlMap` 인터페이스 준수.
- 메모리 기반 데이터 저장소 사용 (Mock DB).
- `jest.useFakeTimers()`를 활용한 시간 기반 만료 테스트 대응.

## 프로젝트 구조
- `src/lib/url-shortener.ts`: 핵심 비즈니스 로직 및 인터페이스
- `src/lib/url-shortener.test.ts`: Jest 기반 유닛 테스트
- `jest.config.js` & `jest.setup.js`: 테스트 환경 설정

## 실행 결과
모든 테스트 케이스가 정상적으로 통과되었습니다.
```bash
PASS src/lib/url-shortener.test.ts
  URL Shortener 핵심 기능 테스트
    createShortUrl (단축 URL 생성)
      √ 긴 URL을 짧은 키로 변환해야 한다
      √ 동일한 URL 입력 시 기존에 생성된 동일한 키를 반환해야 한다
      √ 서로 다른 URL은 서로 다른 키를 생성해야 한다
    ... (중략) ...
    validateUrlFormat (URL 형식 검증)
      √ http 또는 https를 포함한 유효한 형식의 URL은 true를 반환해야 한다
      √ 프로토콜이 없는 URL은 false를 반환해야 한다
      √ 잘못된 형식의 문자열은 false를 반환해야 한다

Test Suites: 1 passed, 1 total
Tests:       15 passed, 15 total
```

## 다음 단계 제안
- 실제 API Route를 생성하여 프론트엔드 UI(Shadcn UI)와 연결할 수 있습니다.
- 인메모리 저장소를 Prisma(PostgreSQL/SQLite)나 Redis로 교체하여 영속성을 확보할 수 있습니다.

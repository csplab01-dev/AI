# URL 단축기 (URL Shortener) TDD 구현 계획

Next.js 최신 버전과 Shadcn UI 환경에서 URL 단축기의 핵심 비즈니스 로직을 TDD(Test-Driven Development) 방식으로 개발하기 위한 구현 계획입니다.

## User Review Required

> [!IMPORTANT]
> - Next.js 애플리케이션 초기화 시 다음과 같은 설정을 사용할 예정입니다: TypeScript(Yes), ESLint(Yes), Tailwind CSS(Yes), `src/` directory(Yes), App Router(Yes), Turbopack(Yes/No - 기본값).
> - URL 저장소는 현재 프론트엔드/테스트 환경이므로 일차적으로 메모리 기반(Mock Database) 객체를 사용하여 구현할 계획입니다. 실제 데이터베이스 연동이 필요하다면 추후 변경 가능합니다.

## Open Questions

> [!NOTE]
> 1. 생성되는 단축 키(shortKey)의 길이나 사용할 문자열 조합(예: 영문 대소문자 + 숫자)에 대한 특별한 규칙이 있나요? (기본적으로 6자리 무작위 문자열을 생성할 예정입니다)
> 2. `handleExpiration` 처리 시, 만료된 URL 데이터를 삭제(Delete) 처리할까요, 아니면 상태만 유지하고 에러만 반환할까요? (우선 에러만 반환하도록 구현 예정입니다)

## Proposed Changes

### 1. 프로젝트 초기화 (명령어 실행)
- Next.js 최신 버전 초기화 (`npx create-next-app@latest .`)
- Shadcn UI 초기화 (`npx shadcn-ui@latest init`)
- Jest 및 테스트 환경 설정 (`npm install -D jest @types/jest ts-jest @testing-library/react @testing-library/jest-dom`)

---

### 2. 비즈니스 로직 (Core Domain)

#### [NEW] src/lib/url-shortener.test.ts
TDD 원칙에 따라 핵심 비즈니스 로직에 대한 테스트 코드를 작성합니다. 각 함수당 3개 이상의 테스트 케이스(정상 및 엣지 케이스)를 포함하며, 한글 명세로 작성됩니다.
- `createShortUrl`: 단축 URL 생성 및 기존 URL 입력 시 중복 키 반환 테스트
- `redirectToOriginal`: 단축 키 기반 원본 URL 반환 테스트
- `trackAccessCount`: 접근 시 조회수 증가 확인 테스트
- `handleExpiration`: 24시간 TTL 만료 검증 테스트
- `validateUrlFormat`: http/https 포함 유효한 URL 검증 테스트

#### [NEW] src/lib/url-shortener.ts
`url-shortener.test.ts`를 통과시키기 위한 실제 비즈니스 로직 모듈을 구현합니다.
요청하신 `UrlMap` 인터페이스 구조를 준수하여 구현됩니다.
```typescript
interface UrlMap {
  shortKey: string;
  originalUrl: string;
  accessCount: number; 
  expiresAt: Date; 
  createdAt: Date; 
}
```

## Verification Plan

### Automated Tests
다음 명령어를 통해 TDD 테스트 케이스가 모두 통과하는지 확인합니다.
```bash
npx jest src/lib/url-shortener.test.ts
```

### Manual Verification
- Next.js 개발 서버(`npm run dev`) 정상 구동 여부 확인.
- 프로젝트 구조가 정상적으로 생성되었는지 확인.

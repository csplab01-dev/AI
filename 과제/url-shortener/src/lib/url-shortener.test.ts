import { 
  createShortUrl, 
  redirectToOriginal, 
  trackAccessCount, 
  handleExpiration, 
  validateUrlFormat,
  clearDatabase,
  getUrlInfo
} from './url-shortener';

describe('URL Shortener 핵심 기능 테스트', () => {
  beforeEach(() => {
    clearDatabase();
    // 테스트용으로 시스템 시간 고정 (필요한 경우)
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('createShortUrl (단축 URL 생성)', () => {
    it('긴 URL을 짧은 키로 변환해야 한다', () => {
      const longUrl = 'https://www.google.com';
      const shortKey = createShortUrl(longUrl);
      expect(shortKey).toBeDefined();
      expect(typeof shortKey).toBe('string');
      expect(shortKey.length).toBeGreaterThan(0);
    });

    it('동일한 URL 입력 시 기존에 생성된 동일한 키를 반환해야 한다', () => {
      const longUrl = 'https://www.naver.com';
      const key1 = createShortUrl(longUrl);
      const key2 = createShortUrl(longUrl);
      expect(key1).toBe(key2);
    });

    it('서로 다른 URL은 서로 다른 키를 생성해야 한다', () => {
      const url1 = 'https://github.com';
      const url2 = 'https://apple.com';
      const key1 = createShortUrl(url1);
      const key2 = createShortUrl(url2);
      expect(key1).not.toBe(key2);
    });
  });

  describe('redirectToOriginal (원본 URL 리다이렉트)', () => {
    it('단축 키를 입력받아 원본 URL을 반환해야 한다', () => {
      const originalUrl = 'https://vibe.naver.com';
      const shortKey = createShortUrl(originalUrl);
      const result = redirectToOriginal(shortKey);
      expect(result).toBe(originalUrl);
    });

    it('존재하지 않는 키를 입력하면 에러를 던져야 한다', () => {
      expect(() => {
        redirectToOriginal('non-existent-key');
      }).toThrow('URL을 찾을 수 없습니다.');
    });

    it('만료된 키를 입력하면 에러를 던져야 한다', () => {
      const originalUrl = 'https://expired.com';
      const shortKey = createShortUrl(originalUrl);
      
      // 24시간 + 1초 경과
      jest.advanceTimersByTime(24 * 60 * 60 * 1000 + 1000);
      
      expect(() => {
        redirectToOriginal(shortKey);
      }).toThrow('만료됨');
    });
  });

  describe('trackAccessCount (조회수 추적)', () => {
    it('URL에 접근할 때마다 조회수가 1씩 증가해야 한다', () => {
      const originalUrl = 'https://count-test.com';
      const shortKey = createShortUrl(originalUrl);
      
      trackAccessCount(shortKey);
      expect(getUrlInfo(shortKey)?.accessCount).toBe(1);
      
      trackAccessCount(shortKey);
      expect(getUrlInfo(shortKey)?.accessCount).toBe(2);
      
      trackAccessCount(shortKey);
      expect(getUrlInfo(shortKey)?.accessCount).toBe(3);
    });

    it('조회수 초기값은 0이어야 한다', () => {
      const originalUrl = 'https://zero-test.com';
      const shortKey = createShortUrl(originalUrl);
      expect(getUrlInfo(shortKey)?.accessCount).toBe(0);
    });

    it('여러 URL의 조회수가 각각 독립적으로 관리되어야 한다', () => {
      const key1 = createShortUrl('https://url1.com');
      const key2 = createShortUrl('https://url2.com');
      
      trackAccessCount(key1);
      trackAccessCount(key1);
      trackAccessCount(key2);
      
      expect(getUrlInfo(key1)?.accessCount).toBe(2);
      expect(getUrlInfo(key2)?.accessCount).toBe(1);
    });
  });

  describe('handleExpiration (만료 처리)', () => {
    it('24시간이 지난 URL은 접근 시 "만료됨" 에러를 반환해야 한다', () => {
      const originalUrl = 'https://will-expire.com';
      const shortKey = createShortUrl(originalUrl);
      
      jest.advanceTimersByTime(24 * 60 * 60 * 1000 + 1000);
      
      expect(() => {
        handleExpiration(shortKey);
      }).toThrow('만료됨');
    });

    it('24시간이 지나지 않은 URL은 정상적으로 처리되어야 한다', () => {
      const originalUrl = 'https://not-expired.com';
      const shortKey = createShortUrl(originalUrl);
      
      jest.advanceTimersByTime(23 * 60 * 60 * 1000);
      
      expect(() => {
        handleExpiration(shortKey);
      }).not.toThrow();
    });

    it('만료 시간은 정확히 생성 시점으로부터 24시간이어야 한다', () => {
      const originalUrl = 'https://exact-expire.com';
      const shortKey = createShortUrl(originalUrl);
      
      jest.advanceTimersByTime(24 * 60 * 60 * 1000 - 1000);
      expect(() => handleExpiration(shortKey)).not.toThrow();
      
      jest.advanceTimersByTime(2000);
      expect(() => handleExpiration(shortKey)).toThrow('만료됨');
    });
  });

  describe('validateUrlFormat (URL 형식 검증)', () => {
    it('http 또는 https를 포함한 유효한 형식의 URL은 true를 반환해야 한다', () => {
      expect(validateUrlFormat('https://google.com')).toBe(true);
      expect(validateUrlFormat('http://localhost:3000')).toBe(true);
    });

    it('프로토콜이 없는 URL은 false를 반환해야 한다', () => {
      expect(validateUrlFormat('google.com')).toBe(false);
      expect(validateUrlFormat('www.google.com')).toBe(false);
    });

    it('잘못된 형식의 문자열은 false를 반환해야 한다', () => {
      expect(validateUrlFormat('not-a-url')).toBe(false);
      expect(validateUrlFormat('http://')).toBe(false);
    });
  });
});

export interface UrlMap {
  shortKey: string;
  originalUrl: string;
  accessCount: number;
  expiresAt: Date;
  createdAt: Date;
}

// Use global object to persist data across HMR in development
const globalForUrlDb = global as unknown as { database: Record<string, UrlMap> };

if (!globalForUrlDb.database) {
  globalForUrlDb.database = {};
}

const getDatabase = () => globalForUrlDb.database;

export function clearDatabase() {
  globalForUrlDb.database = {};
}

function generateRandomKey(length: number = 6): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function createShortUrl(originalUrl: string): string {
  const database = getDatabase();
  // Check if URL already exists
  const existingEntry = Object.values(database).find(entry => entry.originalUrl === originalUrl);
  if (existingEntry) {
    return existingEntry.shortKey;
  }

  const shortKey = generateRandomKey();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours TTL

  database[shortKey] = {
    shortKey,
    originalUrl,
    accessCount: 0,
    createdAt: now,
    expiresAt
  };

  return shortKey;
}

export function redirectToOriginal(shortKey: string): string {
  const database = getDatabase();
  const entry = database[shortKey];
  if (!entry) {
    throw new Error('URL을 찾을 수 없습니다.');
  }

  handleExpiration(shortKey);
  trackAccessCount(shortKey);

  return entry.originalUrl;
}

export function trackAccessCount(shortKey: string): void {
  const database = getDatabase();
  const entry = database[shortKey];
  if (entry) {
    entry.accessCount += 1;
  }
}

export function handleExpiration(shortKey: string): void {
  const database = getDatabase();
  const entry = database[shortKey];
  if (!entry) return;

  if (new Date() > entry.expiresAt) {
    throw new Error('만료됨');
  }
}

export function validateUrlFormat(url: string): boolean {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
  } catch (e) {
    return false;
  }
}

// Helper to check internal state for tests
export function getUrlInfo(shortKey: string): UrlMap | undefined {
  const database = getDatabase();
  return database[shortKey];
}

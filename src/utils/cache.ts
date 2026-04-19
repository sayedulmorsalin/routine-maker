import { Routine } from '@/types/routine';

// Simple in-memory cache
interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}

class Cache {
  private store = new Map<string, CacheEntry<any>>();

  set<T>(key: string, data: T, ttl: number = 5 * 60 * 1000) {
    this.store.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
    });
  }

  get<T>(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry) return null;

    // Check if cache has expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.store.delete(key);
      return null;
    }

    return entry.data as T;
  }

  clear() {
    this.store.clear();
  }

  invalidate(key: string) {
    this.store.delete(key);
  }
}

export const routineCache = new Cache();

// Memoized getUserRoutines with caching
let cachedUserRoutines: { [userId: string]: Routine[] } = {};
let cacheTimestamps: { [userId: string]: number } = {};
const CACHE_TTL = 2 * 60 * 1000; // 2 minutes

export const getCachedUserRoutines = (
  userId: string,
  getCacheMiss: () => Promise<Routine[]>
): Promise<Routine[]> => {
  const now = Date.now();
  
  // Return cached data if valid
  if (cachedUserRoutines[userId] && 
      cacheTimestamps[userId] && 
      (now - cacheTimestamps[userId]) < CACHE_TTL) {
    return Promise.resolve(cachedUserRoutines[userId]);
  }

  // Fetch fresh data
  return getCacheMiss().then(routines => {
    cachedUserRoutines[userId] = routines;
    cacheTimestamps[userId] = now;
    return routines;
  });
};

// Invalidate cache when data changes
export const invalidateUserRoutineCache = (userId: string) => {
  delete cachedUserRoutines[userId];
  delete cacheTimestamps[userId];
};

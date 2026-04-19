import { useEffect, useState, useRef, useCallback } from 'react';
import { Routine } from '@/types/routine';
import { getCachedUserRoutines, invalidateUserRoutineCache } from '@/utils/cache';

interface UseFetchRoutinesOptions {
  onError?: (error: string) => void;
}

export function useFetchRoutines(options?: UseFetchRoutinesOptions) {
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isMountedRef = useRef(true);

  const fetchRoutines = useCallback(async () => {
    try {
      setLoading(true);
      const demoUserId = localStorage.getItem('userId') || 'demo-user-' + Date.now();
      localStorage.setItem('userId', demoUserId);

      // Import service and fetch routines from localStorage
      const { getUserRoutines } = await import('@/services/routineService');
      
      const data = await getCachedUserRoutines(
        demoUserId,
        () => getUserRoutines(demoUserId)
      );

      if (isMountedRef.current) {
        setRoutines(data);
        setError(null);
      }
    } catch (err) {
      console.error('Error loading routines:', err);
      if (isMountedRef.current) {
        const errorMsg = err instanceof Error ? err.message : 'Failed to load routines';
        setError(errorMsg);
        options?.onError?.(errorMsg);
      }
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, [options]);

  useEffect(() => {
    isMountedRef.current = true;
    fetchRoutines();

    return () => {
      isMountedRef.current = false;
    };
  }, [fetchRoutines]);

  const invalidateCache = useCallback(() => {
    const demoUserId = localStorage.getItem('userId') || '';
    invalidateUserRoutineCache(demoUserId);
  }, []);

  return { routines, loading, error, setRoutines, invalidateCache };
}

import { useState, useEffect } from 'react';
import { safeReadStorage, safeWriteStorage } from '../utils/storage';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const fallback = typeof initialValue === 'function' ? initialValue() : initialValue;
    return safeReadStorage(key, fallback);
  });

  useEffect(() => {
    safeWriteStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}

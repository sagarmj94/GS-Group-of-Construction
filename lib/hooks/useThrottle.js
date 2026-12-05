"use client";

import { useEffect, useRef, useState } from "react";

export function useThrottle(value, limit = 200) {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    const remaining = limit - (Date.now() - lastRan.current);

    if (remaining <= 0) {
      setThrottledValue(value);
      lastRan.current = Date.now();
      return undefined;
    }

    const timer = setTimeout(() => {
      setThrottledValue(value);
      lastRan.current = Date.now();
    }, remaining);

    return () => clearTimeout(timer);
  }, [value, limit]);

  return throttledValue;
}

export function throttle(fn, wait = 200) {
  let last = 0;
  let timer;

  return (...args) => {
    const now = Date.now();
    const remaining = wait - (now - last);

    if (remaining <= 0) {
      clearTimeout(timer);
      last = now;
      fn(...args);
      return;
    }

    clearTimeout(timer);
    timer = setTimeout(() => {
      last = Date.now();
      fn(...args);
    }, remaining);
  };
}

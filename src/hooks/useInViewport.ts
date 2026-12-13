"use client";

import { type RefObject, useEffect, useState } from "react";

export function useInViewport(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "220px 0px"
): boolean {
  const [inViewport, setInViewport] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInViewport(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inViewport;
}

export function useHasEnteredViewport(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "700px 0px"
): boolean {
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (hasEntered) return;
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin, hasEntered]);

  return hasEntered;
}

import { useEffect, useRef } from "react";

/**
 * Adds `is-visible` when the element scrolls into view.
 * Pair with the `.reveal-on-scroll` utility.
 */
const defaultOptions = { threshold: 0.15 };

export function useReveal(options = defaultOptions) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      node.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}

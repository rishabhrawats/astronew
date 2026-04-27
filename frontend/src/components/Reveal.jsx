import { useEffect, useRef, useState } from "react";

/**
 * Reveal: scroll-triggered fade-up wrapper
 * Uses IntersectionObserver, no extra deps required.
 */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setShown(true), delay);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <Tag
      ref={ref}
      className={`reveal-init ${shown ? "reveal-in" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}

export default Reveal;

"use client";
import { Children, useEffect, useState, type ReactNode } from "react";

/** Cross-fades its children, one at a time. A single child, or reduced motion, stays still.
 *  The children render on the server, so the first one is in the HTML and can be the LCP image. */
export default function Slides({
  interval = 6000,
  children,
}: {
  interval?: number;
  children: ReactNode;
}) {
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((n) => (n + 1) % items.length), interval);
    return () => clearInterval(timer);
  }, [items.length, interval]);

  return items.map((item, i) => (
    <div
      key={i}
      aria-hidden={i !== active}
      className={`absolute inset-0 transition-opacity duration-[1200ms] ${i === active ? "opacity-100" : "opacity-0"}`}
    >
      {item}
    </div>
  ));
}

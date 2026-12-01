"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
  className = "",
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const elRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<string>(
    decimals > 0 ? target.toFixed(decimals) : String(target)
  );

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          setDisplayValue(decimals > 0 ? obj.val.toFixed(decimals) : Math.round(obj.val).toString());
        },
      });
    }, el);

    return () => ctx.revert();
  }, [target, decimals]);

  return (
    <span ref={elRef} className={className}>
      {displayValue}
      {suffix}
    </span>
  );
}


"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isDesktop = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isDesktop || reducedMotion) return;

    document.body.classList.add("custom-cursor-enabled");

    const moveCursor = (event: MouseEvent) => {
      const { clientX, clientY } = event;

      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate3d(${clientX}px, ${clientY}px, 0)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const handleHover = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (target.closest("a, button, [role='button'], input, select")) {
        ringRef.current?.classList.add("cursor-hover");
      } else {
        ringRef.current?.classList.remove("cursor-hover");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHover);
      document.body.classList.remove("custom-cursor-enabled");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </>
  );
}

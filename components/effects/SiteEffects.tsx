"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR = [
  "main section",
  "main article",
  "main form",
  "main .card-shadow",
  "main .resource-content section",
].join(", ");

export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const canTrackPointer =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!canTrackPointer) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
      root.classList.add("pointer-active");
    };

    const handlePointerLeave = () => {
      root.classList.remove("pointer-active");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      root.classList.remove("pointer-active");
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("effects-ready");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const revealItems = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)).filter(
      (item, index, items) => items.indexOf(item) === index,
    );

    revealItems.forEach((item, index) => {
      item.classList.add("reveal-on-scroll");
      item.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 55}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12,
      },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      revealItems.forEach((item) => {
        item.classList.remove("reveal-on-scroll", "is-visible");
        item.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return (
    <>
      <div className="pointer-glow" aria-hidden="true" />
      <div key={pathname} className="route-progress" aria-hidden="true" />
    </>
  );
}

"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

type MobileEyebrowIconAlignmentProps = {
  children: ReactNode;
  className?: string;
};

/** Aligns only the badge icon to the measured first text line on phone widths. */
export default function MobileEyebrowIconAlignment({
  children,
  className,
}: MobileEyebrowIconAlignmentProps) {
  const badgeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const badge = badgeRef.current;
    const icon = badge?.querySelector<HTMLElement>(".bm-industries-hero-badge__icon");
    const text = badge?.querySelector<HTMLElement>(".bm-industries-hero-badge__text");
    if (!badge || !icon || !text) return;

    const phoneWidth = window.matchMedia("(max-width: 480px)");
    let active = true;

    const alignIconToFirstLine = () => {
      if (!active) return;
      if (!phoneWidth.matches) {
        icon.style.removeProperty("--eyebrow-icon-shift-x");
        icon.style.removeProperty("--eyebrow-icon-shift-y");
        return;
      }

      // Measure the flex position, not the previously applied visual shift.
      icon.style.removeProperty("--eyebrow-icon-shift-x");
      icon.style.removeProperty("--eyebrow-icon-shift-y");
      const range = document.createRange();
      range.selectNodeContents(text);
      const firstLine = range.getClientRects()[0];
      if (!firstLine) return;

      const iconRect = icon.getBoundingClientRect();
      const gap = Number.parseFloat(getComputedStyle(badge).columnGap) || 0;
      icon.style.setProperty(
        "--eyebrow-icon-shift-x",
        `${firstLine.left - gap - iconRect.right}px`,
      );
      icon.style.setProperty(
        "--eyebrow-icon-shift-y",
        `${firstLine.top - iconRect.top}px`,
      );
    };

    const observer = new ResizeObserver(alignIconToFirstLine);
    observer.observe(badge);
    observer.observe(text);
    window.addEventListener("resize", alignIconToFirstLine);
    phoneWidth.addEventListener("change", alignIconToFirstLine);
    document.fonts?.ready.then(alignIconToFirstLine);
    alignIconToFirstLine();

    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener("resize", alignIconToFirstLine);
      phoneWidth.removeEventListener("change", alignIconToFirstLine);
      icon.style.removeProperty("--eyebrow-icon-shift-x");
      icon.style.removeProperty("--eyebrow-icon-shift-y");
    };
  }, []);

  return <div ref={badgeRef} className={className}>{children}</div>;
}

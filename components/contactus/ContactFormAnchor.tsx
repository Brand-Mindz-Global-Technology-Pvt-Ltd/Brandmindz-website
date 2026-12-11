"use client";

import { useEffect } from "react";

/** Restore the form anchor after mobile hydration, fonts and image layout. */
export default function ContactFormAnchor() {
  useEffect(() => {
    if (window.location.hash !== "#contact-form") return;

    let stopped = false;
    let frame = 0;
    const alignForm = () => {
      if (stopped || window.location.hash !== "#contact-form") return;
      const formSection = document.getElementById("contact-form");
      if (!formSection || !formSection.getClientRects().length) return;

      let offset = parseFloat(getComputedStyle(formSection).scrollMarginTop) || 0;
      document.querySelectorAll<HTMLElement>("header, .header-top, .header-wrapper").forEach((header) => {
        const position = getComputedStyle(header).position;
        if (position === "fixed" || position === "sticky") {
          offset = Math.max(offset, header.getBoundingClientRect().bottom + 16);
        }
      });
      const difference = formSection.getBoundingClientRect().top - offset;
      if (Math.abs(difference) > 2) {
        // Bypass CSS smooth scrolling: repeated animated scrolls can cancel
        // one another during mobile layout changes and browser-bar resizing.
        window.scrollTo({ top: Math.max(0, window.scrollY + difference), behavior: "instant" });
      }
    };
    const scheduleAlignment = () => {
      if (stopped) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(alignForm);
    };
    const stop = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      clearInterval(retry);
      clearTimeout(deadline);
    };

    // This component mounts with the form. Brief retries also cover delayed
    // hydration, header effects, image loading and mobile viewport changes.
    const retry = setInterval(scheduleAlignment, 100);
    const deadline = setTimeout(stop, 8000);
    window.addEventListener("load", scheduleAlignment);
    window.addEventListener("resize", scheduleAlignment);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("pointerdown", stop, { passive: true });
    window.addEventListener("keydown", stop);
    void document.fonts.ready.then(scheduleAlignment);
    scheduleAlignment();

    return () => {
      stop();
      window.removeEventListener("load", scheduleAlignment);
      window.removeEventListener("resize", scheduleAlignment);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  return null;
}

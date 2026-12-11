"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import { FaBolt } from "react-icons/fa6";
import styles from "./PromotionalPopup.module.css";
import skyline from "@/assets/HomeSection/banner/group1.webp";

function RocketIllustration() {
  return (
    <svg viewBox="0 0 300 360" fill="none" aria-hidden="true">
      <circle cx="143" cy="237" r="115" fill="#ffdb00" />
      {/* A single filled plume joins the engine to the clouds and covers the
          bottom of the yellow disc without leaving a horizontal seam. */}
      <path d="M20 320Q40 291 63 309Q61 280 91 281Q94 259 111 265Q113 244 125 232L148 242Q139 261 141 279Q169 280 168 302Q195 281 218 300Q232 312 233 325Q255 314 277 334L300 360H0Z" fill="white" />
      <path d="M20 320Q40 291 63 309M60 303Q61 280 91 281Q94 259 111 265Q113 244 125 232M148 242Q139 261 141 279Q169 280 168 302M163 306Q191 282 214 297Q232 309 233 325M229 330Q255 314 277 334" stroke="#858585" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M128 252Q121 269 123 286M139 253Q132 268 134 278" stroke="#dedede" strokeWidth="3" strokeLinecap="round" />
      <path d="M102 302Q96 305 93 312M160 307Q166 302 172 307" stroke="#999" strokeWidth="3" strokeLinecap="round" />
      <g stroke="#282828" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <path d="m126 200-29-10-12 51 37-22M190 207l15 39-23 31-13-43" fill="#f3f3f3" />
        <path d="M132 238q-13 19-12 35 17-10 22-30" fill="#ffdb00" />
        <path d="M125 217C117 153 153 98 214 79c23 62-1 122-58 157Z" fill="white" />
        <path d="M173 100q15 23 48 28l-7-49q-24 7-41 21Z" fill="#e6e6e6" />
        <path d="m125 217 31 19-8 14-27-13Z" fill="#aaa" />
        <circle cx="177" cy="146" r="18" fill="#ffdb00" />
      </g>
      <path d="m239 64 10-20m-1 33 21-11m-19 26 20 5" stroke="#ffcf19" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function PromotionalPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const releaseScrollRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // Testing mode: allow one appearance for each Home page mount, regardless
    // of any session key left by an earlier version of the promotion.
    let shownThisLoad = false;
    let restoreScroll: (() => void) | undefined;
    let previousFocus: HTMLElement | null = null;

    const cleanupModal = () => {
      restoreScroll?.();
      restoreScroll = undefined;
      previousFocus?.focus({ preventScroll: true });
      previousFocus = null;
    };
    releaseScrollRef.current = cleanupModal;
    const show = () => {
      if (shownThisLoad || !dialog.isConnected || dialog.open) return;
      previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      // Native modal state puts the popup in the browser's top layer, above
      // navigation and other stacking contexts, and handles Escape/focus trapping.
      dialog.showModal();
      shownThisLoad = true;
      const bodyOverflow = document.body.style.overflow;
      const htmlOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      restoreScroll = () => {
        document.body.style.overflow = bodyOverflow;
        document.documentElement.style.overflow = htmlOverflow;
      };
    };
    const schedule = () => {
      if (timer !== undefined || shownThisLoad) return;
      timer = setTimeout(show, 3000);
    };
    // Scroll events from nested scrolling elements do not bubble. Capture
    // catches those as well as the document's native page scrolling.
    window.addEventListener("scroll", schedule, { capture: true, once: true, passive: true });
    dialog.addEventListener("close", cleanupModal);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", schedule, true);
      dialog.removeEventListener("close", cleanupModal);
      if (dialog.open) dialog.close();
      cleanupModal();
      releaseScrollRef.current = null;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="promotion-title"
      aria-describedby="promotion-description"
      onKeyDownCapture={(event) => {
        // Show the close button's focus ring for keyboard navigation, rather
        // than the automatic focus applied when the modal first opens.
        if (event.key === "Tab") event.currentTarget.dataset.keyboardFocus = "true";
      }}
      onPointerDownCapture={(event) => { delete event.currentTarget.dataset.keyboardFocus; }}
    >
      <div className={styles.panel}>
        <div className={`${styles.skyline} ${styles.skylineLeft}`} aria-hidden="true">
          <img src={skyline.src} width={skyline.width} height={skyline.height} alt="" loading="eager" />
        </div>
        <div className={`${styles.skyline} ${styles.skylineRight}`} aria-hidden="true">
          <img src={skyline.src} width={skyline.width} height={skyline.height} alt="" loading="eager" />
        </div>
        <button className={styles.close} type="button" aria-label="Close promotion" autoFocus onClick={() => dialogRef.current?.close()}><X /></button>
        <div className={styles.illustration}><RocketIllustration /></div>
        <div className={styles.content}>
          <p className={styles.eyebrow}><span><FaBolt /></span>Let’s Grow Your Business</p>
          <h2 id="promotion-title">Have a Project or<br className={styles.desktopBreak} /> Need a <span>Marketing Partner?</span></h2>
          <p id="promotion-description" className={styles.description}>Tell us your requirements and our team will get back to you shortly.</p>
          <a href="/contact#contact-form" className={styles.contact} onClick={(event) => {
            dialogRef.current?.close();
            // The native close event is asynchronous. Unlock synchronously
            // before starting navigation, including on mobile Safari.
            releaseScrollRef.current?.();
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            const destination = event.currentTarget.href;
            requestAnimationFrame(() => window.location.assign(destination));
          }}><span><ArrowRight /></span>Contact Us</a>
        </div>
        <svg className={styles.curve} viewBox="0 0 330 110" preserveAspectRatio="none" aria-hidden="true"><path d="M0 110C110 50 220 130 330 0v110Z" fill="#ffdb00" /><path d="M0 110C110 68 230 143 330 35v75Z" fill="#202020" /></svg>
      </div>
    </dialog>
  );
}

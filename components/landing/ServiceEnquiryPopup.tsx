"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { Building2, ChevronDown, Layers, Phone, UserRound, X } from "lucide-react";
import { FaBolt } from "react-icons/fa6";
import skyline from "@/assets/HomeSection/banner/group1.webp";
import { enquiryApi } from "@/lib/admin-api";
import styles from "./ServiceEnquiryPopup.module.css";

const SESSION_KEY_PREFIX = "tirunelveli-service-enquiry-popup-shown";
const SOURCE = "Tirunelveli Service Popup";

const services = [
  { path: "/digital-marketing-agency-in-tirunelveli", label: "Digital Marketing" },
  { path: "/app-development-tirunelveli", label: "App Development" },
  { path: "/web-development-company-in-tirunelveli", label: "Web Development" },
  { path: "/seo-company-in-tirunelveli", label: "SEO" },
  { path: "/branding-agency-in-tirunelveli", label: "Branding" },
  { path: "/performance-marketing-company-in-tirunelveli", label: "Performance Marketing" },
  { path: "/social-media-management-company-in-tirunelveli", label: "Social Media" },
  { path: "/chatgpt-ads-services-in-tirunelveli", label: "ChatGPT Ads" },
] as const;

function RocketIllustration() {
  return (
    <svg viewBox="0 0 300 400" fill="none" aria-hidden="true">
      <circle cx="143" cy="195" r="116" fill="#ffdb00" />
      <g stroke="#181818" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M118 182Q78 192 67 235l44-17m72-17q13 38-22 77l-11-43" fill="#ffdb00" />
        <path d="M106 224C114 153 153 74 207 43c25 70-3 137-66 195Z" fill="white" />
        <path d="M164 74q17 17 49 20M107 224q19-1 40 17l-8 12-34-17Z" fill="white" />
        <circle cx="170" cy="110" r="18" fill="#ffdb00" />
        <path d="M110 242q-29 29-41 78l68 12q-3-46-9-82" fill="white" strokeWidth="3" />
        <path d="m110 259-21 56m30-52-8 47" strokeWidth="2" />
        <path d="M5 341q-3-22 23-24 1-31 35-23m-60 90q8-26 31-20 12-44 48-36 24 5 25 28m-18-35q27-18 43 8 31-9 34 23 19-4 30 10" fill="white" strokeWidth="3" />
        <path d="M120 382v-33h32v33m14 0v-51h32v51m14 0v-76h32v76m14 0V276h32v106" fill="#ffdb00" strokeWidth="3.5" />
        <path d="M118 336q106-32 165-111" strokeWidth="5" />
        <path d="m268 228 22-10-4 26Z" fill="#181818" strokeWidth="2" />
        <path d="M65 391q19-40 48-13 23-19 42 9 26-21 49 7 17-27 42-9 26-24 51-3" fill="white" strokeWidth="3" />
      </g>
      <path d="m210 24 9-19m-1 29 18-15m-10 31 21-3" stroke="#ffdb00" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function getService(pathname: string) {
  return services.find((service) => service.path === pathname)?.label ?? "";
}

export default function ServiceEnquiryPopup() {
  const pathname = usePathname();
  const path = pathname.replace(/\/+$/, "") || "/";
  const eligible = services.some((service) => service.path === path);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const restoreScrollRef = useRef<(() => void) | null>(null);
  const submittingRef = useRef(false);
  const [service, setService] = useState(() => getService(path));
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "error" | "success"; message: string } | null>(null);

  useEffect(() => {
    setService(getService(path));
    setName("");
    setCompanyName("");
    setPhone("");
    setFeedback(null);
    submittingRef.current = false;
  }, [path]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!eligible || !dialog) return;
    const sessionKey = `${SESSION_KEY_PREFIX}:${path}`;

    let alreadyShown: boolean;
    try {
      alreadyShown = window.sessionStorage.getItem(sessionKey) === "true";
    } catch (error) {
      console.error("Unable to check service enquiry popup session state.", error);
      return;
    }
    if (alreadyShown) return;

    const restoreScroll = () => {
      restoreScrollRef.current?.();
      restoreScrollRef.current = null;
    };
    const onClose = () => restoreScroll();
    const onFirstScroll = () => {
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        if (!dialog.isConnected || dialog.open) return;
        try {
          window.sessionStorage.setItem(sessionKey, "true");
        } catch (error) {
          console.error("Unable to mark the service enquiry popup as shown.", error);
          return;
        }

        const bodyOverflow = document.body.style.overflow;
        const htmlOverflow = document.documentElement.style.overflow;
        dialog.showModal();
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
        restoreScrollRef.current = () => {
          document.body.style.overflow = bodyOverflow;
          document.documentElement.style.overflow = htmlOverflow;
        };
      }, 2000);
    };

    dialog.addEventListener("close", onClose);
    window.addEventListener("scroll", onFirstScroll, { capture: true, once: true, passive: true });

    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
      timerRef.current = null;
      window.removeEventListener("scroll", onFirstScroll, true);
      dialog.removeEventListener("close", onClose);
      if (dialog.open) dialog.close();
      restoreScroll();
    };
  }, [eligible, path]);

  const closePopup = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    restoreScrollRef.current?.();
    restoreScrollRef.current = null;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const phoneDigits = cleanPhone.replace(/\D/g, "");
    if (!cleanName) {
      setFeedback({ type: "error", message: "Please enter your name." });
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15 || !/^\+?[\d\s()-]+$/.test(cleanPhone)) {
      setFeedback({ type: "error", message: "Enter a valid phone number with 10 to 15 digits." });
      return;
    }
    if (!service) {
      setFeedback({ type: "error", message: "Please select a service." });
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setFeedback(null);
    try {
      const sourcePage = path;
      const detailedRequirement = [
        "Service enquiry submitted via Tirunelveli Service Popup.",
        `Service: ${service}`,
        `Source page: ${sourcePage}`,
      ].join("\n");
      await enquiryApi.submitServicePopup({
        stage: 3,
        enquiryId: null,
        name: cleanName,
        companyName: companyName.trim(),
        designation: "",
        phone: cleanPhone,
        email: "",
        location: "Tirunelveli",
        serviceRequired: service,
        industry: "",
        detailedRequirement,
        preferredConnection: "",
        projectStart: "",
        contactMode: "Phone",
        source: SOURCE,
        sourcePage,
      });
      setFeedback({ type: "success", message: "Thank you! Our team will call you shortly." });
    } catch (error) {
      console.error("Unable to submit service enquiry.", error);
      setFeedback({
        type: "error",
        message: error instanceof Error ? error.message : "We couldn't submit your request. Please try again.",
      });
      submittingRef.current = false;
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!eligible) return null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="service-enquiry-title"
      aria-describedby="service-enquiry-description"
      onKeyDownCapture={(event) => {
        if (event.key === "Tab") event.currentTarget.dataset.keyboardFocus = "true";
      }}
      onPointerDownCapture={(event) => {
        delete event.currentTarget.dataset.keyboardFocus;
      }}
    >
      <div className={styles.panel}>
        <img className={styles.skyline} src={skyline.src} alt="" aria-hidden="true" />
        <button className={styles.close} type="button" aria-label="Close enquiry popup" onClick={closePopup}>
          <X />
        </button>
        <div className={styles.illustration}>
          <RocketIllustration />
        </div>
        <div className={styles.content}>
          <p className={styles.eyebrow}><span><FaBolt /></span>Let’s Grow Your Business</p>
          <h2 id="service-enquiry-title">Need Expert Help for<br />Your Project?</h2>
          <h3>Get a Free Consultation</h3>
          <p id="service-enquiry-description" className={styles.description}>
            Tell us what you need and our team will connect with you shortly.
          </p>
          <form className={styles.form} onSubmit={submit} noValidate>
            <label>
              <span className={styles.srOnly}>Your Name</span>
              <UserRound className={styles.fieldIcon} aria-hidden="true" />
              <input
                autoComplete="name"
                name="name"
                placeholder="Your Name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label>
              <span className={styles.srOnly}>Company Name</span>
              <Building2 className={styles.fieldIcon} aria-hidden="true" />
              <input
                autoComplete="organization"
                name="companyName"
                placeholder="Company Name"
                maxLength={55}
                value={companyName}
                onChange={(event) => setCompanyName(event.target.value)}
              />
            </label>
            <label>
              <span className={styles.srOnly}>Phone Number</span>
              <Phone className={styles.fieldIcon} aria-hidden="true" />
              <input
                autoComplete="tel"
                inputMode="tel"
                name="phone"
                placeholder="Phone Number"
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </label>
            <label>
              <span className={styles.srOnly}>Service You Need</span>
              <Layers className={styles.fieldIcon} aria-hidden="true" />
              <ChevronDown className={styles.selectChevron} aria-hidden="true" />
              <select name="service" required value={service} onChange={(event) => setService(event.target.value)}>
                <option value="" disabled>Service You Need</option>
                {services.map((item) => <option key={item.path} value={item.label}>{item.label}</option>)}
              </select>
            </label>
            <button className={styles.submit} type="submit" disabled={isSubmitting || feedback?.type === "success"}>
              {!isSubmitting && feedback?.type !== "success" && <Phone aria-hidden="true" fill="currentColor" />}
              {isSubmitting ? "Sending..." : feedback?.type === "success" ? "Request Sent" : "Get a Call Back"}
            </button>
            <p className={`${styles.feedback} ${feedback?.type === "error" ? styles.error : styles.success}`} aria-live="polite">
              {feedback?.message ?? ""}
            </p>
          </form>
          <a
            href="/contact#contact-form"
            className={styles.contact}
            onClick={() => closePopup()}
          >
            Contact Us
          </a>
        </div>
        <svg className={styles.curve} viewBox="0 0 330 110" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 110C110 50 220 130 330 0v110Z" fill="#ffdb00" />
          <path d="M0 110C110 68 230 143 330 35v75Z" fill="#202020" />
        </svg>
      </div>
    </dialog>
  );
}

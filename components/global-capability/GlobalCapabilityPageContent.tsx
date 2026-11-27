import "../../style/aboutus/globalcapability.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/home/Faq";
import {
  ArrowRight,
  Globe,
  Zap,
  Check,
  Target,
  Layers,
  Shield,
  ShieldCheck,
  TrendingUp,
  Clock,
  Trophy,
} from "lucide-react";
import heroPattern from "@/assets/HomeSection/banner/group1.webp";
import globalCapabilityTeam from "@/assets/about/global-capability-team.webp";
import GlobalStandardsInteractive from "./GlobalStandardsInteractive";
import PreparedForScaleCards from "./PreparedForScaleCards";
import womenImage from "@/assets/about/women.webp";
import definedKpisImage from "@/assets/branding/gemini_generate.webp";
import visibilityImage from "@/assets/branding/visibility.webp";
import influenceImage from "@/assets/branding/influence.webp";
import authorityImage from "@/assets/branding/authority.webp";
import globeImage from "@/assets/about/global-travel-globe.png";
import worldMapTexture from "@/assets/about/world-map-texture.svg";
import digitalMarketingImg from "@/assets/about/capability-digital-marketing.png";
import webDevImg from "@/assets/about/capability-web-app.png";
import brandingImg from "@/assets/about/capability-branding-systems.png";
import beyondBordersBg from "@/assets/about/beyond-borders-bg.svg";

export const metadata: Metadata = {
  title: "Global Capability | Brand Mindz",
  description:
    "Brand Mindz operates as a global-ready digital partner with international standards in execution, reporting, and accountability.",
  keywords: [
    "global digital agency",
    "international digital marketing",
    "multi-market campaigns",
    "scalable web development",
    "global brand positioning",
  ],
  alternates: { canonical: "https://www.brandmindz.com/global-capability" },
  openGraph: {
    title: "Global Capability | Brand Mindz",
    description:
      "Performance-driven digital partner built to meet international standards in execution and measurable growth.",
    url: "https://www.brandmindz.com/global-capability",
    type: "website",
  },
};

const capabilityAreas = [
  {
    title: "Digital Marketing",
    description: "Focused on ROI, conversion efficiency, and long-term positioning.",
    image: digitalMarketingImg,
  },
  {
    title: "Web & App Development",
    description: "Built for scalability, performance stability, and future growth.",
    image: webDevImg,
  },
  {
    title: "Branding Systems",
    description: "Designed to maintain clarity and consistency across markets.",
    image: brandingImg,
  },
];

const reliabilityPrinciples = [
  { label: "Respecting timelines", icon: Clock },
  { label: "Protecting brand equity", icon: Shield },
  { label: "Addressing risks early", icon: TrendingUp },
  { label: "Owning outcomes", icon: Trophy },
];

const globalStandardsPoints = [
  "Structured SOPs",
  "Defined KPIs",
  "Performance reporting frameworks",
  "Disciplined communication cycles",
];

const scaleCapabilities = [
  {
    title: "Quality Standards Before Execution",
    description: "Clear quality benchmarks are established before work begins, keeping delivery consistent as projects expand.",
    image: globalCapabilityTeam,
  },
  {
    title: "Defined KPIs",
    description: "Every engagement starts with measurable performance indicators connected to business priorities.",
    image: definedKpisImage,
  },
  {
    title: "Structured Reporting",
    description: "Consistent reporting formats provide visibility across campaigns, platforms, teams, and markets.",
    image: visibilityImage,
  },
  {
    title: "Documented Milestones",
    description: "Timelines, responsibilities, and delivery checkpoints are documented to keep complex work predictable.",
    image: authorityImage,
  },
  {
    title: "Shared Accountability",
    description: "Ownership is distributed clearly across teams so decisions move faster and outcomes remain protected.",
    image: womenImage,
  },
  {
    title: "Sustainable Scale",
    description: "Our Growth Accelerator Program builds capability into culture, enabling growth without sacrificing standards.",
    image: influenceImage,
  },
];

const borderReadiness = [
  {
    title: "Time-Zone Awareness",
    line1: "Time-Zone",
    line2: "Awareness",
    description: "Coordinated communication and execution across time zones.",
    icon: Globe,
  },
  {
    title: "Cultural Sensitivity",
    line1: "Cultural",
    line2: "Sensitivity",
    description: "Market context and audience expectations.",
    icon: Target,
  },
  {
    title: "Platform Expertise",
    line1: "Platform",
    line2: "Expertise",
    description: "Our teams work across the platforms and channels.",
    icon: Zap,
  },
  {
    title: "Regulatory Understanding",
    line1: "Regulatory",
    line2: "Understanding",
    description: "Risks and regional requirements are covered.",
    icon: ShieldCheck,
  },
];

const faqs = [
  {
    question: "What does Global Capability mean at Brand Mindz?",
    answer:
      "Global Capability at Brand Mindz refers to our ability to deliver structured digital marketing, web development, and branding services that meet international standards in execution, reporting, and measurable performance.",
  },
  {
    question: "Does Brand Mindz work with international clients?",
    answer:
      "Yes. Brand Mindz supports businesses operating across multiple markets by delivering performance-driven digital marketing and scalable web and application development systems.",
  },
  {
    question: "How does Brand Mindz maintain global standards?",
    answer:
      "We follow structured SOPs, defined KPIs, performance reporting frameworks, and disciplined communication cycles to ensure consistency across regions.",
  },
  {
    question: "Is Brand Mindz equipped for multi-market campaigns?",
    answer:
      "Yes. Our systems are designed to manage multi-platform digital campaigns, cross-market creative adaptations, and scalable brand positioning strategies.",
  },
  {
    question: "What industries benefit from your global capability?",
    answer:
      "Businesses in technology, e-commerce, education, healthcare, manufacturing, and growth-stage enterprises benefit from our structured digital execution and measurable growth approach.",
  },
  {
    question: "How does Brand Mindz ensure reliability for global clients?",
    answer:
      "We maintain performance visibility at every stage through structured reporting, defined deliverables, milestone tracking, and proactive optimization strategies.",
  },
  {
    question: "What makes Brand Mindz different from other global agencies?",
    answer:
      "Unlike agencies that focus on creative output alone, Brand Mindz integrates performance marketing, scalable development systems, and structured accountability into every engagement.",
  },
  {
    question: "Can Brand Mindz handle large-scale digital projects?",
    answer:
      "Yes. Our operational framework supports scalable campaign execution, structured website and application deployment, and long-term brand consistency.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Brand Mindz Global Technology Pvt Ltd",
      url: "https://www.brandmindz.com",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

const SectionIntro = ({
  eyebrow,
  title,
  text,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  dark?: boolean;
}) => (
  <div className="gc-section-intro">
    <p
      className={`text-sm font-bold uppercase tracking-[0.22em] ${
        dark ? "text-[#ffdb00]" : "text-[#000000]"
      }`}
    >
      {eyebrow}
    </p>
    <h2 className="gc-section-intro-title text-[clamp(2.35rem,4vw,3.75rem)] font-extrabold leading-[1.12] tracking-[-0.045em]">
      {title}
    </h2>
    {text ? (
      <p
        className={`gc-section-intro-text text-[clamp(1.12rem,1.45vw,1.5rem)] leading-[1.65] ${
          dark ? "text-zinc-300" : "text-zinc-600"
        }`}
      >
        {text}
      </p>
    ) : null}
  </div>
);

const PointGrid = ({ items, dark = false }: { items: string[]; dark?: boolean }) => (
  <div className="gc-point-grid grid gap-4 sm:grid-cols-2">
    {items.map((item) => (
      <div
        key={item}
        className={`gc-point-item flex min-w-0 items-center justify-center gap-3 rounded-2xl px-5 py-4 text-center text-base font-bold leading-6 shadow-sm sm:text-lg ${
          
          dark
            ? "border border-white/10 bg-white/[.07] text-white"
            : "border border-zinc-200 bg-white text-zinc-950"
        }`}
          style={{ minHeight: "72px" }}

      >
        <span className="gc-point-icon flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ffdb00] text-black">
          <Check size={16} strokeWidth={3} />
        </span>
        <span className="gc-point-label min-w-0 wrap-break-word">{item}</span>
      </div>
    ))}
  </div>
);

export default function GlobalCapabilityPageContent() {
  return (
    <>
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main className="global-capability-page overflow-hidden bg-white text-center text-zinc-950">
        {/* Hero Section */}
        <section className="gc-hero relative isolate flex items-start overflow-hidden bg-white pb-2 sm:pb-4 lg:pb-2">
          <Image
            src={heroPattern}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-5 -z-20 h-auto w-full object-contain"
            priority
          />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-[48%] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(245,245,243,.92)_100%)]" />

          <div className="gc-container">
            <div className="flex w-full justify-center px-4 text-center">
              <div
  className="inline-flex flex-wrap items-center justify-center gap-3 text-center text-[clamp(1.35rem,2.5vw,2.5rem)] font-semibold leading-normal"
  style={{ maxWidth: "1100px" }}
>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ffdb00] text-black sm:h-10 sm:w-10">
                  <Globe size={18} />
                </span>
                <span className="text-center">Global Standards. Local Execution.</span>
              </div>
            </div>
            <h1
  className="gc-hero-title mx-auto mt-8 text-center text-[clamp(3rem,6.35vw,6rem)] font-bold leading-[1.12] tracking-[-0.035em] text-black"
  style={{ maxWidth: "1300px" }}
>
              <span>Built for</span>{" "}
              <span className="text-zinc-500">Global Standards.</span>
              <br />
              <span className="text-[#ffcc02]">Beyond Borders.</span>
            </h1>

            <div className="gc-hero-description text-center">
              <p className="gc-hero-copy font-normal text-zinc-900">
                Brand Mindz was never built to operate within comfort zones. From the beginning, our systems were designed to meet international expectations — in communication, execution, reporting, and accountability.
              </p>
            </div>

            {/* Section 02 – Global Capability */}
            <article className="gc-card-rise gc-global-story">
              {/* Top-Left Yellow Curved Accent */}
              <div className="gc-corner-accent gc-corner-tl" aria-hidden="true">
                <svg viewBox="0 0 160 110" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0 0 L 150 0 C 85 8 30 42 0 100 Z" fill="url(#gcYellowGradTL)" />
                  <defs>
                    <linearGradient id="gcYellowGradTL" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffd400" />
                      <stop offset="100%" stopColor="#ffaa00" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Bottom-Right Yellow Curved Accent */}
              <div className="gc-corner-accent gc-corner-br" aria-hidden="true">
                <svg viewBox="0 0 160 110" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 160 110 L 10 110 C 75 102 130 68 160 10 Z" fill="url(#gcYellowGradBR)" />
                  <defs>
                    <linearGradient id="gcYellowGradBR" x1="100%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#ffd400" />
                      <stop offset="100%" stopColor="#ffaa00" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Subtle Speaker Background Image with Dark Overlay */}
              <div className="gc-global-story-bg" aria-hidden="true">
                <Image
                  src={authorityImage}
                  alt=""
                  fill
                  className="gc-global-story-bg-img"
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  priority={false}
                />
                <div className="gc-global-story-bg-overlay" />
              </div>

              {/* Left Column: Heading */}
              <div className="gc-global-story-left">
                <span className="gc-global-story-bar" aria-hidden="true" />
                <h2 className="gc-global-story-title">
                  <span>Global capability is</span>
                  <span>not about location.</span>
                  <span className="gc-global-story-highlight">It is about standards.</span>
                </h2>
              </div>

              {/* Thin Vertical Divider (Desktop) */}
              <div className="gc-global-story-divider" aria-hidden="true" />

              {/* Right Column: Description & Callout */}
              <div className="gc-global-story-copy">
                <p className="gc-global-story-desc">
                  We operate as a performance-led digital marketing, web development, and branding partner for businesses that demand structured execution and measurable growth. Our systems are built to support multi-market operations, scalable campaigns, and consistent brand positioning across regions.
                </p>
                <div className="gc-global-story-callout">
                  <span className="gc-global-story-callout-icon" aria-hidden="true">
                    <Globe size={32} strokeWidth={1.8} />
                  </span>
                  <div className="gc-global-story-callout-text">
                    <p>We are not a local agency attempting expansion.</p>
                    <p>We are a global-ready organization by design.</p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Section 03 – Capability Travel Section with Premium Team Image Card */}
        <section className="gc-travel-section">
          <Image src={heroPattern} alt="" aria-hidden className="gc-travel-pattern" />
          <div className="gc-container gc-travel-layout">
            {/* Section 03 – Team Image Container */}
            <div className="gc-travel-image-card">
              {/* Top-Left Yellow Curved Accent */}
              <div className="gc-corner-accent gc-corner-tl" aria-hidden="true">
                <svg viewBox="0 0 160 110" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0 0 L 150 0 C 85 8 30 42 0 100 Z" fill="url(#gcYellowGradTL3)" />
                  <defs>
                    <linearGradient id="gcYellowGradTL3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffd400" />
                      <stop offset="100%" stopColor="#ffaa00" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Bottom-Right Yellow Curved Accent */}
              <div className="gc-corner-accent gc-corner-br" aria-hidden="true">
                <svg viewBox="0 0 160 110" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 160 110 L 10 110 C 75 102 130 68 160 10 Z" fill="url(#gcYellowGradBR3)" />
                  <defs>
                    <linearGradient id="gcYellowGradBR3" x1="100%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#ffd400" />
                      <stop offset="100%" stopColor="#ffaa00" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Team Collaboration Image */}
              <div className="gc-travel-image-media">
                <Image
                  src={globalCapabilityTeam}
                  alt="Global team collaborating on strategy and measurable execution"
                  fill
                  className="gc-travel-image-img"
                  sizes="(max-width: 1280px) 90vw, 1280px"
                  priority={false}
                />
              </div>

              {/* Right Side Fade to White */}
              <div className="gc-travel-image-fade" aria-hidden="true" />

              {/* Right Side Yellow Horizontal Accent Bar */}
              <span className="gc-travel-image-bar" aria-hidden="true" />
            </div>

            {/* Section 04 – Capability That Travels Content Panel */}
            <div className="gc-travel-content-card">
              {/* Subtle Light-Grey World Map Texture Background */}
              <div className="gc-travel-map-bg" aria-hidden="true">
                <Image
                  src={worldMapTexture}
                  alt=""
                  fill
                  className="gc-travel-map-img"
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  priority={false}
                />
              </div>

              {/* Left Column: Heading */}
              <div className="gc-travel-heading-col">
                <p className="gc-travel-eyebrow">
                  <span className="gc-travel-eyebrow-bar" aria-hidden="true" />
                  Capability That Travels
                </p>
                <h2 className="gc-travel-title">
                  <span>Markets differ.</span>
                  <span>Cultures differ.</span>
                  <span className="gc-travel-highlight">Execution principles</span>
                  <span className="gc-travel-highlight">remain constant.</span>
                </h2>
              </div>

              {/* Center: Thin Vertical Yellow Divider */}
              <div className="gc-travel-divider" aria-hidden="true" />

              {/* Middle Column: Copy */}
              <div className="gc-travel-copy-col">
                <p className="gc-travel-copy">
                  Clear objectives, defined timelines, measurable outcomes, and transparent reporting form the foundation of every engagement we undertake. Global brands trust Brand Mindz because our delivery is predictable.
                </p>
              </div>

              {/* Right Column: Globe Image Card */}
              <div className="gc-travel-globe-col">
                <div className="gc-travel-globe-card">
                  <Image
                    src={globeImage}
                    alt="Realistic 3D globe with illuminated golden global connection lines"
                    fill
                    className="gc-travel-globe-img"
                    sizes="(max-width: 900px) 100vw, 360px"
                    priority={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 05 – Prepared for Scale Section */}
        <section className="gc-section gc-scale-section">
          <div className="gc-container">
            <div className="gc-scale-panel">
              {/* Premium 2-Column Section Header */}
              <div className="gc-scale-header-panel">
                <div className="gc-scale-header-left">
                  <p className="gc-scale-eyebrow">
                    <span className="gc-scale-eyebrow-bar" aria-hidden="true" />
                    Prepared for Scale
                  </p>
                  <h2 className="gc-scale-header-title">
                    <span>When capability is embedded into</span>
                    <span>
                      culture, <span className="gc-scale-highlight">scale becomes sustainable.</span>
                    </span>
                  </h2>
                </div>

                <div className="gc-scale-divider" aria-hidden="true" />

                <div className="gc-scale-header-right">
                  <p className="gc-scale-header-desc">
                    Growth introduces complexity. Campaigns expand, platforms multiply, and expectations rise. Our internal Growth Accelerator Program ensures that quality standards are defined before execution begins.
                  </p>
                </div>
              </div>

              {/* Six 3D Interactive Flip Cards */}
              <PreparedForScaleCards capabilities={scaleCapabilities} />
            </div>
          </div>
        </section>

        {/* Performance-Driven Section */}
        <section className="gc-section gc-performance-section bg-white">
          <div className="gc-container">
            {/* Centered section heading with flanking yellow lines + yellow "capability areas." */}
            <div className="gc-section-intro gc-perf-intro">
              <p className="gc-perf-eyebrow">
                <span className="gc-perf-eyebrow-line" aria-hidden="true" />
                A Performance-Driven Digital Partner
                <span className="gc-perf-eyebrow-line" aria-hidden="true" />
              </p>
              <h2 className="gc-perf-title">
                We deliver across three integrated{" "}
                <span className="gc-perf-title-highlight">capability areas.</span>
              </h2>
            </div>

            <div className="gc-capability-grid grid gap-5 lg:grid-cols-3">
              {capabilityAreas.map(({ title, description, image }) => (
                <article key={title} className="gc-capability-card">
                  {/* Left content column */}
                  <div className="gc-capability-content">
                    <div className="gc-capability-icon">
                      <Layers size={24} />
                    </div>
                    <h3 className="gc-capability-title">{title}</h3>
                    <p className="gc-capability-text">{description}</p>
                  </div>
                  {/* Right image column with internal left-fade */}
                  <div className="gc-capability-img-col" aria-hidden="true">
                    <div className="gc-capability-img-fade" />
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="gc-capability-img"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Reliability Section */}
        <section className="gc-section gc-reliability-section bg-white">
          <div className="gc-container">
            <div className="gc-reliability-panel">
              {/* Subtle world map background */}
              <div className="gc-reliability-map-bg" aria-hidden="true">
                <Image
                  src={worldMapTexture}
                  alt=""
                  fill
                  className="gc-reliability-map-img"
                />
              </div>

              {/* Eyebrow */}
              <p className="gc-reliability-eyebrow">
                <span className="gc-reliability-eyebrow-line" aria-hidden="true" />
                Reliability as a Core Principle
                <span className="gc-reliability-eyebrow-line" aria-hidden="true" />
              </p>

              {/* Two-line heading */}
              <h2 className="gc-reliability-title">
                <span>Large-scale brands do not look for vendors.</span>
                <span className="gc-reliability-highlight">They look for reliability.</span>
              </h2>

              {/* Description */}
              <p className="gc-reliability-desc">
                Reliability means respecting timelines, protecting brand equity, addressing risks early, and owning outcomes. Our processes provide performance visibility at every stage.
              </p>

              {/* Four principle pills */}
              <div className="gc-reliability-pills">
                {reliabilityPrinciples.map(({ label, icon: Icon }) => (
                  <div key={label} className="gc-reliability-pill">
                    <span className="gc-reliability-pill-icon">
                      <Icon size={16} strokeWidth={2.5} />
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Beyond Borders Section */}
        <section className="gc-section gc-readiness-section">
          {/* Subtle Dotted World Map & Glowing Golden Orbital Curves */}
          <div className="gc-readiness-bg" aria-hidden="true">
            <Image
              src={beyondBordersBg}
              alt=""
              fill
              className="gc-readiness-bg-img"
              priority={false}
            />
          </div>

          <div className="gc-container">
            <div className="gc-readiness-intro">
              <p className="gc-readiness-eyebrow">
                <span className="gc-readiness-eyebrow-line" aria-hidden="true" />
                Beyond Borders. Beyond Excuses.
                <span className="gc-readiness-eyebrow-line" aria-hidden="true" />
              </p>
              <h2 className="gc-readiness-title">
                <span>Global operations demand</span>
                <span>
                  <span className="gc-readiness-highlight">maturity</span> and{" "}
                  <span className="gc-readiness-highlight">preparation.</span>
                </span>
              </h2>
              <p className="gc-readiness-desc">
                Operating across markets requires time-zone awareness, cultural sensitivity, platform expertise, and regulatory understanding. We approach these variables with preparation, not reaction.
              </p>
            </div>

            <div className="gc-readiness-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {borderReadiness.map(({ title, line1, line2, description, icon: Icon }) => (
                <article key={title} className="gc-readiness-card">
                  <div className="gc-readiness-card-content">
                    <div className="gc-readiness-icon-circle">
                      <Icon size={20} strokeWidth={2.4} />
                    </div>
                    <h3 className="gc-readiness-card-title">
                      <span>{line1}</span>
                      <span>{line2}</span>
                    </h3>
                    <span className="gc-readiness-card-bar" aria-hidden="true" />
                    <p className="gc-readiness-card-desc">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Global Standards Section */}
        <GlobalStandardsInteractive points={globalStandardsPoints} />

        {/* Global Benchmark Section */}
        <section className="gc-section gc-benchmark-section ">
          <div className="gc-container gc-benchmark-layout ">
            <SectionIntro
              eyebrow="The Standard We Compete Against"
              title="We compare our work to global expectations—not regional benchmarks."
              text="Our focus remains constant: performance, structure, accountability, and long-term impact."
            />
            <div className="gc-standard-statement">
              <TrendingUp size={36} className="mx-auto text-black" />
              <strong>Built for disciplined execution wherever business operates.</strong>
              <p>
                Brand Mindz is built for businesses that value clarity in growth strategy, predictable delivery, and measurable outcomes across markets.
              </p>
            </div>
          </div>
        </section>

        <Faq items={faqs} subtitle="Frequently Asked Questions — Global Capability" />

        {/* Final CTA */}
        <section className="gc-section gc-final-cta-section bg-white">
          <div className="gc-final-cta">
            <p className="gc-final-cta-kicker uppercase tracking-[0.22em] font-bold text-black">
              Ready to work globally
            </p>
            <h2 className="gc-final-cta-title">
              Let's build something that scales beyond borders.
            </h2>
            <Link href="/contact" className="gc-final-cta-button transition hover:scale-[1.03]">
              Start a Conversation <ArrowRight size={19} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

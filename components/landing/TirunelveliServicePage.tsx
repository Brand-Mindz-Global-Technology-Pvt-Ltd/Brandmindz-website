import Link from "next/link";
import Image from "next/image";
import seoImage from "@/assets/tirunelveli/seo-analytics-laptop.webp";
import brandingImage from "@/assets/tirunelveli/branding-concept.webp";
import performanceMarketingImage from "@/assets/tirunelveli/performance-marketing.webp";
import socialMediaImage from "@/assets/tirunelveli/tirunelveli-social-media.webp";
import aiPoweredAdsImage from "@/assets/tirunelveli/ai-powered-ads.webp";
import webdevWhyLaptopImage from "@/assets/tirunelveli/brandmindz-laptop.webp";
import { FaBolt } from "react-icons/fa6";
import { FaBullhorn, FaChartLine, FaLightbulb, FaRocket, FaSearch } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { FadeIn } from "@/components/animations/fade-in";
import { LogoNewsTicker } from "@/components/aboutus/LogoNewsTicker";
import Faq from "@/components/home/Faq";
import { SeoDashboardIllustration } from "./SeoDashboardIllustration";
import "@/style/home/banner.css";
import "@/style/landing/tirunelveli.css";
import "@/style/landing/tirunelveli-service-pages.css";

type ContentBlock = { level: 1 | 2 | 3 | 0; text: string };
type Detail = { title: string; paragraphs: string[] };
type ContentSection = { title: string; paragraphs: string[]; details: Detail[] };

function cleanMarkdown(text: string) {
  return text
    .replace(/\\([+.#\[\]()-])/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\bCTA\b/g, "")
    .replace(/^\d+\.\s+/, "")
    .trim()
    .replace(/^\[([^\]]+)\]$/, "$1")
    .trim();
}

function parseContent(markdown: string): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    const text = cleanMarkdown(paragraph.join(" "));
    if (text) blocks.push({ level: 0, text });
    paragraph = [];
  };

  for (const sourceLine of markdown.split("\n")) {
    const line = sourceLine.trim();
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flush();
      blocks.push({ level: heading[1].length as 1 | 2 | 3, text: cleanMarkdown(heading[2]) });
    } else if (!line || line === "---") {
      flush();
    } else {
      paragraph.push(line.replace(/^[-*]\s+/, ""));
    }
  }
  flush();
  return blocks;
}

function isPrimarySection(title: string) {
  return /^(our .*services|our .*process|why |what |ready |frequently asked|build a brand|social media management vs|who can |how long |is ai advertising|ai advertising for)/i.test(title);
}

function getSections(blocks: ContentBlock[]): ContentSection[] {
  const sections: ContentSection[] = [];
  let section: ContentSection | undefined;
  let detail: Detail | undefined;

  for (const block of blocks) {
    const isFaqDetail = Boolean(section && /frequently asked/i.test(section.title));
    const startsNewSection = !section || (!isFaqDetail && isPrimarySection(block.text)) || /^build a brand people remember$/i.test(block.text);

    if ((block.level === 1 || block.level === 2) && startsNewSection) {
      section = { title: block.text, paragraphs: [], details: [] };
      sections.push(section);
      detail = undefined;
    } else if ((block.level === 1 || block.level === 2 || block.level === 3) && section) {
      detail = { title: block.text, paragraphs: [] };
      section.details.push(detail);
    } else if (block.level === 0 && section) {
      (detail ?? section).paragraphs.push(block.text);
    }
  }
  return sections;
}

const sectionIcons = [FaBullhorn, FaChartLine, FaSearch, FaLightbulb, FaRocket];

function DetailCards({ details, variant }: { details: Detail[]; variant: "service" | "why" }) {
  const gridClass = variant === "service" ? "bm-tvl-services-grid tn-service-offerings-grid" : "bm-tvl-why-grid tn-service-why-grid";
  return (
    <div className={gridClass}>
      {details.map((detail, index) => {
        const Icon = sectionIcons[index % sectionIcons.length];
        if (variant === "why") {
          return <div className="bm-tvl-why-card" key={detail.title}>
            <div className="bm-tvl-why-card-top"><span className="bm-tvl-why-number">{String(index + 1).padStart(2, "0")}</span><span className="bm-tvl-why-icon"><Icon /></span></div>
            <h3>{detail.title}</h3>{detail.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>;
        }
        return <div className="bm-tvl-service-step" key={detail.title}>
          <div className="bm-tvl-service-card"><div className="bm-tvl-service-icon"><Icon /></div><h3 className="bm-tvl-service-title">{detail.title}</h3>{detail.paragraphs.map((paragraph) => <p className="bm-tvl-service-desc" key={paragraph}>{paragraph}</p>)}</div>
        </div>;
      })}
    </div>
  );
}

function parseCtaSection(paragraphs: string[]) {
  const introParagraphs: string[] = [];
  let ctaText = "";
  let phone = "";
  let email = "";
  let officeText = "";

  for (const raw of paragraphs) {
    const clean = raw.replace(/[\\*]/g, "").trim();
    if (clean.includes("→") || /\[.*\]/.test(clean) || /consultation|book/i.test(clean)) {
      ctaText = clean.replace(/[\[\]]/g, "").trim();
    } else if (/for sales|📞|email|✉️/i.test(clean)) {
      const salesMatch = clean.match(/(?:for sales:?\s*|📞\s*)([+\d\s-]+?)(?=\s*(?:✉️|email|$))/i);
      const emailMatch = clean.match(/(?:email:?\s*|✉️\s*)([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i);
      if (salesMatch) phone = salesMatch[1].trim();
      if (emailMatch) email = emailMatch[1].trim();
    } else if (/offices in|chennai|tirunelveli/i.test(clean) && clean.includes("|")) {
      officeText = clean;
    } else {
      introParagraphs.push(clean);
    }
  }

  return { introParagraphs, ctaText, phone, email, officeText };
}

function renderDetailParagraph(paragraph: string) {
  if (/📞|✉️|📍/.test(paragraph)) {
    const phoneMatch = paragraph.match(/(?:📞\s*)([+\d\s-]+?)(?=\s*(?:✉️|📍|$))/);
    const emailMatch = paragraph.match(/(?:✉️\s*)([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
    const officeMatch = paragraph.match(/(?:📍\s*)(.+)$/);
    const prefix = paragraph.replace(/(?:📞|✉️|📍).+$/, "").trim();

    return (
      <div className="tn-service-detail-contact-wrapper" key={paragraph}>
        {prefix && <p className="tn-service-detail-company">{prefix}</p>}
        {(phoneMatch || emailMatch) && (
          <div className="tn-service-cta-contacts" style={{ marginTop: "0.75rem" }}>
            {phoneMatch && (
              <a href={`tel:${phoneMatch[1].replace(/\s+/g, "")}`} className="tn-service-contact-pill">
                <span className="tn-service-contact-pill__icon">📞</span>
                <span className="tn-service-contact-pill__label">For Sales:</span>
                <span className="tn-service-contact-pill__val">{phoneMatch[1].trim()}</span>
              </a>
            )}
            {emailMatch && (
              <a href={`mailto:${emailMatch[1].trim()}`} className="tn-service-contact-pill">
                <span className="tn-service-contact-pill__icon">✉️</span>
                <span className="tn-service-contact-pill__label">Email:</span>
                <span className="tn-service-contact-pill__val">{emailMatch[1].trim()}</span>
              </a>
            )}
          </div>
        )}
        {officeMatch && (
          <p className="tn-service-cta-offices" style={{ marginTop: "0.75rem" }}>
            📍 {officeMatch[1].trim()}
          </p>
        )}
      </div>
    );
  }
  return <p key={paragraph}>{paragraph}</p>;
}

export function TirunelveliServicePage({
  content,
  heroTitle,
  heroSuffix,
  heroTagline,
  heroHeading,
  heroDescription,
}: {
  content: string;
  heroTitle: string;
  heroSuffix: string;
  heroTagline?: { beforeHighlight: string; highlight: string };
  heroHeading?: { black: string; grey: string; yellow: string };
  heroDescription?: string;
}) {
  const blocks = parseContent(content);
  const heroIndex = blocks.findIndex((block) => block.level === 1);
  const firstSectionIndex = blocks.findIndex((block, index) => index > heroIndex && block.level === 2);
  const nextSectionIndex = blocks.findIndex((block, index) => index > firstSectionIndex && (block.level === 1 || block.level === 2));
  const introEndIndex = nextSectionIndex === -1 ? blocks.length : nextSectionIndex;
  const introBlocks = blocks.slice(heroIndex + 1, introEndIndex);
  const introTitle = introBlocks.find((block) => block.level === 2)?.text ?? `Built for ${heroTitle}`;
  const introParagraphs = introBlocks.filter((block) => block.level === 0).map((block) => block.text);
  const introCta = [...introParagraphs].reverse().find((paragraph) => paragraph.includes("→"));
  const introCopy = introParagraphs.filter((paragraph) => paragraph !== introCta);
  const sections = getSections(blocks.slice(introEndIndex));
  const servicesIndex = sections.findIndex((section) => /our .*services/i.test(section.title));
  const whyIndex = sections.findIndex((section) => /why (choose|businesses)/i.test(section.title));
  const serviceSection = servicesIndex >= 0 ? sections[servicesIndex] : undefined;
  const whySection = whyIndex >= 0 ? sections[whyIndex] : undefined;
  const articleSections = sections.filter((_, index) => index !== servicesIndex && index !== whyIndex);
  const isSeoPage = /seo/i.test(heroTitle);
  const isBrandingPage = /branding/i.test(heroTitle);
  const isPerformancePage = /performance/i.test(heroTitle);
  const isSmmPage = /social media/i.test(heroTitle);
  const isWebDevelopmentPage = /web development/i.test(heroTitle);
  const isChatgptPage = /chatgpt/i.test(heroTitle);  const featuredImage = isSeoPage
    ? seoImage
    : isBrandingPage
      ? brandingImage
      : isPerformancePage
        ? performanceMarketingImage
        : isSmmPage
          ? socialMediaImage
          : isChatgptPage
            ? aiPoweredAdsImage
            : undefined;

  const hasSplitSuffix = Boolean(heroTagline && heroSuffix.includes(" "));
  const mainServiceTitle = hasSplitSuffix
    ? `${heroTitle} ${heroSuffix.split(" ").slice(0, -1).join(" ")}`
    : heroTitle;
  const locationPrefix = hasSplitSuffix
    ? heroSuffix.split(" ").slice(-1)[0]
    : heroSuffix;

  return <>
    <Header />
    <main className="tn-service-page">
      {isChatgptPage ? (
        <section className="bm-hero-section-contact tn-service-hero tn-service-hero--chatgpt">
          <FadeIn delay={0.1}><div className="bm-hero-badge"><span className="bm-hero-badge__icon"><FaBolt size={19} color="black" /></span><p className="bm-hero-badge__text">Brand Mindz — Tirunelveli</p></div></FadeIn>
          <FadeIn delay={0.2}>
            <h1 className="bm-hero-title bm-tvl-hero-title">
              <span className="bm-hero-title-line">
                <span className="text-black">The Future of Advertising Is</span>
                <span className="text-grey"> AI-Powered.</span>
              </span>
              <span className="bm-hero-title-line">
                <span className="text-black">Is Your</span>
                <span className="text-yellow">Brand Ready?</span>
              </span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="bm-hero-description">
              We help businesses explore emerging AI advertising opportunities, conversational discovery and strategies for building visibility in the next generation of digital experiences.
            </p>
          </FadeIn>
          <FadeIn delay={0.38}><div className="bm-hero-action bm-tvl-hero-action"><Link href="/contact" className="bm-hero-btn"><span className="bm-hero-btn__icon"><FiChevronRight /></span><span className="bm-hero-btn__text">Talk to a <strong>Growth Specialist</strong></span></Link></div></FadeIn>
          <div className="bm-tvl-hero-logos"><LogoNewsTicker /></div>
        </section>
      ) : (
        <section className={`bm-hero-section-contact tn-service-hero${heroHeading ? " tn-service-hero--homepage-type" : ""}`}>
          <FadeIn delay={0.1}><div className="bm-hero-badge"><span className="bm-hero-badge__icon"><FaBolt size={19} color="black" /></span><p className="bm-hero-badge__text">Brand Mindz — Tirunelveli</p></div></FadeIn>
          <FadeIn delay={0.2}>
            {heroHeading ? (
              <h1 className={`bm-hero-title tn-service-hero-title${isWebDevelopmentPage ? " tn-service-hero-title--web-development" : ""}`}>
                <span className="text-black">{heroHeading.black}</span>
                <span className="text-grey">{heroHeading.grey}</span>
                <span className="text-yellow">{heroHeading.yellow}</span>
              </h1>
            ) : (
              <h1 className={`bm-hero-title tn-service-hero-title${heroTagline ? " tn-service-hero-title--with-tagline" : ""}`}><span className="tn-service-hero-title__service text-black">{mainServiceTitle}</span><span className="tn-service-hero-title__location"><span className="text-grey">{locationPrefix}</span>{" "}<span className="text-yellow">Tirunelveli</span></span></h1>
            )}
          </FadeIn>
          {heroDescription ? (
            <FadeIn delay={0.3}><p className={`bm-hero-description${isSmmPage ? " tn-service-hero-description--smm" : ""}${isPerformancePage ? " tn-service-hero-description--performance" : ""}`}>{heroDescription}</p></FadeIn>
          ) : heroTagline ? (
            <FadeIn delay={0.28}><p className="tn-service-hero-tagline"><span className="text-grey">{heroTagline.beforeHighlight}</span>{" "}<span className="text-yellow">{heroTagline.highlight}</span></p></FadeIn>
          ) : null}
          <FadeIn delay={0.35}><div className="bm-hero-action bm-tvl-hero-action"><Link href="/contact" className={`bm-hero-btn${isSmmPage ? " tn-smm-hero-cta" : ""}`}><span className="bm-hero-btn__icon"><FiChevronRight /></span><span className="bm-hero-btn__text">{isPerformancePage || isWebDevelopmentPage || isSmmPage ? "Talk\u00a0to\u00a0a " : "Talk to a "}<strong>{heroTitle} Specialist</strong></span></Link></div></FadeIn>
          <div className="bm-tvl-hero-logos"><LogoNewsTicker /></div>
        </section>
      )}

      <section className={`tn-service-intro${isBrandingPage ? " tn-service-intro--branding" : ""}${isSmmPage ? " tn-service-intro--smm" : ""}${isSeoPage ? " tn-service-intro--seo" : ""}${isPerformancePage ? " tn-service-intro--performance" : ""}${isChatgptPage ? " tn-service-intro--chatgpt" : ""}`}>
        <FadeIn direction="up">
          <div className="tn-service-intro__panel">
            <div className="tn-service-intro__headline">
              <span className="tn-service-intro__eyebrow">{heroTitle}</span>
              {isSmmPage ? (
                <h2>
                  Don&apos;t Just Post.<br />
                  Build a Presence <span className="text-yellow">That Works.</span>
                </h2>
              ) : (
                <h2>{introTitle}</h2>
              )}
              {isSeoPage && <SeoDashboardIllustration />}
              <div className="tn-service-intro__signals" aria-hidden="true">
                <span>Strategy-led</span><span>Built for growth</span>
              </div>
              {isSmmPage && (
                <>
                  <div className="tn-service-intro__media">
                    <Image
                      src={socialMediaImage}
                      alt={`${heroTitle} in Tirunelveli`}
                      className="tn-service-intro__img"
                      sizes="(max-width: 900px) 100vw, 480px"
                      priority={false}
                    />
                  </div>
                  <div className="tn-smm-benefits" aria-label="Key benefits">
                    <div className="tn-smm-benefit">
                      <span className="tn-smm-benefit__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
                      </span>
                      <span className="tn-smm-benefit__label">Increase<br />Brand Awareness</span>
                    </div>
                    <span className="tn-smm-benefit__divider" aria-hidden="true" />
                    <div className="tn-smm-benefit">
                      <span className="tn-smm-benefit__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                      </span>
                      <span className="tn-smm-benefit__label">Build<br />Engagement</span>
                    </div>
                    <span className="tn-smm-benefit__divider" aria-hidden="true" />
                    <div className="tn-smm-benefit">
                      <span className="tn-smm-benefit__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                      </span>
                      <span className="tn-smm-benefit__label">Drive<br />Traffic</span>
                    </div>
                    <span className="tn-smm-benefit__divider" aria-hidden="true" />
                    <div className="tn-smm-benefit">
                      <span className="tn-smm-benefit__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.85a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z" /></svg>
                      </span>
                      <span className="tn-smm-benefit__label">Get<br />More Leads</span>
                    </div>
                  </div>
                </>
              )}
              {isChatgptPage && introCopy.length > 2 && (
                <div className="tn-service-intro__copy tn-service-intro__headline-copy">
                  {introCopy.slice(0, 2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              )}
            </div>
            <div className="tn-service-intro__content">
              <p className="tn-service-intro__label">Brand Mindz Global · Tirunelveli</p>
              <div className="tn-service-intro__copy">
                {isSmmPage ? (
                  <>
                    <p key={introCopy[0]}>{introCopy[0]}</p>
                    {introCopy[1] && (
                      <div className="tn-smm-info-card" aria-label="Key insight">
                        <span className="tn-smm-info-card__icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 18h6" />
                            <path d="M10 22h4" />
                            <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
                          </svg>
                        </span>
                        <p>
                          That is why social media management is about <strong className="text-yellow">much more</strong> than simply publishing posts.
                        </p>
                      </div>
                    )}
                    {introCopy.slice(2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </>
                ) : (
                  (isChatgptPage && introCopy.length > 2 ? introCopy.slice(2) : introCopy).map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                )}
              </div>
              <Link href="/contact" className="tn-service-intro__cta">
                <span>{introCta?.replace(/[\[\]]/g, "").trim() || "Talk to a Growth Specialist"}</span>
                <span className="tn-service-intro__cta-icon" aria-hidden="true">
                  <FiChevronRight />
                </span>
              </Link>
            </div>
            <span className="tn-service-intro__glow tn-service-intro__glow--one" aria-hidden="true" />
            <span className="tn-service-intro__glow tn-service-intro__glow--two" aria-hidden="true" />
          </div>
        </FadeIn>
      </section>

      {serviceSection && <section className="bm-tvl-section tn-service-offerings-section"><FadeIn direction="up"><div className="bm-tvl-section-header"><span className="bm-tvl-badge">What We Offer</span><h2 className="bm-tvl-title">{serviceSection.title}</h2>{serviceSection.paragraphs.map((paragraph) => <p className="bm-tvl-desc" key={paragraph}>{paragraph}</p>)}</div></FadeIn><DetailCards details={serviceSection.details} variant="service" /></section>}

      {whySection && (
        isSmmPage ? (
          <section className="tn-service-why-smm">
            <div className="tn-service-why-smm__inner">
              <FadeIn direction="up">
                <div className="tn-why-smm-header">
                  <div className="tn-why-smm-badge-row">
                    <span className="tn-why-smm-line" aria-hidden="true" />
                    <span className="tn-why-smm-badge">Our Advantage</span>
                    <span className="tn-why-smm-line" aria-hidden="true" />
                  </div>
                  <h2 className="tn-why-smm-title">
                    Why Choose Brand Mindz Global for<br />
                    Social Media <span className="text-yellow">Management?</span>
                  </h2>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.15}>
                <div className="tn-why-smm-content-grid">
                  <div className="tn-why-smm-col tn-why-smm-col--left">
                    {whySection.paragraphs.slice(0, 2).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="tn-why-smm-divider" aria-hidden="true">
                    <span className="tn-why-smm-divider__line" />
                    <span className="tn-why-smm-divider__accent" />
                    <span className="tn-why-smm-divider__line" />
                  </div>

                  <div className="tn-why-smm-col tn-why-smm-col--right">
                    {whySection.paragraphs.slice(2).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </FadeIn>



              {whySection.details && whySection.details.length > 0 && (
                <FadeIn direction="up" delay={0.35}>
                  <div className="tn-why-smm-large-cards">
                    <DetailCards details={whySection.details} variant="why" />
                  </div>
                </FadeIn>
              )}
            </div>
          </section>
        ) : (
          <section className="bm-tvl-section--grey">
            <div className="bm-tvl-inner">
              <FadeIn direction="up">
                <div className="bm-tvl-section-header bm-tvl-section-header--center">
                  <span className="bm-tvl-badge">Our Advantage</span>
                  <h2 className="bm-tvl-title">{whySection.title}</h2>
                  {whySection.paragraphs.map((paragraph) => (
                    <p className="bm-tvl-desc tn-service-centered-desc" key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </FadeIn>
              <DetailCards details={whySection.details} variant="why" />
            </div>
          </section>
        )
      )}

      {articleSections.map((section, index) => {
        const isFaq = /frequently asked/i.test(section.title);

        if (isFaq) {
          return <Faq
            key={section.title}
            items={section.details.map((detail) => ({
              question: detail.title,
              answer: detail.paragraphs.join("\n\n"),
            }))}
            subtitle="Frequently Asked Questions"
          />;
        }

        const isFirstEditorial = index === 0;
        const isRankingsSection = /better google rankings|what can a strong brand|social media management vs|who can benefit|how long does social media|build a brand people/i.test(section.title);
        const isSmmReadySection = isSmmPage && /ready to build a social media presence/i.test(section.title);

        if (isSmmReadySection) {
          const bannerText = section.paragraphs[0];
          const introText = section.paragraphs[1];
          const point1Text = section.paragraphs[2];
          const point2Text = section.paragraphs[3];
          const point3Text = section.paragraphs[4];

          return (
            <section className="tn-service-ready-smm-section" key={section.title}>
              <FadeIn direction="up">
                <div className="tn-ready-smm-container">
                  {/* TOP: TWO COLUMNS */}
                  <div className="tn-ready-smm-top">
                    {/* Left Column */}
                    <div className="tn-ready-smm-left">
                      <span className="tn-ready-smm-accent-bar" aria-hidden="true" />
                      <div className="tn-ready-smm-badge-row">
                        <span className="tn-ready-smm-badge">Brand Mindz Global</span>
                      </div>

                      <h2 className="tn-ready-smm-title">
                        Ready to Build a<br />
                        <span className="text-yellow">Social Media Presence</span><br />
                        That Works?
                      </h2>

                      <span className="tn-ready-smm-underline" aria-hidden="true" />

                      <p className="tn-ready-smm-subtitle">
                        Let&apos;s turn your social media into a powerful platform for growth, engagement, and success.
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="tn-ready-smm-divider" aria-hidden="true" />

                    {/* Right Column */}
                    <div className="tn-ready-smm-right">
                      {introText && (
                        <p className="tn-ready-smm-intro">{introText}</p>
                      )}

                      <div className="tn-ready-smm-rows">
                        {point1Text && (
                          <div className="tn-ready-smm-row">
                            <div className="tn-ready-smm-row__icon" aria-hidden="true">
                              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="20" x2="18" y2="10" />
                                <line x1="12" y1="20" x2="12" y2="4" />
                                <line x1="6" y1="20" x2="6" y2="14" />
                                <polyline points="4 8 10 2 16 6 22 2" />
                                <polyline points="18 2 22 2 22 6" />
                              </svg>
                            </div>
                            <div className="tn-ready-smm-row__content">
                              <h3 className="tn-ready-smm-row__title">Review Your Existing Presence</h3>
                              <p className="tn-ready-smm-row__desc">{point1Text}</p>
                            </div>
                          </div>
                        )}

                        <div className="tn-ready-smm-row-divider" aria-hidden="true" />

                        {point2Text && (
                          <div className="tn-ready-smm-row">
                            <div className="tn-ready-smm-row__icon" aria-hidden="true">
                              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="16 3 21 3 21 8" />
                                <line x1="4" y1="20" x2="21" y2="3" />
                                <polyline points="21 16 21 21 16 21" />
                                <line x1="15" y1="15" x2="21" y2="21" />
                                <line x1="4" y1="4" x2="9" y2="9" />
                              </svg>
                            </div>
                            <div className="tn-ready-smm-row__content">
                              <h3 className="tn-ready-smm-row__title">Avoid Random Posts</h3>
                              <p className="tn-ready-smm-row__desc">{point2Text}</p>
                            </div>
                          </div>
                        )}

                        <div className="tn-ready-smm-row-divider" aria-hidden="true" />

                        {point3Text && (
                          <div className="tn-ready-smm-row">
                            <div className="tn-ready-smm-row__icon" aria-hidden="true">
                              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <circle cx="12" cy="12" r="6" />
                                <circle cx="12" cy="12" r="2" />
                              </svg>
                            </div>
                            <div className="tn-ready-smm-row__content">
                              <h3 className="tn-ready-smm-row__title">Get a Clear Strategy</h3>
                              <p className="tn-ready-smm-row__desc">{point3Text}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM BANNER */}
                  {bannerText && (
                    <div className="tn-ready-smm-banner">
                      <div className="tn-ready-smm-banner__left">
                        <span className="tn-ready-smm-banner__icon" aria-hidden="true">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                        </span>
                        <div className="tn-ready-smm-banner__divider" aria-hidden="true" />
                        <p className="tn-ready-smm-banner__text">
                          If your business has an Instagram or Facebook page that isn&apos;t getting the attention you expected,{" "}
                          <strong>you don&apos;t necessarily need to start from scratch.</strong>
                        </p>
                      </div>

                      <Link href="/contact" className="tn-ready-smm-cta-btn">
                        <span>Let&apos;s Grow Together</span>
                        <span className="tn-ready-smm-cta-btn__icon" aria-hidden="true">
                          <FiChevronRight />
                        </span>
                      </Link>
                    </div>
                  )}
                </div>
              </FadeIn>
            </section>
          );
        }

        const isCtaSection = /ready to build|ready to grow|book a free|build a brand for|build a brand your/i.test(section.title) || (/ready to/i.test(section.title) && !/build a brand people/i.test(section.title));

        if (isCtaSection) {
          const { introParagraphs, ctaText, phone, email, officeText } = parseCtaSection(section.paragraphs);

          return (
            <section className="bm-tvl-section tn-service-editorial tn-service-editorial--cta" key={section.title}>
              <div className="tn-service-editorial__upper">
                <FadeIn className="tn-service-editorial__heading" direction="up">
                  <div className="bm-tvl-section-header">
                    <span className="bm-tvl-badge">Brand Mindz Global</span>
                    <h2 className="bm-tvl-title">{section.title}</h2>
                  </div>
                </FadeIn>
                <div className="tn-service-editorial__upper-copy">
                  {introParagraphs.map((paragraph) => (
                    <p className="bm-tvl-desc" key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {(ctaText || phone || email || officeText) && (
                <div className="tn-service-editorial__lower">
                  <div className="tn-service-editorial__lower-main">
                    {ctaText && (
                      <Link href="/contact" className="tn-service-cta-btn">
                        <span>{ctaText}</span>
                        <FiChevronRight className="tn-service-cta-btn__icon" />
                      </Link>
                    )}
                    {(phone || email) && (
                      <div className="tn-service-cta-contacts">
                        {phone && (
                          <a href={`tel:${phone.replace(/\s+/g, "")}`} className="tn-service-contact-pill">
                            <span className="tn-service-contact-pill__icon">📞</span>
                            <span className="tn-service-contact-pill__label">For Sales:</span>
                            <span className="tn-service-contact-pill__val">{phone}</span>
                          </a>
                        )}
                        {email && (
                          <a href={`mailto:${email}`} className="tn-service-contact-pill">
                            <span className="tn-service-contact-pill__icon">✉️</span>
                            <span className="tn-service-contact-pill__label">Email:</span>
                            <span className="tn-service-contact-pill__val">{email}</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                  {officeText && (
                    <p className="tn-service-cta-offices">{officeText}</p>
                  )}
                </div>
              )}
            </section>
          );
        }

        const isSmmWhatSection = isSmmPage && /what can social media management/i.test(section.title);

        if (isSmmWhatSection) {
          const point1 = section.paragraphs[0];
          const point2 = section.paragraphs[1];
          const point3 = section.paragraphs[2];
          const card1Text = section.paragraphs[3];
          const card2Text = section.paragraphs[4];

          return (
            <section className="tn-service-what-smm-section" key={section.title}>
              <FadeIn direction="up">
                <div className="tn-what-smm-container">
                  <div className="tn-what-smm-top">
                    <div className="tn-what-smm-left">
                      <div className="tn-what-smm-badge-row">
                        <span className="tn-what-smm-badge">
                          <span className="text-yellow">Brand</span> Mindz Global
                        </span>
                        <span className="tn-what-smm-badge-line" aria-hidden="true" />
                      </div>

                      <h2 className="tn-what-smm-title">
                        What Can Social<br />
                        Media Management<br />
                        Do for <span className="text-yellow">Your Business?</span>
                      </h2>

                      <p className="tn-what-smm-subtitle">
                        Turn your social media presence into a powerful growth engine with strategic content and engagement.
                      </p>

                      <span className="tn-what-smm-underline" aria-hidden="true" />
                    </div>

                    <div className="tn-what-smm-divider" aria-hidden="true" />

                    <div className="tn-what-smm-right">
                      {point1 && (
                        <div className="tn-what-smm-point">
                          <div className="tn-what-smm-point__icon" aria-hidden="true">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="18" y1="20" x2="18" y2="10" />
                              <line x1="12" y1="20" x2="12" y2="4" />
                              <line x1="6" y1="20" x2="6" y2="14" />
                              <polyline points="4 8 10 2 16 6 22 2" />
                              <polyline points="18 2 22 2 22 6" />
                            </svg>
                          </div>
                          <p className="tn-what-smm-point__text">{point1}</p>
                        </div>
                      )}

                      {point2 && (
                        <div className="tn-what-smm-point">
                          <div className="tn-what-smm-point__icon" aria-hidden="true">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="2" y="3" width="20" height="14" rx="2" />
                              <polygon points="10 7 15 10 10 13" fill="currentColor" stroke="none" />
                              <line x1="8" y1="21" x2="16" y2="21" />
                              <line x1="12" y1="17" x2="12" y2="21" />
                            </svg>
                          </div>
                          <p className="tn-what-smm-point__text">{point2}</p>
                        </div>
                      )}

                      {point3 && (
                        <div className="tn-what-smm-point">
                          <div className="tn-what-smm-point__icon" aria-hidden="true">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                              <circle cx="9" cy="7" r="4" />
                              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                          </div>
                          <p className="tn-what-smm-point__text">{point3}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="tn-what-smm-bottom">
                    {card1Text && (
                      <article className="tn-what-smm-card">
                        <span className="tn-what-smm-card__accent" aria-hidden="true" />
                        <p className="tn-what-smm-card__text">{card1Text}</p>
                      </article>
                    )}

                    {card2Text && (
                      <article className="tn-what-smm-card">
                        <span className="tn-what-smm-card__accent" aria-hidden="true" />
                        <p className="tn-what-smm-card__text">{card2Text}</p>
                      </article>
                    )}
                  </div>
                </div>
              </FadeIn>
            </section>
          );
        }

        const isSmmVsSection = isSmmPage && /social media management vs/i.test(section.title);

        if (isSmmVsSection) {
          const subtitle = section.paragraphs[0];
          const card1Heading = section.paragraphs[1];
          const card1Quote = section.paragraphs[2];
          const card2Heading = section.paragraphs[3];
          const card2Quote = section.paragraphs[4];
          const bottomParagraphs = section.paragraphs.slice(5);

          return (
            <section className="tn-service-vs-smm-section" key={section.title}>
              <FadeIn direction="up">
                <div className="tn-vs-smm-container">
                  <div className="tn-vs-smm-header">
                    <span className="tn-vs-smm-accent-bar" aria-hidden="true" />
                    <div className="tn-vs-smm-badge-row">
                      <span className="tn-vs-smm-badge">Brand Mindz Global</span>
                    </div>
                    <h2 className="tn-vs-smm-title">{section.title}</h2>
                    {subtitle && <p className="tn-vs-smm-subtitle">{subtitle}</p>}
                  </div>

                  <div className="tn-vs-smm-cards-grid">
                    <div className="tn-vs-smm-card">
                      <div className="tn-vs-smm-card__icon" aria-hidden="true">
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </div>
                      <div className="tn-vs-smm-card__content">
                        <h3 className="tn-vs-smm-card__title">{card1Heading}</h3>
                        <p className="tn-vs-smm-card__quote">{card1Quote}</p>
                      </div>
                    </div>

                    <div className="tn-vs-smm-card">
                      <div className="tn-vs-smm-card__icon" aria-hidden="true">
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <path d="m4.93 19.07 4.24-4.24" />
                          <circle cx="12" cy="12" r="6" />
                          <circle cx="12" cy="12" r="2" />
                        </svg>
                      </div>
                      <div className="tn-vs-smm-card__content">
                        <h3 className="tn-vs-smm-card__title">{card2Heading}</h3>
                        <p className="tn-vs-smm-card__quote">{card2Quote}</p>
                      </div>
                    </div>
                  </div>

                  <div className="tn-vs-smm-bottom">
                    {bottomParagraphs.map((para) => (
                      <p className="tn-vs-smm-paragraph" key={para}>{para}</p>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </section>
          );
        }

        const isTwoZoneSection = /what can (performance marketing|social media management) do for your business/i.test(section.title);

        if (isTwoZoneSection) {
          const upperCopy = section.paragraphs.slice(0, 3);
          const lowerCopyCol1 = section.paragraphs.slice(3, 4);
          const lowerCopyCol2 = section.paragraphs.slice(4);

          return (
            <section className="bm-tvl-section tn-service-editorial tn-service-editorial--two-zone" key={section.title}>
              <div className="tn-service-editorial__upper">
                <FadeIn className="tn-service-editorial__heading" direction="up">
                  <div className="bm-tvl-section-header">
                    <span className="bm-tvl-badge">Brand Mindz Global</span>
                    <h2 className="bm-tvl-title">{section.title}</h2>
                  </div>
                </FadeIn>
                <div className="tn-service-editorial__upper-copy">
                  {upperCopy.map((paragraph) => (
                    <p className="bm-tvl-desc" key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="tn-service-editorial__lower">
                <div className="tn-service-editorial__lower-grid">
                  <div className="tn-service-editorial__lower-col">
                    {lowerCopyCol1.map((paragraph) => (
                      <p className="bm-tvl-desc" key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="tn-service-editorial__lower-col">
                    {lowerCopyCol2.map((paragraph) => (
                      <p className="bm-tvl-desc" key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        }

        const isFeaturedEditorial = isFirstEditorial && Boolean(featuredImage);
        const isSeoFirstEditorial = isSeoPage && isFirstEditorial;
        const isBrandingFirstEditorial = isBrandingPage && isFirstEditorial;
        const isPerformanceFirstEditorial = isPerformancePage && isFirstEditorial;
        const isSmmFirstEditorial = isSmmPage && isFirstEditorial;
        const isSeoRankingsSection = isSeoPage && /better google rankings/i.test(section.title);
        const isChatgptFirstEditorial = isChatgptPage && isFirstEditorial;
        const isAiRightSection = /is ai advertising right/i.test(section.title);
        const isWebDevGoodWebsiteSection = isWebDevelopmentPage && /why your business needs a good website/i.test(section.title);

        if (isAiRightSection) {
          return (
            <section className="bm-tvl-section tn-service-editorial tn-service-editorial--balanced" key={section.title}>
              <FadeIn className="tn-service-editorial__heading" direction="up">
                <div className="bm-tvl-section-header">
                  <span className="bm-tvl-badge">Brand Mindz Global</span>
                  <h2 className="bm-tvl-title">{section.title}</h2>
                </div>
              </FadeIn>
              <div className="tn-service-balance-grid">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <article className="tn-service-detail-card tn-service-balance-card" key={pIdx}>
                    <p className="bm-tvl-desc">{paragraph}</p>
                  </article>
                ))}
              </div>
            </section>
          );
        }

        if (isWebDevGoodWebsiteSection) {
          const [p0, p1, p2, p3, p4] = section.paragraphs;
          const benefitItems = [
            {
              key: "reach",
              heading: "Reach More Customers",
              desc: p0,
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              ),
            },
            {
              key: "showcase",
              heading: "Showcase Your Business",
              desc: p1,
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              ),
            },
            {
              key: "accessible",
              heading: "Stay Accessible",
              desc: p2,
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
                </svg>
              ),
            },
            {
              key: "credibility",
              heading: "Build Credibility",
              desc: p3,
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m11 17 2 2a1 1 0 0 0 1.4 0l4.3-4.3a1 1 0 0 0 0-1.4l-2-2a1 1 0 0 0-1.4 0l-1.3 1.3" />
                  <path d="m13 7-2-2a1 1 0 0 0-1.4 0L5.3 9.3a1 1 0 0 0 0 1.4l2 2a1 1 0 0 0 1.4 0l1.3-1.3" />
                  <path d="m2 14 6 6" />
                  <path d="m22 10-6-6" />
                </svg>
              ),
            },
            {
              key: "touch",
              heading: "Get In Touch",
              desc: p4,
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              ),
            },
          ];
          const bottomBenefits = [
            {
              key: "grow",
              label: "Grow Your\nBusiness",
              icon: (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              ),
            },
            {
              key: "trust",
              label: "Build Trust",
              icon: (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              ),
            },
            {
              key: "attract",
              label: "Attract More\nCustomers",
              icon: (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              ),
            },
            {
              key: "goals",
              label: "Achieve Your Goals",
              icon: (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              ),
            },
          ];
          return (
            <section className="tn-webdev-why-section" key={section.title}>
              <FadeIn direction="up">
                <div className="tn-webdev-why-container">
                  {/* TOP TWO-COLUMN LAYOUT */}
                  <div className="tn-webdev-why-top">
                    {/* LEFT COLUMN */}
                    <div className="tn-webdev-why-left">
                      <div className="tn-webdev-why-brand-label">
                        <span className="tn-webdev-why-brand-dot" aria-hidden="true" />
                        <span>Brand Mindz Global</span>
                      </div>
                      <h2 className="tn-webdev-why-heading">
                        Why Your Business<br />
                        Needs a{" "}
                        <span className="tn-webdev-why-heading--yellow">
                          Good Website
                          <svg className="tn-webdev-why-heading-underline" viewBox="0 0 200 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path d="M4 10C50 14 150 14 196 6" stroke="var(--bm-yellow, #ffdb00)" strokeWidth="4.5" strokeLinecap="round" />
                          </svg>
                        </span>
                      </h2>
                      <span className="tn-webdev-why-accent-bar" aria-hidden="true" />
                      <p className="tn-webdev-why-para">
                        A professional website is more than just an online presence — it&apos;s a powerful tool to grow your business, reach more customers, and build credibility in today&apos;s digital world.
                      </p>
                      <div className="tn-webdev-why-image-wrap">
                        <Image
                          src={webdevWhyLaptopImage}
                          alt="Why Your Business Needs a Good Website — Brand Mindz Global Web Development Tirunelveli"
                          className="tn-webdev-why-image"
                          sizes="(max-width: 900px) 100vw, 480px"
                          priority={false}
                        />
                      </div>
                    </div>

                    {/* RIGHT COLUMN — 5 benefit items */}
                    <div className="tn-webdev-why-right">
                      {benefitItems.map((item) => (
                        <div className="tn-webdev-why-item" key={item.key}>
                          <div className="tn-webdev-why-item__icon" aria-hidden="true">
                            {item.icon}
                          </div>
                          <div className="tn-webdev-why-item__content">
                            <h3 className="tn-webdev-why-item__heading">{item.heading}</h3>
                            {item.desc && <p className="tn-webdev-why-item__desc">{item.desc}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* BOTTOM ROW — 4 benefits + CTA */}
                  <div className="tn-webdev-why-bottom">
                    <div className="tn-webdev-why-bottom-benefits">
                      {bottomBenefits.map((benefit, idx) => (
                        <div className="tn-webdev-why-benefit-wrap" key={benefit.key}>
                          {idx > 0 && <span className="tn-webdev-why-benefit-divider" aria-hidden="true" />}
                          <div className="tn-webdev-why-benefit">
                            <span className="tn-webdev-why-benefit__icon" aria-hidden="true">
                              {benefit.icon}
                            </span>
                            <span className="tn-webdev-why-benefit__label">
                              {benefit.label.split("\n").map((line, i) => (
                                <span key={i}>{line}{i === 0 && benefit.label.includes("\n") ? <br /> : ""}</span>
                              ))}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Link href="/contact" className="tn-webdev-why-cta">
                      <span>Get Started Today</span>
                      <span className="tn-webdev-why-cta__icon" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </FadeIn>
            </section>
          );
        }

        if (isSeoRankingsSection) {
          return (
            <section className="bm-tvl-section tn-service-editorial tn-service-editorial--seo-rankings" key={section.title}>
              <FadeIn className="tn-service-editorial__heading" direction="up">
                <div className="bm-tvl-section-header">
                  <div className="tn-seo-rankings-badge">
                    <span className="tn-seo-rankings-badge__bar" aria-hidden="true" />
                    <span>Brand Mindz Global</span>
                  </div>
                  <h2 className="bm-tvl-title">{section.title}</h2>
                  <div className="tn-seo-rankings-underline" aria-hidden="true" />
                </div>

                <div className="tn-seo-rankings-illustration" aria-hidden="true">
                  <div className="tn-seo-rankings-rays">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <line x1="14" y1="2" x2="14" y2="9" stroke="#ffcc00" strokeWidth="3" strokeLinecap="round" />
                      <line x1="4" y1="8" x2="9" y2="13" stroke="#ffcc00" strokeWidth="3" strokeLinecap="round" />
                      <line x1="24" y1="8" x2="19" y2="13" stroke="#ffcc00" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div className="tn-seo-rankings-card">
                    <div className="tn-seo-rankings-searchbar">
                      <div className="tn-seo-rankings-searchbar__left">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <span className="tn-seo-rankings-searchbar__query">Your business or service</span>
                      </div>
                      <div className="tn-seo-rankings-searchbar__btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                      </div>
                    </div>

                    <div className="tn-seo-rankings-row">
                      <span className="tn-seo-rankings-pill tn-seo-rankings-pill--gold">#1</span>
                      <div className="tn-seo-rankings-lines">
                        <div className="tn-seo-rankings-bar tn-seo-rankings-bar--dark" />
                        <div className="tn-seo-rankings-bar tn-seo-rankings-bar--light" />
                      </div>
                    </div>

                    <div className="tn-seo-rankings-row">
                      <span className="tn-seo-rankings-pill tn-seo-rankings-pill--grey">#2</span>
                      <div className="tn-seo-rankings-lines">
                        <div className="tn-seo-rankings-bar tn-seo-rankings-bar--grey" />
                        <div className="tn-seo-rankings-bar tn-seo-rankings-bar--light" />
                      </div>
                    </div>

                    <div className="tn-seo-rankings-row">
                      <span className="tn-seo-rankings-pill tn-seo-rankings-pill--grey">#3</span>
                      <div className="tn-seo-rankings-lines">
                        <div className="tn-seo-rankings-bar tn-seo-rankings-bar--grey" />
                        <div className="tn-seo-rankings-bar tn-seo-rankings-bar--light-short" />
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <div className="tn-service-editorial__body">
                <div className="tn-seo-rankings-item">
                  <p className="bm-tvl-desc">{section.paragraphs[0] || "Think about the last time you searched Google for a product or service."}</p>
                </div>

                <div className="tn-seo-rankings-item">
                  <p className="bm-tvl-desc">{section.paragraphs[1] || "Did you normally check the second or third page?"}</p>
                  <p className="bm-tvl-desc">{section.paragraphs[2] || "Probably not."}</p>
                </div>

                <div className="tn-seo-rankings-item">
                  <p className="bm-tvl-desc">
                    <strong>Most people start with the businesses they see on the first page.</strong>{" "}
                    {section.paragraphs[3] ? section.paragraphs[3].replace(/^Most people start with the businesses they see on the first page\.\s*/i, "") : "Being visible there can make a big difference to the number of people visiting your website, calling your business, or sending an enquiry."}
                  </p>
                </div>

                <div className="tn-seo-rankings-item">
                  <p className="bm-tvl-desc">
                    <strong>{section.paragraphs[4] || "SEO helps you build that visibility over time."}</strong>
                  </p>
                </div>

                <div className="tn-seo-rankings-item">
                  <p className="bm-tvl-desc">
                    <strong>Unlike paid advertising</strong>,{" "}
                    {section.paragraphs[5] ? section.paragraphs[5].replace(/^Unlike paid advertising,?\s*/i, "") : "where traffic generally stops when you stop spending, a well-optimised website can continue attracting organic traffic as your rankings grow."}
                  </p>
                </div>

                <div className="tn-seo-rankings-conclusion">
                  <div className="tn-seo-rankings-conclusion__icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                      <polyline points="17 6 23 6 23 12" />
                    </svg>
                  </div>
                  <div className="tn-seo-rankings-conclusion__divider" aria-hidden="true" />
                  <p className="tn-seo-rankings-conclusion__text">
                    {section.paragraphs[6] || "That's why we see SEO as a long-term investment for your business."}
                  </p>
                </div>
              </div>
            </section>
          );
        }

        return <section className={`bm-tvl-section tn-service-editorial${isRankingsSection ? " tn-service-editorial--rankings" : ""}${isFeaturedEditorial ? " tn-service-editorial--with-image" : ""}${isSeoFirstEditorial ? " tn-service-editorial--seo" : ""}${isBrandingFirstEditorial ? " tn-service-editorial--branding-why" : ""}${isPerformanceFirstEditorial ? " tn-service-editorial--performance-why" : ""}${isSmmFirstEditorial ? " tn-service-editorial--smm-why" : ""}${isChatgptFirstEditorial ? " tn-service-editorial--chatgpt" : ""}${isSmmPage ? " tn-service-editorial--smm" : ""}`} key={section.title}>
          <FadeIn className="tn-service-editorial__heading" direction="up">
            <div className="bm-tvl-section-header">
              {(isSeoFirstEditorial || isBrandingFirstEditorial || isPerformanceFirstEditorial || isSmmFirstEditorial) && <div className="tn-service-editorial__top-accent" aria-hidden="true" />}
              <span className="bm-tvl-badge">Brand Mindz Global</span>
              <h2 className="bm-tvl-title">{section.title}</h2>
              {(isSeoFirstEditorial || isBrandingFirstEditorial || isPerformanceFirstEditorial || isSmmFirstEditorial) && (
                <div className="tn-service-editorial__heading-underline" aria-hidden="true">
                  <svg viewBox="0 0 170 14" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path d="M3 4C45 13 125 13 167 4" stroke="#ffcc00" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>
              )}
            </div>
            {isChatgptFirstEditorial && section.paragraphs.length > 0 && (
              <div className="tn-service-editorial__heading-copy">
                {section.paragraphs.map((paragraph) => (
                  <p className="bm-tvl-desc" key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}
            {isFirstEditorial && featuredImage && (
              <div className={`tn-service-editorial__media${isSeoPage ? " tn-service-editorial__media--seo" : ""}${isBrandingPage ? " tn-service-editorial__media--branding" : ""}${isPerformancePage ? " tn-service-editorial__media--performance-why" : ""}${isSmmPage ? " tn-service-editorial__media--smm-why" : ""}${isChatgptPage ? " tn-service-editorial__media--chatgpt" : ""}`}>
                <Image
                  src={featuredImage}
                  alt={`${heroTitle} in Tirunelveli`}
                  className="tn-service-editorial__img"
                  sizes="(max-width: 900px) 100vw, 420px"
                  priority={false}
                />
              </div>
            )}
          </FadeIn>
          <div className="tn-service-editorial__body">
            {!isChatgptFirstEditorial && section.paragraphs.map((paragraph, pIdx) => (
              <p
                className="bm-tvl-desc"
                key={paragraph}
              >
                {paragraph}
              </p>
            ))}
            {isChatgptFirstEditorial && section.details.length > 0 && (
              <article className="tn-service-detail-card tn-service-detail-card--inline tn-service-detail-card--inline-top">
                <h3>{section.details[0].title}</h3>
                {section.details[0].paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            )}
          </div>
          {!isChatgptFirstEditorial && section.details.length > 0 && (
            <div className={`tn-service-detail-grid${section.details.length === 1 ? " tn-service-detail-grid--single" : ""}`}>
              {section.details.map((detail) => (
                <article className="tn-service-detail-card" key={detail.title}>
                  <h3>{detail.title}</h3>
                  {detail.paragraphs.map((paragraph) => renderDetailParagraph(paragraph))}
                </article>
              ))}
            </div>
          )}
        </section>;
      })}

      <section className="tn-service-final-cta"><div className="tn-service-final-cta__inner"><p>Let&apos;s build what comes next.</p><h2>Ready to grow your business?</h2><Link href="/contact">Talk to a Growth Specialist <FiChevronRight /></Link></div></section>
    </main>
    <Footer />
  </>;
}

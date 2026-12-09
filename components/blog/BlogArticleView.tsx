"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import type { BlogPost } from "@/lib/blogs";
import { formatBlogDate } from "@/lib/blogs";
import {
  parseBlogContent,
  type BlogHeading,
  type ParsedBlogContent,
} from "@/lib/blog-content";

type TocItem = BlogHeading;

export default function BlogArticleView({ post }: { post: BlogPost }) {
  const [activeId, setActiveId] = useState<string>("");
  const [isMobileTocOpen, setIsMobileTocOpen] = useState<boolean>(false);
  const parsedContent = useMemo(
    () => parseBlogContent(post.content || ""),
    [post.content],
  );

  // Process the content into structured blocks
  const { toc } = useMemo(() => {
    if (parsedContent.isHtml) return { toc: parsedContent.headings };

    const rawBlocks = (post.content || "")
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .filter(Boolean);

    // Known H2 headings for exact matching (and general fallback for any post)
    const H2_TITLES = [
      "A Good Website Can Change the Way Customers See Your Business",
      "Looking for a Website Development Company in Nellai? Start With Your Business Goals",
      "What Kind of Website Does Your Business Actually Need?",
      "Your Website Should Work Just as Well on a Mobile Phone",
      "A Beautiful Website Is Good. A Website Customers Can Find Is Even Better.",
      "Why Businesses in Tirunelveli Should Invest in Their Online Presence",
      "Why Choose Brand Mindz for Web Development in Tirunelveli?",
      "How Much Does Website Development Cost in Tirunelveli?",
      "Frequently Asked Questions",
      "Let's Build a Website That Moves Your Business Forward",
    ];

    // Build TOC items
    const generatedToc: TocItem[] = [];
    let sectionCount = 0;

    // Check if raw blocks contain our known H2s
    rawBlocks.forEach((block) => {
      if (H2_TITLES.includes(block)) {
        sectionCount += 1;
        generatedToc.push({
          id: `section-${sectionCount}`,
          number: sectionCount,
          title: block,
        });
      }
    });

    // If no predefined headings matched (for other posts), infer headings
    if (generatedToc.length === 0) {
      rawBlocks.forEach((block) => {
        if (
          block.length < 80 &&
          !block.endsWith(".") &&
          !block.includes("\n") &&
          sectionCount < 12
        ) {
          sectionCount += 1;
          generatedToc.push({
            id: `section-${sectionCount}`,
            number: sectionCount,
            title: block,
          });
        }
      });
    }

    return { toc: generatedToc };
  }, [parsedContent, post.content]);

  // Set up intersection observer for active TOC item
  useEffect(() => {
    if (toc.length === 0) return;
    setActiveId(toc[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-100px 0px -65% 0px",
        threshold: 0,
      }
    );

    toc.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [toc]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveId(id);
    }
  };

  // Specific content renderer for "Your Business Deserves More Than a Website That Just Looks Good"
  const isWebDevPost =
    /website.*looks.*good/i.test(post.title || "") ||
    /how-the-right-website-helps-your-business-grow/i.test(post.slug || "");

  return (
    <div className="bm-article-wrapper">
      <div className="bm-article-container">
        {/* Article Header (Breadcrumb, Category, Title)
            Ordered 1st on mobile so natural hierarchy is preserved */}
        <header className="bm-article-header">
          <div className="bm-article-meta-bar">
            <Link href="/blog" className="bm-article-back-link">
              ← All insights
            </Link>
            <div className="bm-article-category-tag">
              <span>{post.category || "Web Development"}</span>
              {formatBlogDate(post) && (
                <>
                  <span className="bm-meta-sep">•</span>
                  <time>{formatBlogDate(post)}</time>
                </>
              )}
            </div>
          </div>

          <h1 className="bm-article-title">{post.title}</h1>
        </header>

        {/* "IN THIS ARTICLE" Sidebar
            Positioned as sticky left column on desktop;
            Ordered 2nd on mobile directly after article header */}
        <aside className="bm-article-sidebar">
          <div className="bm-toc-card">
            <div className="bm-toc-header-row">
              <h3 className="bm-toc-heading">IN THIS ARTICLE</h3>
              <button
                type="button"
                className="bm-toc-toggle-btn"
                onClick={() => setIsMobileTocOpen(!isMobileTocOpen)}
                aria-expanded={isMobileTocOpen}
                aria-label="Toggle Table of Contents"
              >
                <span>{isMobileTocOpen ? "Hide" : "Show"}</span>
                <span className="bm-toc-toggle-icon">{isMobileTocOpen ? "▲" : "▼"}</span>
              </button>
            </div>
            <nav className={`bm-toc-nav ${isMobileTocOpen ? "is-open" : "is-closed"}`} aria-label="Table of contents">
              <ul className="bm-toc-list">
                {toc.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id} className="bm-toc-item">
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => scrollToSection(e, item.id)}
                        className={`bm-toc-link ${isActive ? "active" : ""}`}
                      >
                        <span className={`bm-toc-number ${isActive ? "active" : ""}`}>
                          {item.number}
                        </span>
                        <span className="bm-toc-text">{item.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </aside>

        {/* Main Article Content
            Positioned in right column on desktop;
            Ordered 3rd on mobile following the table of contents */}
        <main className="bm-article-main">
          <div className="bm-article-body">
            {isWebDevPost ? (
              <WebDevArticleContent />
            ) : (
              <GenericArticleContent
                content={post.content || ""}
                toc={toc}
                parsedContent={parsedContent}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

/**
 * Exact article content renderer for "Your Business Deserves More Than a Website That Just Looks Good"
 * Contains every original heading, paragraph, bullet point, FAQ, and CTA verbatim without any modification.
 */
function WebDevArticleContent() {
  return (
    <>
      {/* Intro paragraphs */}
      <p>
        Imagine a customer searching online for a service your business offers.
        They find your competitors, visit their websites, compare their
        services, and send an enquiry. But your business never gets
        considered—not because your service is poor, but because your website
        doesn&apos;t tell your story properly.
      </p>

      <p>
        This is a common challenge for businesses trying to grow in today&apos;s
        digital world.
      </p>

      <p>
        A website is often the first impression people have of your business.
        Before calling you, visiting your office, or asking for a quotation,
        potential customers may want to know who you are, what you offer, and
        whether they can trust you.
      </p>

      <p>
        That&apos;s why choosing the right web development company in Tirunelveli
        matters. Your website should do more than display your company name and
        contact details. It should help customers understand your business,
        answer their questions, and make it easier for them to get in touch.
      </p>

      {/* Intro Callout Box */}
      <div className="bm-article-callout">
        <div className="bm-callout-icon" aria-hidden="true">
          ✦
        </div>
        <p className="bm-callout-text">
          At Brand Mindz, the goal is to help businesses build a professional
          online presence that reflects their work, communicates their value, and
          supports their growth.
        </p>
      </div>

      {/* Section 1 */}
      <section id="section-1" className="bm-article-section">
        <h2 className="bm-section-h2">
          A Good Website Can Change the Way Customers See Your Business
        </h2>

        <p>
          Think about the last time you searched online for a company. You
          probably looked at its website, checked the services it offered, and
          tried to understand whether it was the right choice.
        </p>

        <p>Your customers do the same thing.</p>

        <p>
          If your website is outdated, difficult to navigate, or unclear about
          your services, visitors may leave before discovering what makes your
          business different. On the other hand, a well-planned website gives
          people a reason to stay, explore, and contact you.
        </p>

        <p>
          For businesses in Tirunelveli and Nellai, a professional website can
          help communicate credibility to customers in the local market and
          beyond.
        </p>

        <p>
          Whether you run a construction company, manufacturing business,
          educational institution, retail store, or service-based business, your
          website should answer three simple questions:
        </p>

        {/* Question Bullets Box */}
        <div className="bm-article-callout bm-questions-callout">
          <div className="bm-callout-icon" aria-hidden="true">
            ✦
          </div>
          <div className="bm-callout-content">
            <ul className="bm-bullet-list">
              <li>What does your business do?</li>
              <li>Why should customers choose you?</li>
              <li>How can they contact you?</li>
            </ul>
            <p className="bm-callout-summary">
              When these answers are clear, your website becomes a more useful
              business tool.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section id="section-2" className="bm-article-section">
        <h2 className="bm-section-h2">
          Looking for a Website Development Company in Nellai? Start With Your
          Business Goals
        </h2>

        <p>Every business has a different reason for building a website.</p>

        <p>
          A new business may want to introduce its services to potential
          customers. An established company may need a website redesign because
          its current site no longer reflects the quality of its work. An online
          store may need a smoother shopping experience to help customers find
          and purchase products.
        </p>

        <p>There is no single website solution that works for everyone.</p>

        <p>
          At Brand Mindz, website planning should begin with understanding the
          business, its customers, and what the website needs to achieve. From
          there, the design, page structure, content, and features can be
          planned around those requirements.
        </p>

        <p>
          The result should be a website that feels relevant to your business
          instead of looking like another copy of the same template.
        </p>
      </section>

      {/* Section 3 */}
      <section id="section-3" className="bm-article-section">
        <h2 className="bm-section-h2">
          What Kind of Website Does Your Business Actually Need?
        </h2>

        <h3 className="bm-section-h3">Business Websites That Build Trust</h3>
        <p>
          If you provide professional services, your website should help
          visitors understand what you do without making them search through
          several pages.
        </p>
        <p>
          A clear homepage, well-organised service pages, an introduction to your
          company, and accessible contact details can make a real difference.
          Adding genuine project photographs, customer feedback, and examples of
          your work can also help visitors make informed decisions.
        </p>

        <h3 className="bm-section-h3">
          E-Commerce Websites That Make Shopping Easier
        </h3>
        <p>
          Selling products online involves more than uploading product
          photographs.
        </p>
        <p>
          Customers need clear descriptions, useful product categories,
          straightforward navigation, and a convenient checkout process.
          Depending on your business, you may also need payment gateway
          integration, inventory management, shipping options, and order
          tracking.
        </p>
        <p>
          A carefully planned e-commerce website helps customers move from
          browsing to purchasing with fewer unnecessary steps.
        </p>

        <h3 className="bm-section-h3">
          Custom Websites Built Around Your Requirements
        </h3>
        <p>
          Some businesses have specific requirements that cannot be addressed by a
          standard website template.
        </p>
        <p>
          You may need a custom enquiry form, a service booking system, a
          product catalogue, or an integration with another business platform.
          Custom development makes it possible to plan these features around the
          way your business operates.
        </p>
        <p>
          The important thing is to build what your business genuinely needs
          rather than adding features simply because they look impressive.
        </p>

        <h3 className="bm-section-h3">
          Website Redesign for Growing Businesses
        </h3>
        <p>Perhaps your business has changed, but your website hasn&apos;t kept up.</p>
        <p>
          Your services may have expanded, your branding may have changed, or
          your existing website may be difficult to use on mobile devices. In
          these situations, a redesign can help bring your online presence in
          line with your current business.
        </p>
        <p>
          Before making changes, it is worth reviewing your existing URLs, search
          traffic, and high-performing pages so that valuable SEO signals are
          not lost unnecessarily.
        </p>
      </section>

      {/* Section 4 */}
      <section id="section-4" className="bm-article-section">
        <h2 className="bm-section-h2">
          Your Website Should Work Just as Well on a Mobile Phone
        </h2>

        <p>
          Many customers discover businesses while using their smartphones. They
          may be travelling, taking a break at work, or searching for a service
          nearby.
        </p>

        <p>
          If your website takes too long to load, displays poorly on a small
          screen, or makes contact details difficult to find, visitors may simply
          move on.
        </p>

        <p>
          Responsive website design helps your pages adapt to different screen
          sizes. Buttons should be easy to tap, text should be comfortable to
          read, and important information should be easy to find.
        </p>

        <p>
          For businesses targeting customers in Tirunelveli, a mobile-friendly
          website can make it easier for people to explore services and contact
          your team when they are ready.
        </p>
      </section>

      {/* Section 5 */}
      <section id="section-5" className="bm-article-section">
        <h2 className="bm-section-h2">
          A Beautiful Website Is Good. A Website Customers Can Find Is Even
          Better.
        </h2>

        <p>
          Let&apos;s say you have invested time and money in building a professional
          website. The design looks great, the pages are ready, and your services
          are explained clearly.
        </p>

        <p>
          But what happens if potential customers cannot find your website when
          they search on Google?
        </p>

        <p>This is where website development and SEO need to work together.</p>

        <p>
          A search-friendly website starts with a clear structure. Each
          important service should have a relevant page, headings should organise
          the content logically, and page titles should describe what visitors
          can expect to find.
        </p>

        <p>
          Technical considerations such as mobile usability, crawlability,
          indexability, page performance, and internal linking also matter.
        </p>

        <p>
          For example, a business targeting the keyword &quot;web development
          company in Tirunelveli&quot; should have a relevant page that genuinely
          explains its web development services, demonstrates its capabilities,
          and makes it easy for prospective customers to enquire.
        </p>

        <p>
          Simply repeating a keyword throughout the page will not guarantee
          rankings. Useful information, a good user experience, relevant
          content, and broader SEO efforts all contribute to search performance.
        </p>
      </section>

      {/* Section 6 */}
      <section id="section-6" className="bm-article-section">
        <h2 className="bm-section-h2">
          Why Businesses in Tirunelveli Should Invest in Their Online Presence
        </h2>

        <p>
          Tirunelveli has businesses serving local customers as well as clients
          across Tamil Nadu and other parts of India. A website gives these
          businesses another way to present their services beyond their physical
          location.
        </p>

        <p>Consider a few examples.</p>

        <p>
          A construction company can showcase completed projects and explain its
          building services. A manufacturer can display its product range and
          receive enquiries from potential distributors. A training centre can
          explain its courses and help students understand how to enrol.
        </p>

        <p>
          In each case, the website serves a different purpose, but the
          underlying goal is the same: helping the right people understand what
          the business offers.
        </p>

        <p>
          A professional online presence can also support local SEO when
          combined with accurate business information, a well-maintained Google
          Business Profile, and relevant location-specific content.
        </p>
      </section>

      {/* Section 7 */}
      <section id="section-7" className="bm-article-section">
        <h2 className="bm-section-h2">
          Why Choose Brand Mindz for Web Development in Tirunelveli?
        </h2>

        <p>
          Choosing a web development partner is an important business decision.
          You are not simply paying for a collection of web pages; you are
          investing in how your business presents itself online.
        </p>

        <p>
          Brand Mindz approaches website development with a focus on business
          requirements, user experience, and digital visibility.
        </p>

        <p>
          The process should begin by understanding your services, target
          customers, and expectations. From there, the website structure and
          design can be planned to communicate your offering clearly.
        </p>

        <p>
          Depending on the project, the development process may cover:
        </p>

        <ul className="bm-bullet-list bm-feature-bullets">
          <li>Planning the website structure and important pages.</li>
          <li>Designing a professional, user-friendly interface.</li>
          <li>Developing responsive layouts for mobile and desktop.</li>
          <li>Organising service and product information clearly.</li>
          <li>Considering technical SEO during development.</li>
          <li>Adding suitable contact forms and enquiry options.</li>
          <li>Testing important functions before launch.</li>
        </ul>

        <p>
          The aim is to create a website that makes sense for your business
          today and provides a practical foundation for future improvements.
        </p>
      </section>

      {/* Section 8 */}
      <section id="section-8" className="bm-article-section">
        <h2 className="bm-section-h2">
          How Much Does Website Development Cost in Tirunelveli?
        </h2>

        <p>
          One of the first questions business owners ask is, &quot;How much will my
          website cost?&quot;
        </p>

        <p>The honest answer is that it depends on what you need.</p>

        <p>
          A small business website with a few pages will generally require a
          different budget from an e-commerce store or a custom web application.
          Design requirements, content creation, integrations, product volume,
          and ongoing maintenance can all affect the final cost.
        </p>

        <p>
          Before requesting a quotation, consider what your website needs to
          accomplish.
        </p>

        <p>
          Do you mainly want to introduce your company? Generate service
          enquiries? Sell products online? Showcase projects? Or manage a more
          complex business process?
        </p>

        <p>
          Having these answers ready helps a development team recommend a
          suitable solution without adding unnecessary complexity.
        </p>

        <p>
          Contact Brand Mindz to discuss your requirements and explore an
          approach that fits your business goals.
        </p>
      </section>

      {/* Section 9 */}
      <section id="section-9" className="bm-article-section">
        <h2 className="bm-section-h2">Frequently Asked Questions</h2>

        <div className="bm-faq-group">
          <div className="bm-faq-card">
            <h3 className="bm-faq-question">
              Which web development company should I choose in Tirunelveli?
            </h3>
            <p className="bm-faq-answer">
              Look for a company that understands your business requirements, can
              demonstrate relevant work, communicates clearly, and explains how
              the website will meet your goals. Review its portfolio, development
              process, support options, and SEO capabilities before making a
              decision.
            </p>
          </div>

          <div className="bm-faq-card">
            <h3 className="bm-faq-question">
              Can a website help my local business get more enquiries?
            </h3>
            <p className="bm-faq-answer">
              Yes, a website can help potential customers discover your services,
              understand your offering, and contact you. Results depend on factors
              such as your market, website quality, visibility, competition, and
              how effectively the site encourages visitors to enquire.
            </p>
          </div>

          <div className="bm-faq-card">
            <h3 className="bm-faq-question">
              Is website development important for SEO?
            </h3>
            <p className="bm-faq-answer">
              Yes. Website structure, mobile usability, page performance,
              crawlability, indexability, internal linking, and page content can
              all influence SEO. However, development alone does not guarantee high
              search rankings.
            </p>
          </div>

          <div className="bm-faq-card">
            <h3 className="bm-faq-question">
              How long does it take to build a website?
            </h3>
            <p className="bm-faq-answer">
              The timeline depends on the number of pages, design complexity,
              features, content readiness, and approval process. A simple business
              website generally takes less time than an online store or a custom
              platform.
            </p>
          </div>

          <div className="bm-faq-card">
            <h3 className="bm-faq-question">
              Can I update my website after it goes live?
            </h3>
            <p className="bm-faq-answer">
              Yes. Depending on the technology and content management system
              used, you may be able to update text, images, products, and other
              content yourself. Your development team can explain the available
              editing options and maintenance requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Section 10 */}
      <section id="section-10" className="bm-article-section bm-final-cta-section">
        <h2 className="bm-section-h2">
          Let&apos;s Build a Website That Moves Your Business Forward
        </h2>

        <p>
          Your business has its own story, strengths, and goals. Your website
          should reflect them.
        </p>

        <p>
          Whether you are launching a new company, updating an outdated
          website, or looking for a stronger online presence, the first step is
          understanding what your business needs and what your customers expect.
        </p>

        <p>
          If you are searching for a web development company in Tirunelveli or a
          website development company in Nellai, Brand Mindz can help you
          explore a solution tailored to your requirements.
        </p>

        <p>
          Let&apos;s turn your business ideas into a professional online
          experience that gives customers a clearer reason to choose you.
        </p>

        <div className="bm-cta-box">
          <h3 className="bm-cta-box-title">
            Ready to discuss your website project?
          </h3>
          <p className="bm-cta-box-desc">
            Visit Brand Mindz to learn more about the company and get in touch
            about your website development requirements.
          </p>
          <div className="bm-cta-actions">
            <Link href="/contact" className="bm-cta-btn">
              Get in Touch with Brand Mindz →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * Fallback generic content renderer for other posts, ensuring they also benefit
 * from clean typography and layout without breaking.
 */
function GenericArticleContent({
  content,
  toc,
  parsedContent,
}: {
  content: string;
  toc: TocItem[];
  parsedContent: ParsedBlogContent;
}) {
  if (parsedContent.isHtml) {
    return <>{parsedContent.rendered}</>;
  }

  const blocks = content.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);

  return (
    <>
      {blocks.map((block, idx) => {
        const matchingToc = toc.find((t) => t.title === block);
        if (matchingToc) {
          return (
            <section
              key={idx}
              id={matchingToc.id}
              className="bm-article-section"
            >
              <h2 className="bm-section-h2">{block}</h2>
            </section>
          );
        }

        if (
          block.length < 80 &&
          !block.endsWith(".") &&
          !block.includes("\n") &&
          idx > 0
        ) {
          return (
            <h3 key={idx} className="bm-section-h3">
              {block}
            </h3>
          );
        }

        return <p key={idx}>{block}</p>;
      })}
    </>
  );
}

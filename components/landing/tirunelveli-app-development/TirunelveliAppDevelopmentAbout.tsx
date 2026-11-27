"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Lightbulb, Monitor, Code, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { tirunelveliAppDevelopmentData } from "@/lib/tirunelveli-app-development";
import ctaLaptopImg from "@/assets/tirunelveli/app-cta-laptop.png";
import "../../../style/home/banner.css";
import "../../../style/landing/tirunelveli.css";

export const TirunelveliAppDevelopmentAbout = () => {
  const { about } = tirunelveliAppDevelopmentData;

  return (
    <section className="bm-app-about-section">
      <div className="bm-app-about-container">
        <div className="bm-app-about-layout">
          {/* Left Content Area */}
          <FadeIn direction="up" delay={0.1}>
            <div className="bm-app-about-left">
              {/* Small outlined "About Us" label with yellow circular accent */}
              <div className="bm-app-about-badge">
                <span className="bm-app-about-badge-dot" aria-hidden="true" />
                <span className="bm-app-about-badge-text">About Us</span>
              </div>

              {/* Bold prominent heading */}
              <h2 className="bm-app-about-title">
                About <span className="bm-app-about-yellow">Brand Mindz</span>
              </h2>

              {/* Short yellow underline */}
              <div className="bm-app-about-underline" aria-hidden="true" />

              {/* Retain exact paragraph content */}
              <p className="bm-app-about-desc">
                {about.description}
              </p>

              {/* Bottom 3 Highlights */}
              <div className="bm-app-about-highlights">
                {/* 1. Strategy */}
                <div className="bm-app-about-highlight-item">
                  <div className="bm-app-about-highlight-icon" aria-hidden="true">
                    <Lightbulb size={22} strokeWidth={2.2} />
                  </div>
                  <div className="bm-app-about-highlight-text">
                    <span className="bm-app-about-highlight-title">Strategy</span>
                    <span className="bm-app-about-highlight-sub">Smart Ideas</span>
                  </div>
                </div>

                <div className="bm-app-about-divider" aria-hidden="true" />

                {/* 2. Design */}
                <div className="bm-app-about-highlight-item">
                  <div className="bm-app-about-highlight-icon" aria-hidden="true">
                    <Monitor size={22} strokeWidth={2.2} />
                  </div>
                  <div className="bm-app-about-highlight-text">
                    <span className="bm-app-about-highlight-title">Design</span>
                    <span className="bm-app-about-highlight-sub">Creative Solutions</span>
                  </div>
                </div>

                <div className="bm-app-about-divider" aria-hidden="true" />

                {/* 3. Development */}
                <div className="bm-app-about-highlight-item">
                  <div className="bm-app-about-highlight-icon" aria-hidden="true">
                    <Code size={22} strokeWidth={2.2} />
                  </div>
                  <div className="bm-app-about-highlight-text">
                    <span className="bm-app-about-highlight-title">Development</span>
                    <span className="bm-app-about-highlight-sub">Powerful Results</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right CTA Card */}
          <FadeIn direction="up" delay={0.25}>
            <div className="bm-app-about-card">
              {/* Laptop background image with soft fade */}
              <div className="bm-app-about-card-img-wrap" aria-hidden="true">
                <Image
                  src={ctaLaptopImg}
                  alt=""
                  fill
                  className="bm-app-about-card-img"
                  sizes="(max-width: 768px) 100vw, 440px"
                />
              </div>

              {/* Dark subtle overlay to maintain text readability */}
              <div className="bm-app-about-card-overlay" aria-hidden="true" />

              {/* Card Content */}
              <div className="bm-app-about-card-content">
                <div className="bm-app-about-card-dash" aria-hidden="true" />

                <h3 className="bm-app-about-card-title">
                  Ready to Build <br />
                  <span className="bm-app-about-yellow">Your App?</span>
                </h3>

                <p className="bm-app-about-card-desc">
                  {about.ctaSubtext || "Let's turn your ideas into powerful digital solutions."}
                </p>

                <Link
                  href="/contact"
                  className="bm-app-about-card-btn"
                >
                  <span>{about.ctaButton || "Contact Us Now"}</span>
                  <span className="bm-app-about-card-btn-arrow" aria-hidden="true">
                    <ArrowRight size={18} strokeWidth={2.4} />
                  </span>
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

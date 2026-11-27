"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";

export type ScaleCapability = {
  title: string;
  description: string;
  image: StaticImageData | string;
};

type PreparedForScaleCardsProps = {
  capabilities: ScaleCapability[];
};

export default function PreparedForScaleCards({
  capabilities,
}: PreparedForScaleCardsProps) {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const handleCardClick = (index: number) => {
    setFlippedIndex((prev) => (prev === index ? null : index));
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCardClick(index);
    }
  };

  return (
    <div className="gc-scale-grid">
      {capabilities.map(({ title, description, image }, index) => {
        const isFlipped = flippedIndex === index;

        return (
          <div
            key={title}
            className={`gc-scale-flip-card ${isFlipped ? "is-flipped" : ""}`}
            onClick={() => handleCardClick(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            tabIndex={0}
            role="button"
            aria-pressed={isFlipped}
            aria-label={`${title}. Click or press Enter to flip card and view details.`}
          >
            <div className="gc-scale-flip-inner">
              {/* FRONT FACE: Title only over image */}
              <div className="gc-scale-face gc-scale-front">
                <Image
                  src={image}
                  alt=""
                  fill
                  className="gc-scale-card-image"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={false}
                />
                <span className="gc-scale-card-overlay" aria-hidden="true" />

                {/* Bottom-Right Yellow Curved Corner Accent */}
                <div className="gc-corner-accent gc-corner-br" aria-hidden="true">
                  <svg viewBox="0 0 160 110" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M 160 110 L 10 110 C 75 102 130 68 160 10 Z"
                      fill="url(#gcYellowGradBRScale)"
                    />
                    <defs>
                      <linearGradient
                        id="gcYellowGradBRScale"
                        x1="100%"
                        y1="100%"
                        x2="0%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#ffd400" />
                        <stop offset="100%" stopColor="#ffaa00" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Front Content: Title Only */}
                <div className="gc-scale-front-content">
                  <h3 className="gc-scale-card-title">{title}</h3>
                </div>
              </div>

              {/* BACK FACE: Dark background, yellow title, readable description */}
              <div className="gc-scale-face gc-scale-back">
                {/* Bottom-Right Yellow Curved Corner Accent */}
                <div className="gc-corner-accent gc-corner-br" aria-hidden="true">
                  <svg viewBox="0 0 160 110" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M 160 110 L 10 110 C 75 102 130 68 160 10 Z"
                      fill="url(#gcYellowGradBRScaleBack)"
                    />
                    <defs>
                      <linearGradient
                        id="gcYellowGradBRScaleBack"
                        x1="100%"
                        y1="100%"
                        x2="0%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#ffd400" />
                        <stop offset="100%" stopColor="#ffaa00" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div className="gc-scale-back-content">
                  <span className="gc-scale-back-pill" aria-hidden="true" />
                  <h4 className="gc-scale-back-title">{title}</h4>
                  <p className="gc-scale-back-desc">{description}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}


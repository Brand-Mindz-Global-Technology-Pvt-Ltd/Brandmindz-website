"use client";

import { useState } from "react";

type Props = {
  title: string;
  image: string | null;
  fallback: string | null;
};

export default function PublicBlogCardImage({ title, image, fallback }: Props) {
  const [imageSrc, setImageSrc] = useState<string | null>(image);

  if (!imageSrc) {
    return <div className="public-blog-placeholder" />;
  }

  const handleError = () => {
    if (fallback && imageSrc !== fallback) {
      setImageSrc(fallback);
      return;
    }
    setImageSrc(null);
  };

  return (
    <>
      <div
        className="public-blog-image-bg"
        style={{ backgroundImage: `url("${imageSrc}")` }}
        aria-hidden="true"
      />
      <img
        src={imageSrc}
        alt={title}
        className="public-blog-card-image"
        onError={handleError}
      />
    </>
  );
}

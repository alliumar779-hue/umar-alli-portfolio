
"use client";

import { useCallback, useEffect, useState } from "react";
import { gallery } from "@/lib/projects";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

type GalleryImage = {
  src: string;
  title: string;
  alt: string;
};

const allImages: GalleryImage[] = gallery.flatMap((group) =>
  group.images.map((src, index) => ({
    src,
    title: group.title,
    alt: `${group.title} design ${index + 1}`,
  }))
);

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + allImages.length) % allImages.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % allImages.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

  return (
    <>
      <div className="gallery-grid">
        {gallery.map((group) => (
          <section className="gallery-group" key={group.title}>
            <div className="gallery-group-heading">
              <h3>{group.title}</h3>
              <span>{group.type}</span>
            </div>

            <div className="gallery-group-images">
              {group.images.map((src, index) => {
                const imageIndex = allImages.findIndex(
                  (image) => image.src === src
                );

                return (
                  <button
                    type="button"
                    className="gallery-item"
                    key={src}
                    onClick={() => setActiveIndex(imageIndex)}
                    aria-label={`View ${group.title} design ${index + 1}`}
                  >
                    <img
                      src={src}
                      alt={`${group.title} design ${index + 1}`}
                      loading="lazy"
                    />
                    <span className="gallery-item-overlay">
                      View image
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close image viewer"
          >
            <X size={24} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="lightbox-prev"
            onClick={showPrevious}
            aria-label="Previous image"
          >
            <ArrowLeft size={22} aria-hidden="true" />
          </button>

          <div className="lightbox-content">
            <img
              src={allImages[activeIndex].src}
              alt={allImages[activeIndex].alt}
            />

            <div className="lightbox-caption">
              <span>{allImages[activeIndex].title}</span>
              <span>
                {activeIndex + 1} / {allImages.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="lightbox-next"
            onClick={showNext}
            aria-label="Next image"
          >
            <ArrowRight size={22} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}

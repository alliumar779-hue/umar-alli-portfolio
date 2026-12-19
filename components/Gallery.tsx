
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { gallery } from "@/lib/projects";

type ActiveMedia = {
  itemIndex: number;
  mediaIndex: number;
};

export default function Gallery() {
  const [activeMedia, setActiveMedia] = useState<ActiveMedia | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeItem =
    activeMedia !== null ? gallery[activeMedia.itemIndex] : null;

  const activeAsset =
    activeItem && activeMedia
      ? activeItem.media[activeMedia.mediaIndex]
      : null;

  const closeViewer = () => setActiveMedia(null);

  const showPrevious = () => {
    if (!activeMedia || !activeItem) return;

    setActiveMedia({
      ...activeMedia,
      mediaIndex:
        (activeMedia.mediaIndex - 1 + activeItem.media.length) %
        activeItem.media.length,
    });
  };

  const showNext = () => {
    if (!activeMedia || !activeItem) return;

    setActiveMedia({
      ...activeMedia,
      mediaIndex: (activeMedia.mediaIndex + 1) % activeItem.media.length,
    });
  };

  useEffect(() => {
    if (!activeMedia) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeMedia]);

  return (
    <>
      <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((item, index) => {
          const cover = item.media[0];

          return (
            <motion.button
              key={item.title}
              type="button"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 24 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() =>
                setActiveMedia({ itemIndex: index, mediaIndex: 0 })
              }
              aria-label={`View ${item.title} ${item.media.length > 1 ? "gallery" : "design"}`}
              className="group block min-w-0 text-left"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e9e4]">
                {cover.type === "video" ? (
                  <video
                    src={cover.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={cover.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <img
                    src={cover.src}
                    alt={cover.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}

                <div className="absolute inset-0 bg-[#101827]/0 transition-colors duration-500 group-hover:bg-[#101827]/10" />

                <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f5f2] text-[#101827] opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100">
                  <ArrowRight size={17} />
                </span>

                {item.media.length > 1 && (
                  <span className="absolute left-4 top-4 bg-[#101827]/75 px-3 py-2 text-[10px] font-medium tracking-wide text-white backdrop-blur-sm">
                    {item.media.length} FRAMES
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 border-b border-[#101827]/15 py-4">
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.04em] text-[#101827] transition-colors duration-300 group-hover:text-[#426bff]">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.13em] text-[#101827]/45">
                    {item.title}
                  </p>
                </div>

                <span className="shrink-0 font-mono text-xs text-[#101827]/50">
                  {item.year}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeMedia && activeItem && activeAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080d19]/95 p-4 backdrop-blur-md sm:p-8"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeViewer();
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} image viewer`}
          >
            <div className="absolute left-5 top-5 text-white sm:left-8 sm:top-8">
              <p className="text-sm font-semibold tracking-wide">
                {activeItem.title}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-white/50">
                {String(activeMedia.mediaIndex + 1).padStart(2, "0")} /{" "}
                {String(activeItem.media.length).padStart(2, "0")}
              </p>
            </div>

            <button
              type="button"
              onClick={closeViewer}
              aria-label="Close image viewer"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:bg-white hover:text-[#101827] sm:right-8 sm:top-8"
            >
              <X size={20} />
            </button>

            <div className="flex h-full max-h-[80vh] w-full max-w-6xl items-center justify-center">
              {activeAsset.type === "video" ? (
                <video
                  key={activeAsset.src}
                  src={activeAsset.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <img
                  key={activeAsset.src}
                  src={activeAsset.src}
                  alt={activeAsset.alt}
                  className="max-h-full max-w-full object-contain"
                />
              )}
            </div>

            {activeItem.media.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 text-white transition-colors hover:bg-white hover:text-[#101827] sm:left-8"
                >
                  <ArrowLeft size={19} />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 text-white transition-colors hover:bg-white hover:text-[#101827] sm:right-8"
                >
                  <ArrowRight size={19} />
                </button>
              </>
            )}

            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.15em] text-white/45">
              {activeItem.label} · {activeItem.year}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

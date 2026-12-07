"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { MediaAsset } from "@/data/media";

export function ProjectGalleryViewer({
  images,
  projectTitle,
}: {
  images: readonly MediaAsset[];
  projectTitle: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const activeImage = images[activeIndex] ?? images[0];

  const closeLightbox = () => {
    setLightboxOpen(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!lightboxOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % images.length);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [lightboxOpen, images.length]);

  if (!activeImage) return null;

  const modalNode =
    lightboxOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} fullscreen gallery`}
            className="fixed inset-0 z-50 h-dvh w-screen bg-[#012549]/95 flex flex-col justify-between p-4 md:p-8"
          >
            <div className="flex items-center justify-between text-white shrink-0">
              <span className="text-sm font-medium text-white/90">
                {projectTitle} — Frame {activeIndex + 1} of {images.length}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close fullscreen gallery"
                onClick={closeLightbox}
                className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 border border-white/25 rounded-sm text-white text-xs font-medium hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div className="relative flex-1 min-h-0 my-4 w-full max-w-6xl mx-auto">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {images.length > 1 ? (
              <div className="flex items-center justify-center gap-3 shrink-0">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + images.length) % images.length
                    )
                  }
                  className="min-h-[44px] px-5 inline-flex items-center gap-1.5 border border-white/25 rounded-sm text-white text-sm hover:bg-white/10 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % images.length)
                  }
                  className="min-h-[44px] px-5 inline-flex items-center gap-1.5 border border-white/25 rounded-sm text-white text-sm hover:bg-white/10 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>,
          document.body
        )
      : null;

  return (
    <div className="space-y-4">
      {/* Main Interactive Frame */}
      <div className="relative aspect-[16/9] w-full rounded-sm overflow-hidden bg-[#F4F5F7] border border-[#E2E5EA] group">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
        />

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Open fullscreen gallery for ${projectTitle}`}
          className="absolute bottom-4 right-4 inline-flex items-center gap-2 min-h-[44px] px-4 bg-[#012549]/90 text-white text-xs font-medium rounded-sm border border-white/20 hover:bg-[#012549] transition-colors cursor-pointer"
        >
          <Expand className="w-3.5 h-3.5 text-[#F0B429]" aria-hidden="true" />
          <span>View Fullscreen ({activeIndex + 1}/{images.length})</span>
        </button>
      </div>

      {/* Thumbnail Switcher */}
      {images.length > 1 ? (
        <div
          role="group"
          aria-label="Select project photograph"
          className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {images.map((img, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isSelected}
                aria-label={`Show frame ${idx + 1}: ${img.subject}`}
                className={`relative aspect-[16/10] rounded-sm overflow-hidden border-2 transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#C68401] opacity-100"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}

      {modalNode}
    </div>
  );
}

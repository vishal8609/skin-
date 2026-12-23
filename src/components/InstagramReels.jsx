import { useEffect, useRef, useState } from "react";
import { ExternalLink, Film, Play, Sparkles, X } from "lucide-react";
import { clinic } from "../data/clinic";
import { instagramReels } from "../data/reels";
import { InstagramIcon } from "./SocialIcons";

export default function InstagramReels() {
  const [previewReel, setPreviewReel] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (previewReel) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [previewReel]);

  return (
    <section
      id="instagram"
      className="border-t border-[#E5E5E5] bg-[#F8F8F8] px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#666666] uppercase">
              <Film size={13} className="shrink-0 text-[#666666]" aria-hidden="true" />
              <span>Skin Aesthetics Community</span>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-medium text-[#252525] sm:text-4xl md:text-[42px]">
              Follow Us on Instagram
            </h2>

            <p className="mt-3 text-base leading-7 text-[#666666]">
              Discover our treatments, skincare journeys, and latest updates at{" "}
              {clinic.name}.
            </p>
          </div>

          <a
            href={clinic.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#303030] px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#1e1e1e]"
          >
            <InstagramIcon size={17} />
            <span>Follow Us on Instagram</span>
          </a>
        </div>

        {/* 3 Featured Reels Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {instagramReels.map((reel) => (
            <article
              key={reel.id}
              className="group relative flex aspect-[9/14] flex-col justify-between overflow-hidden rounded-[24px] border border-[#E5E5E5] bg-[#252525] shadow-sm transition hover:shadow-xl"
            >
              {/* Thumbnail Background */}
              <img
                src={reel.thumbnail}
                alt={reel.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/65"
              />

              {/* Top Pills */}
              <div className="relative z-10 flex items-center justify-between gap-2 p-4 sm:p-5">
                <a
                  href={clinic.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/92 px-3 py-1 text-xs font-medium text-[#252525] backdrop-blur-sm hover:bg-white"
                >
                  <InstagramIcon size={13} />
                  <span>{clinic.instagramHandle}</span>
                </a>

                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  <Film size={12} aria-hidden="true" />
                  <span>Reel</span>
                </span>
              </div>

              {/* Center Play Action */}
              <a
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${reel.title} on Instagram`}
                className="relative z-10 my-auto flex flex-col items-center justify-center p-4"
              >
                <span className="flex h-15 w-15 items-center justify-center rounded-full border border-white/60 bg-white/92 text-[#252525] shadow-lg backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-white">
                  <Play size={24} className="ml-0.5 fill-current" aria-hidden="true" />
                </span>
                <span className="mt-3 rounded-full bg-black/50 px-3 py-1 text-[11px] font-semibold tracking-wider text-white uppercase backdrop-blur-xs">
                  Watch on Instagram
                </span>
              </a>

              {/* Bottom Title, Caption & Controls */}
              <div className="relative z-10 bg-gradient-to-t from-black/95 via-black/75 to-transparent p-5 pt-10 sm:p-6">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D4]">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>{reel.tag}</span>
                </div>

                <h3 className="mt-1.5 font-serif text-xl font-medium leading-snug text-white sm:text-2xl">
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {reel.title}
                  </a>
                </h3>

                <p className="mt-2 line-clamp-2 text-xs leading-5 text-neutral-300">
                  {reel.caption}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/15 pt-3">
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline"
                  >
                    <span>Open Reel</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewReel(reel)}
                    className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-white/20"
                  >
                    Preview Embed
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Community Bar */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-5 text-center sm:flex-row sm:p-6 sm:text-left">
          <div className="flex flex-col items-center gap-3.5 sm:flex-row">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] text-[#252525]">
              <InstagramIcon size={20} />
            </div>

            <div>
              <h3 className="font-serif text-lg font-medium text-[#252525]">
                Join Dr. Gauri&apos;s Skincare Community on Instagram
              </h3>
              <p className="mt-0.5 text-xs text-[#666666]">
                Follow{" "}
                <span className="font-semibold text-[#252525]">
                  {clinic.instagramHandle}
                </span>{" "}
                for treatment insights and clinical results.
              </p>
            </div>
          </div>

          <a
            href={clinic.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl bg-[#303030] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#1e1e1e] sm:text-sm"
          >
            <span>Visit {clinic.instagramHandle}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Reel Embed Preview Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="reel-preview-title"
        onCancel={(event) => {
          event.preventDefault();
          setPreviewReel(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setPreviewReel(null);
          }
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%_-_24px)] max-w-md overflow-y-auto rounded-3xl border border-[#E5E5E5] bg-white p-0 shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
      >
        {previewReel && (
          <div className="p-5">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[#888888] uppercase">
                  {previewReel.tag}
                </p>
                <h3
                  id="reel-preview-title"
                  className="mt-0.5 font-serif text-lg font-medium text-[#252525]"
                >
                  {previewReel.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPreviewReel(null)}
                aria-label="Close reel preview"
                className="rounded-full bg-[#F2F2F2] p-2 text-[#252525] hover:bg-[#E5E5E5]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8]">
              <iframe
                src={previewReel.embedUrl}
                title={`Instagram reel: ${previewReel.title}`}
                className="h-[480px] w-full border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>

            <a
              href={previewReel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#303030] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#1e1e1e]"
            >
              <span>Open Directly in Instagram</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}


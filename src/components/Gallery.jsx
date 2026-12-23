import { useState } from "react";
import { X, Maximize2 } from "lucide-react";

const images = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/gallery6.jpg",
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="gallery"
      className="border-t border-[#E5E5E5] bg-[#F2F2F2] px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
    >

      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#888888] uppercase">
            Inside Skin Aesthetics
          </p>

          <h2 className="font-serif text-3xl font-medium text-[#252525] sm:text-4xl md:text-5xl">
            Our Gallery
          </h2>

          <p className="mt-4 text-base text-[#666666]">
            Explore our results and treatment environment.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {images.map((image, index) => (
            <button
              type="button"
              key={image}
              onClick={() => setSelectedImage(image)}
              className="group relative overflow-hidden rounded-2xl bg-neutral-200"
            >
              <img
                src={image}
                alt={`Gallery photograph ${index + 1}`}
                loading="lazy"
                className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition group-hover:opacity-100">
                <Maximize2 size={30} className="text-white" />
              </div>
            </button>
          ))}

        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setSelectedImage(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photograph"
        >
          <button
            type="button"
            autoFocus
            aria-label="Close photograph"
            onClick={() => setSelectedImage(null)}
            className="absolute right-6 top-6 rounded-full bg-white p-3 text-black"
          >
            <X size={24} />
          </button>

          <img
            src={selectedImage}
            alt="Enlarged gallery photograph"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}

    </section>
  );
}
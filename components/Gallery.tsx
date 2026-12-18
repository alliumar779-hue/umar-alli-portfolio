
import { ArrowUpRight } from "lucide-react";
import { gallery } from "@/lib/projects";

export default function Gallery() {
  return (
    <div className="mt-14">
      {/* Editorial introduction */}
      <div className="mb-10 flex flex-col justify-between gap-5 border-y border-[#101827]/15 py-6 sm:flex-row sm:items-center">
        <p className="max-w-md text-sm leading-7 text-[#101827]/65">
          Not everything I design becomes a full product. These are
          experiments, visual directions and smaller pieces of work that
          reflect how I explore ideas.
        </p>

        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#426bff]">
          A visual journal / 2024—2026
        </span>
      </div>

      {/* Visual journal */}
      <div className="space-y-16">
        {gallery.map((item, index) => {
          const isCollection = item.images.length > 1;

          return (
            <article
              key={item.title}
              className="grid gap-6 lg:grid-cols-[0.32fr_1fr] lg:gap-10"
            >
              {/* Entry information */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="text-xs font-bold text-[#426bff]">
                      / 0{index + 1}
                    </span>
                    <span className="h-px w-8 bg-[#101827]/20" />
                    <span className="text-[10px] uppercase tracking-[0.15em] text-[#101827]/45">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="text-3xl font-bold tracking-[-0.055em] sm:text-4xl">
                    {item.title}
                    <span className="text-[#426bff]">.</span>
                  </h3>
                </div>

                <div className="mt-5 hidden items-center gap-2 text-xs font-medium text-[#101827]/45 lg:flex">
                  <span>VISUAL EXPLORATION</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>

              {/* Visual presentation */}
              <div
                className={`grid gap-3 ${
                  isCollection
                    ? "grid-cols-2 sm:grid-cols-3"
                    : "grid-cols-1 sm:grid-cols-2"
                }`}
              >
                {item.images.map((src, imageIndex) => (
                  <figure
                    key={src}
                    className={`group relative overflow-hidden bg-[#e9ecf2] ${
                      isCollection && imageIndex === 0
                        ? "col-span-2 aspect-[16/10] sm:col-span-2 sm:aspect-[16/10]"
                        : isCollection
                          ? "aspect-[4/5]"
                          : "aspect-[4/3] sm:aspect-[5/4]"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${item.title} visual exploration ${imageIndex + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />

                    <span className="absolute bottom-3 right-3 bg-[#101827]/75 px-3 py-1.5 text-[10px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      {String(imageIndex + 1).padStart(2, "0")} /{" "}
                      {String(item.images.length).padStart(2, "0")}
                    </span>
                  </figure>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {/* Closing note */}
      <div className="mt-16 flex flex-col justify-between gap-5 border-t border-[#101827]/15 pt-7 sm:flex-row sm:items-center">
        <p className="text-sm text-[#101827]/55">
          Different briefs. Different directions. One curiosity for making
          things.
        </p>

        <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#426bff]">
          End of journal.
        </span>
      </div>
    </div>
  );
}

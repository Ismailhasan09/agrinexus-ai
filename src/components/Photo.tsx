import { photoPage, photoSrc, type Photo as P } from "@/data/photos";

/** A real, credited photograph (Wikimedia Commons). */
export function Photo({
  p,
  width = 1280,
  className = "",
  credit = "corner",
  eager = false,
}: {
  p: P;
  width?: number;
  className?: string;
  credit?: "corner" | "none";
  eager?: boolean;
}) {
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, remote open-licence image */}
      <img
        src={photoSrc(p, width)}
        alt={p.alt.en}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: p.pos ?? "50% 50%" }}
      />
      {credit === "corner" && (
        <a
          href={photoPage(p)}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-1.5 right-1.5 z-10 max-w-[85%] truncate rounded-md bg-black/45 px-1.5 py-0.5 font-sans text-[9px] leading-tight text-white/85 backdrop-blur-sm hover:text-white"
        >
          Photo: {p.author} · {p.license}
        </a>
      )}
    </span>
  );
}

import Image from "next/image";
import type { MediaItem } from "../data/projects";

interface ProjectMediaProps {
  media: MediaItem;
  alt: string;
  /** Hero: ocupa a largura toda, 16:9, com prioridade de carregamento. */
  hero?: boolean;
}

const FRAMES = {
  default: "aspect-video",
  full: "aspect-video",
  wide: "aspect-[2.39/1]",
  vertical: "aspect-[9/16]",
  portrait: "aspect-[4/5]",
  contain: "aspect-[4/3]",
} as const;

const IFRAME_ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";

export default function ProjectMedia({ media, alt, hero = false }: ProjectMediaProps) {
  const rounded = hero ? "" : "rounded";

  // Posts do Instagram são verticais: não cabem na moldura 16:9 e não podem ser cortados.
  if (media.type === "instagram") {
    return (
      <iframe
        src={media.src}
        title={alt}
        className={`w-full h-[640px] md:h-[720px] bg-white ${rounded}`}
        scrolling="no"
        loading="lazy"
        allowFullScreen
      />
    );
  }

  const frame = FRAMES[media.layout ?? "default"];
  const fit = media.layout === "wide" || media.layout === "contain" ? "object-contain" : "object-cover";

  return (
    <div className={`relative w-full ${frame}`}>
      {media.type === "video" ? (
        <video
          src={media.src}
          className={`absolute inset-0 w-full h-full bg-black ${fit} ${rounded}`}
          poster={media.poster}
          controls
          playsInline
          preload="metadata"
        />
      ) : media.type === "youtube" ? (
        <iframe
          src={media.src}
          title={alt}
          className={`absolute inset-0 w-full h-full ${rounded}`}
          allowFullScreen
          allow={IFRAME_ALLOW}
        />
      ) : (
        <Image
          src={media.src}
          alt={alt}
          fill
          className={`${fit} ${media.layout === "contain" ? "mix-blend-multiply" : ""} ${rounded}`}
          priority={hero}
        />
      )}
    </div>
  );
}

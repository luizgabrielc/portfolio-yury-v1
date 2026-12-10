import Image from "next/image";
import type { MediaItem } from "../data/projects";

interface ProjectMediaProps {
  media: MediaItem;
  alt: string;
  /** Hero: ocupa a largura toda, 16:9, com prioridade de carregamento. */
  hero?: boolean;
}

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

  const wide = media.layout === "wide";
  const frame = wide ? "aspect-[2.39/1]" : "aspect-video";

  return (
    <div className={`relative w-full ${frame}`}>
      {media.type === "video" ? (
        <video
          src={media.src}
          className={`w-full h-full bg-black ${wide ? "object-contain" : "object-cover"} ${rounded}`}
          controls
          playsInline
          preload="metadata"
        />
      ) : media.type === "youtube" ? (
        <iframe
          src={media.src}
          title={alt}
          className={`w-full h-full ${rounded}`}
          allowFullScreen
          allow={IFRAME_ALLOW}
        />
      ) : (
        <Image
          src={media.src}
          alt={alt}
          fill
          className={`object-cover ${rounded}`}
          priority={hero}
        />
      )}
    </div>
  );
}

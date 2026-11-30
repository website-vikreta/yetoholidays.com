import Slides from "@/components/motion/Slides";
import SmartImage from "@/components/SmartImage";

export type Slide = { src: string; alt: string };

/** A background that cross-fades through `slides`. Fills its positioned parent. */
export default function Backdrop({
  slides,
  overlay = "strong",
  sizes = "100vw",
  priority = false,
  className = "h-full w-full",
}: {
  slides: Slide[];
  overlay?: "none" | "soft" | "strong" | "bottom";
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Slides>
        {slides.map((slide, i) => (
          <SmartImage
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className="h-full w-full"
            sizes={sizes}
            overlay={overlay}
            priority={priority && i === 0}
          />
        ))}
      </Slides>
    </div>
  );
}

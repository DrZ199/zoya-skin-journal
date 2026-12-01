// DrZoyaPortrait — reusable physician portrait component.
// Uses Dr. Zoya's real photograph. SVG placeholder remains as fallback.

import portraitJpg from "@/assets/718fc302-8089-4676-bf91-f2db44295b76.jpeg";
import portraitSvg from "@/assets/dr-zoya-portrait.svg";

const portraitSrc = portraitJpg;

export interface DrZoyaPortraitProps {
  size?: "small" | "medium" | "large" | "hero";
  className?: string;
  alt?: string;
}

const sizeMap: Record<NonNullable<DrZoyaPortraitProps["size"]>, string> = {
  small: "80px",
  medium: "140px",
  large: "220px",
  hero: "320px",
};

export function DrZoyaPortrait({
  size = "medium",
  className = "",
  alt = "Dr. Zoya Arshad — MBBS, RMP, UK-Certified Aesthetic Physician & Laser Specialist",
}: DrZoyaPortraitProps) {
  const dimension = sizeMap[size];
  return (
    <img
      src={portraitSrc}
      alt={alt}
      width={dimension}
      height={dimension}
      className={`dr-zoya-portrait dr-zoya-portrait--${size} ${className}`.trim()}
      loading="lazy"
    />
  );
}

export default DrZoyaPortrait;

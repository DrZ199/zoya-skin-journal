// DrZoyaPortrait — reusable physician portrait component.
// Uses Dr. Zoya's real photograph with luxury editorial framing.

import portraitJpg from "@/assets/718fc302-8089-4676-bf91-f2db44295b76.jpeg";
import portraitSvg from "@/assets/dr-zoya-portrait.svg";

const portraitSrc = portraitJpg;

export interface DrZoyaPortraitProps {
  size?: "small" | "medium" | "large" | "hero";
  className?: string;
  alt?: string;
}

const sizeMap: Record<NonNullable<DrZoyaPortraitProps["size"]>, { width: string; height: string }> = {
  small: { width: "80px", height: "80px" },
  medium: { width: "140px", height: "140px" },
  large: { width: "240px", height: "280px" },
  hero: { width: "320px", height: "380px" },
};

export function DrZoyaPortrait({
  size = "medium",
  className = "",
  alt = "Dr. Zoya Arshad — MBBS, RMP, UK-Certified Aesthetic Physician & Laser Specialist",
}: DrZoyaPortraitProps) {
  const dims = sizeMap[size];
  return (
    <img
      src={portraitSrc}
      alt={alt}
      width={dims.width}
      height={dims.height}
      className={`dr-zoya-portrait dr-zoya-portrait--${size} ${className}`.trim()}
      loading="lazy"
    />
  );
}

export default DrZoyaPortrait;

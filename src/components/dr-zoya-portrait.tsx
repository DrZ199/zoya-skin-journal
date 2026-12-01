// DrZoyaPortrait — reusable physician portrait component.
// Uses a luxury SVG placeholder until the real photograph is placed at
// src/assets/dr-zoya-portrait.jpg. Once the image exists, uncomment the
// JPEG import and remove the SVG import.

import portraitSvg from "@/assets/dr-zoya-portrait.svg";
// import portraitJpg from "@/assets/dr-zoya-portrait.jpg";

const portraitSrc = portraitSvg;
// const portraitSrc = portraitJpg;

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

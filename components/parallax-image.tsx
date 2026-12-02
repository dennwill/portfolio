"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  imageClassName?: string;
}

export default function ParallaxImage({ src, alt, width, height, sizes, className, imageClassName }: ParallaxImageProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const angleX = ((mouseY - centerY) / centerY) * 15;
    const angleY = ((centerX - mouseX) / centerX) * 15;

    setRotateX(-angleX);
    setRotateY(angleY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      ref={containerRef}
      className={cn("perspective", className)}
      style={{
        perspective: "1200px",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
    >
      <div
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${isHovered ? 1.05 : 1})`,
          transformStyle: "preserve-3d" as const,
          transition: isHovered ? "none" : "transform 0.3s cubic-bezier(0.23, 1, 0.320, 1)",
        }}
        className="relative h-full"
      >
        <div className="h-full overflow-hidden rounded-[1.25rem] border border-hairline md:rounded-[2rem]">
          <Image width={width} height={height} sizes={sizes} src={src} alt={alt} className={imageClassName} priority />
        </div>

        {/* Shine effect overlay */}
        {isHovered && (
          <div
            className="pointer-events-none absolute inset-0 rounded-[1.25rem] md:rounded-[2rem]"
            style={{
              background: `radial-gradient(
                circle at ${50 + rotateY * 3}% ${50 + rotateX * 3}%,
                rgba(255, 255, 255, 0.1) 0%,
                rgba(255, 255, 255, 0) 50%
              )`,
            }}
          />
        )}
      </div>
    </div>
  );
}

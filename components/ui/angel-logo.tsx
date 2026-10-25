"use client";

import { cn } from "@/lib/utils";

interface AngelLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function AngelLogo({ className, size = "md" }: AngelLogoProps) {
  const dimensions = {
    sm: "h-10 w-10",
    md: "h-12 w-12",
    lg: "h-16 w-16",
  };

  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center select-none group/logo",
        dimensions[size],
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible transition-transform duration-300 ease-out group-hover/logo:scale-110"
      >
        {/* Soft warm background squircle */}
        <rect
          x="4"
          y="4"
          width="56"
          height="56"
          rx="16"
          fill="#F5F0E6"
          stroke="#487A4B"
          strokeWidth="2.2"
          className="transition-colors duration-300 group-hover/logo:fill-[#EDF5EC]"
        />

        {/* Subtle screen glow rising from laptop onto the cat */}
        <ellipse
          cx="32"
          cy="31"
          rx="16"
          ry="7"
          fill="#8CC084"
          fillOpacity="0.28"
          className="transition-opacity duration-300 group-hover/logo:opacity-60"
        />

        {/* Peeking Brown/Grey Tabby Cat (rises slightly on hover!) */}
        <g className="transition-transform duration-300 ease-out group-hover/logo:-translate-y-1">
          {/* Tabby Cat head + pointy ears in warm sandy-taupe fur */}
          <path
            d="M15 35 V13.8 C15 12.6 16.4 12 17.3 12.8 L24.5 19 C26.9 18 29.4 17.6 32 17.6 C34.6 17.6 37.1 18 39.5 19 L46.7 12.8 C47.6 12 49 12.6 49 13.8 V35 Z"
            fill="#A68E74"
            stroke="#3B302A"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Soft Pink-Beige Inner Ears */}
          <path d="M17.8 22.2 V16.4 L22.6 20.2 Z" fill="#E8A5AC" />
          <path d="M46.2 22.2 V16.4 L41.4 20.2 Z" fill="#E8A5AC" />

          {/* Signature Dark Tabby Forehead 'M' / Stripes */}
          <path
            d="M28.5 18.5 L29.2 23 M32 18 V23.6 M35.5 18.5 L34.8 23"
            stroke="#3B302A"
            strokeWidth="1.7"
            strokeLinecap="round"
          />

          {/* Dark Tabby Cheek Stripes */}
          <path
            d="M16 25.2 L19.5 26 M16 28.2 L19.2 28.6"
            stroke="#3B302A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M48 25.2 L44.5 26 M48 28.2 L44.8 28.6"
            stroke="#3B302A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Soft Cream Muzzle Puffs (like her white chin/whisker pads!) */}
          <ellipse cx="29.5" cy="29.8" rx="3.4" ry="2.2" fill="#F5ECE0" />
          <ellipse cx="34.5" cy="29.8" rx="3.4" ry="2.2" fill="#F5ECE0" />

          {/* Cute White/Dark Whiskers */}
          <path
            d="M10.8 26.5 H15.2 M11.3 29.5 H15.2"
            stroke="#3B302A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M48.8 26.5 H53.2 M48.8 29.5 H52.7"
            stroke="#3B302A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Eyes (Default: Her bright sage-green tabby eyes!) */}
          <g className="transition-opacity duration-200 group-hover/logo:opacity-0">
            {/* Left Eye */}
            <circle cx="25.2" cy="26.2" r="3" fill="#82AE6B" stroke="#2D231E" strokeWidth="1.3" />
            <ellipse cx="25.4" cy="26.2" rx="1.2" ry="1.9" fill="#1E1714" />
            <circle cx="26.2" cy="25.3" r="0.75" fill="#FFFFFF" />

            {/* Right Eye */}
            <circle cx="38.8" cy="26.2" r="3" fill="#82AE6B" stroke="#2D231E" strokeWidth="1.3" />
            <ellipse cx="38.6" cy="26.2" rx="1.2" ry="1.9" fill="#1E1714" />
            <circle cx="39.4" cy="25.3" r="0.75" fill="#FFFFFF" />
          </g>

          {/* Eyes on Hover: happy curved '^ ^' coding eyes */}
          <g className="opacity-0 transition-opacity duration-200 group-hover/logo:opacity-100">
            <path
              d="M22.5 26.8 C23.8 24.4 26.6 24.4 27.9 26.8"
              stroke="#2D231E"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M36.1 26.8 C37.4 24.4 40.2 24.4 41.5 26.8"
              stroke="#2D231E"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>

          {/* Terracotta-Pink Tabby Nose */}
          <path
            d="M30.4 28 H33.6 L32 29.8 Z"
            fill="#DE7E80"
            stroke="#3B302A"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </g>

        {/* Tiny Laptop Lid (back of screen) */}
        <rect
          x="13"
          y="32"
          width="38"
          height="20"
          rx="3.5"
          fill="#487A4B"
          stroke="#3B302A"
          strokeWidth="2.2"
        />

        {/* Subtle highlight line along top of laptop lid */}
        <path
          d="M16.5 34.2 H47.5"
          stroke="#8CC084"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />

        {/* Glowing '</>' Code Symbol on back of laptop */}
        <g className="origin-center transition-transform duration-300 group-hover/logo:scale-115">
          {/* '<' */}
          <path
            d="M27.5 39.5 L24.5 42 L27.5 44.5"
            stroke="#FFFDF9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* '/' */}
          <path
            d="M33.3 38.8 L30.7 45.2"
            stroke="#FFFDF9"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* '>' */}
          <path
            d="M36.5 39.5 L39.5 42 L36.5 44.5"
            stroke="#FFFDF9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Laptop Base Lip */}
        <path
          d="M9.5 52 H54.5 C55.3 52 56 52.7 56 53.5 C56 54.9 54.9 56 53.5 56 H10.5 C9.1 56 8 54.9 8 53.5 C8 52.7 8.7 52 9.5 52 Z"
          fill="#D9CFC1"
          stroke="#3B302A"
          strokeWidth="2.2"
        />

        {/* Little Tabby Cat Paws resting on top edge of laptop */}
        <g className="transition-transform duration-200 group-hover/logo:-translate-y-0.5">
          <ellipse
            cx="20.5"
            cy="32.2"
            rx="3.5"
            ry="2.4"
            fill="#B59D84"
            stroke="#3B302A"
            strokeWidth="1.9"
          />
          <path
            d="M19.3 31.8 V33.2 M21.7 31.8 V33.2"
            stroke="#3B302A"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
        <g className="transition-transform duration-200 delay-75 group-hover/logo:translate-y-0.5">
          <ellipse
            cx="43.5"
            cy="32.2"
            rx="3.5"
            ry="2.4"
            fill="#B59D84"
            stroke="#3B302A"
            strokeWidth="1.9"
          />
          <path
            d="M42.3 31.8 V33.2 M44.7 31.8 V33.2"
            stroke="#3B302A"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </span>
  );
}

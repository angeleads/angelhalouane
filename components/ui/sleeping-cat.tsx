"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface SleepingCatProps {
  className?: string;
}

export function SleepingCat({ className }: SleepingCatProps) {
  const [petted, setPetted] = useState(false);

  const handlePet = () => {
    setPetted(true);
    setTimeout(() => setPetted(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={handlePet}
      title="Pet the cat"
      aria-label="Sleeping tabby cat — click or hover to pet"
      className={cn(
        "group/cat relative inline-flex items-center justify-center select-none cursor-pointer focus:outline-none",
        className
      )}
    >
      {/* Tooltip / Purr bubble on hover or click */}
      <span
        className={cn(
          "pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-pink-light text-brown-dark border border-pink-primary/40 shadow-sm whitespace-nowrap transition-all duration-300",
          petted
            ? "opacity-100 -translate-y-1 scale-105"
            : "opacity-0 translate-y-1 scale-90 group-hover/cat:opacity-100 group-hover/cat:-translate-y-0.5 group-hover/cat:scale-100"
        )}
      >
        {petted ? "purrrr~ ♥" : "purr... ♥"}
      </span>

      <svg
        viewBox="0 0 140 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-32 md:w-36 h-auto overflow-visible"
      >
        {/* Floating 'z Z z' sleep letters (hide when hovered/petted) */}
        <g
          className={cn(
            "transition-opacity duration-300",
            petted ? "opacity-0" : "group-hover/cat:opacity-0"
          )}
        >
          <text
            x="24"
            y="24"
            fill="#487A4B"
            fontSize="9"
            fontWeight="700"
            className="animate-zzz-1 font-display"
          >
            z
          </text>
          <text
            x="15"
            y="16"
            fill="#487A4B"
            fontSize="11"
            fontWeight="700"
            className="animate-zzz-2 font-display"
          >
            Z
          </text>
          <text
            x="28"
            y="10"
            fill="#487A4B"
            fontSize="13"
            fontWeight="700"
            className="animate-zzz-3 font-display"
          >
            z
          </text>
        </g>

        {/* Floating pink heart when hovered or petted */}
        <g
          className={cn(
            "transition-all duration-300 origin-center",
            petted
              ? "opacity-100 -translate-y-2 scale-115"
              : "opacity-0 translate-y-1 scale-75 group-hover/cat:opacity-100 group-hover/cat:-translate-y-1 group-hover/cat:scale-105"
          )}
        >
          <path
            d="M24 19 C24 19 19.5 15.8 19.5 13 C19.5 11.3 20.8 10.2 22.3 10.2 C23.2 10.2 23.8 10.7 24 11.4 C24.2 10.7 24.8 10.2 25.7 10.2 C27.2 10.2 28.5 11.3 28.5 13 C28.5 15.8 24 19 24 19 Z"
            fill="#F4A2B8"
            stroke="#3B302A"
            strokeWidth="1.2"
          />
        </g>

        {/* Soft shadow on the card ledge */}
        <ellipse
          cx="66"
          cy="57"
          rx="44"
          ry="4.5"
          fill="#3B302A"
          fillOpacity="0.12"
        />

        {/* Dangling Striped Tail with Black Tip (like her photo!) */}
        <g className="animate-tail-sway">
          {/* Main tail shape */}
          <path
            d="M94 50 C106 51 116 58 117 69 C117.5 74 113.5 77 109.5 75.5 C105.5 74 106 67 103 61 C100 56 94 55 90 54 Z"
            fill="#A68E74"
            stroke="#3B302A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Dark tabby tail rings */}
          <path
            d="M104 54.5 C102.5 57.5 101 58.5 99.5 59.5"
            stroke="#3B302A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M111 59.5 C108.5 62 106.5 62.8 104.5 63"
            stroke="#3B302A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M115.2 65.5 C112 67 109.5 67.2 107 66.8"
            stroke="#3B302A"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Signature Solid Dark/Black Tail Tip */}
          <path
            d="M116.5 68.5 C117.2 73.5 113.5 76.8 109.5 75.5 C106.8 74.5 106.2 71 105.8 68.2 Z"
            fill="#261E1A"
          />
        </g>

        {/* Breathing Sleeping Body + Head */}
        <g className="animate-cat-breathe">
          {/* Curled Tabby Back / Loaf Body */}
          <path
            d="M38 55 C38 35 55 26 75 27 C93 28 104 39 103 55 Z"
            fill="#A68E74"
            stroke="#3B302A"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Lighter Warm Belly/Flank fur highlight */}
          <path
            d="M56 54 C58 45 70 43 84 46 C91 47.5 95 51 96 54 Z"
            fill="#C7B299"
          />

          {/* Dark Mackerel Tabby Stripes along her back */}
          <path
            d="M64 27.5 C63 33 63.5 38 65 42"
            stroke="#3B302A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M73 27.2 C72.5 33.5 73.5 39 75.5 43.5"
            stroke="#3B302A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M82 28.5 C82 34.5 83.5 39.5 86 44"
            stroke="#3B302A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M90.5 32 C91 37 92.5 41 95 44.5"
            stroke="#3B302A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Cute Pink Harness / Collar Strap peeking at her shoulder (like photo #1!) */}
          <path
            d="M53 34 C55 41 54 48 50 54"
            stroke="#F4A2B8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M53 34 C55 41 54 48 50 54"
            stroke="#3B302A"
            strokeWidth="1"
            strokeDasharray="2 2"
            strokeLinecap="round"
          />

          {/* Tucked Back Paw */}
          <ellipse
            cx="89"
            cy="55"
            rx="8"
            ry="3.8"
            fill="#B8A086"
            stroke="#3B302A"
            strokeWidth="1.9"
          />
          <path
            d="M85 54.5 V56.8 M88.5 54.5 V56.8"
            stroke="#3B302A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Front Tucked Tabby Paws */}
          <ellipse
            cx="32"
            cy="55.2"
            rx="6.5"
            ry="3.6"
            fill="#B8A086"
            stroke="#3B302A"
            strokeWidth="1.9"
          />
          <path
            d="M28.8 54.5 V56.8 M31.8 54.5 V56.8"
            stroke="#3B302A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          <ellipse
            cx="48"
            cy="55.8"
            rx="6.8"
            ry="3.6"
            fill="#B8A086"
            stroke="#3B302A"
            strokeWidth="1.9"
          />
          <path
            d="M45 55 V57.2 M48 55 V57.2"
            stroke="#3B302A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Sleeping Tabby Head resting on front paws */}
          <g className="transition-transform duration-300 group-hover/cat:-rotate-2 origin-center">
            <path
              d="M24 41 C24 32 30.5 27 39.5 27 C48.5 27 55 32 55 41 C55 48.5 49 53.5 39.5 53.5 C30 53.5 24 48.5 24 41 Z"
              fill="#A68E74"
              stroke="#3B302A"
              strokeWidth="2"
            />

            {/* Left Ear */}
            <path
              d="M25.5 34.5 L23 22.5 C22.8 21.5 24 20.8 24.8 21.5 L33.5 28.2 Z"
              fill="#A68E74"
              stroke="#3B302A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M25.8 31.5 L24.6 24.5 L30.5 28.8 Z" fill="#E8A5AC" />

            {/* Right Ear */}
            <path
              d="M53.5 34.5 L56 22.5 C56.2 21.5 55 20.8 54.2 21.5 L45.5 28.2 Z"
              fill="#A68E74"
              stroke="#3B302A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M53.2 31.5 L54.4 24.5 L48.5 28.8 Z" fill="#E8A5AC" />

            {/* Signature Tabby Forehead Stripes */}
            <path
              d="M36 28.2 L36.8 33.5 M39.5 27.6 V34.2 M43 28.2 L42.2 33.5"
              stroke="#3B302A"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Tabby Cheek Stripes */}
            <path
              d="M25.2 40.5 L29 41.2 M25.8 43.5 L29.2 43.8"
              stroke="#3B302A"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M53.8 40.5 L50 41.2 M53.2 43.5 L49.8 43.8"
              stroke="#3B302A"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Peaceful Closed Sleeping Eyes */}
            <path
              d="M30.5 40.2 C31.8 42.4 34.5 42.4 35.8 40.2"
              stroke="#2D231E"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M43.2 40.2 C44.5 42.4 47.2 42.4 48.5 40.2"
              stroke="#2D231E"
              strokeWidth="1.9"
              strokeLinecap="round"
            />

            {/* Cream Muzzle / Chin Puffs */}
            <ellipse cx="37" cy="46.5" rx="3.8" ry="2.6" fill="#F5ECE0" />
            <ellipse cx="42" cy="46.5" rx="3.8" ry="2.6" fill="#F5ECE0" />

            {/* Cute Terracotta-Pink Nose */}
            <path
              d="M37.8 44.2 H41.2 L39.5 46.2 Z"
              fill="#DE7E80"
              stroke="#3B302A"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />

            {/* Tiny peaceful mouth 'w' */}
            <path
              d="M36.8 47.2 C37.8 48.2 39.2 47.8 39.5 46.6 C39.8 47.8 41.2 48.2 42.2 47.2"
              stroke="#3B302A"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Whiskers */}
            <path
              d="M19.5 44.5 H25 M20.5 47.2 H25.5"
              stroke="#3B302A"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M54 44.5 H59.5 M53.5 47.2 H58.5"
              stroke="#3B302A"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </button>
  );
}

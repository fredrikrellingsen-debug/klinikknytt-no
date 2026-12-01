'use client';

import React from 'react';
import type { ClinicTemplateSlug } from '@/data/klinikkMaler';

export function KlinikkBrandMark({
  slug,
  short,
  accent,
  size = 44,
}: {
  slug: ClinicTemplateSlug;
  short: string;
  accent: string;
  size?: number;
}) {
  if (slug === 'tannklinikk') {
    // Klassisk, tillitsvekkende serif-segl med rent medisinsk kors-emblem
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="44" height="44" rx="10" fill={accent} />
        <rect
          x="6"
          y="6"
          width="36"
          height="36"
          rx="7"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
        />
        <path
          d="M24 11V17M21 14H27"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <text
          x="24"
          y="33"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12"
          fontWeight="800"
          fontFamily="Georgia, serif"
          letterSpacing="0.06em"
        >
          {short}
        </text>
      </svg>
    );
  }

  if (slug === 'fysio-kiropraktor') {
    // Skarp 0px geometrisk prestasjons- og bevegelseslogo
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="44" height="44" fill={accent} />
        <path
          d="M2 36L18 20L27 29L46 10"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="3.5"
        />
        <rect x="6" y="15" width="36" height="18" fill="#090d16" fillOpacity="0.82" />
        <text
          x="24"
          y="28"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11.5"
          fontWeight="900"
          letterSpacing="0.1em"
        >
          {short}
        </text>
      </svg>
    );
  }

  if (slug === 'privatklinikk') {
    // Rolig nordisk sirkelmerke med myk bue og tydelig monogram
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="24" cy="24" r="22" fill={accent} />
        <circle
          cx="24"
          cy="24"
          r="17.5"
          stroke="rgba(255,255,255,0.32)"
          strokeWidth="1.5"
        />
        <path
          d="M17 16C19.5 13.8 28.5 13.8 31 16"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="24"
          y="29.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="0.08em"
        >
          {short}
        </text>
      </svg>
    );
  }

  // Optiker & Lokalklinikk: Varm avrundet Bento-logo med fokus-linse
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="44" height="44" rx="14" fill={accent} />
      <circle
        cx="24"
        cy="24"
        r="14"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2"
      />
      <circle cx="34" cy="14" r="3" fill="rgba(255,255,255,0.65)" />
      <text
        x="24"
        y="28"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="11.5"
        fontWeight="900"
        letterSpacing="0.06em"
      >
        {short}
      </text>
    </svg>
  );
}

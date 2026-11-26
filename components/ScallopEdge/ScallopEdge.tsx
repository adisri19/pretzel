'use client';

import React, { useId } from 'react';

interface ScallopEdgeProps {
  variant?: 'scallop' | 'hem';
  fill?: string;
  className?: string;
}

export function ScallopEdge({
  variant = 'scallop',
  fill,
  className,
}: ScallopEdgeProps) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'hem') {
    const patternId = `tp-hem-${uid}`;
    const hemFill = fill ?? '#fffdf8';
    return (
      <svg
        width="100%"
        height="14"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <pattern id={patternId} width="44" height="14" patternUnits="userSpaceOnUse">
            <path d="M0 0H44V2A22 11 0 0 1 0 2Z" fill={hemFill} />
            <path d="M0 2A22 11 0 0 0 44 2" fill="none" stroke="#2a170e" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="100%" height="14" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  const patternId = `tp-scallop-${uid}`;
  const scallopFill = fill ?? '#fbe3b4';

  return (
    <svg
      width="100%"
      height="40"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id={patternId} width="76" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 40V27A38 25 0 0 1 76 27V40Z" fill={scallopFill} />
          <path d="M0 27A38 25 0 0 1 76 27" fill="none" stroke="#2a170e" strokeWidth="3" />
          <path
            d="M11 33A27 19 0 0 1 65 33"
            fill="none"
            stroke="#2a170e"
            strokeWidth="1.6"
            strokeDasharray="3.5 5.5"
            strokeLinecap="round"
            opacity=".42"
          />
        </pattern>
      </defs>
      <rect width="100%" height="40" fill={`url(#${patternId})`} />
    </svg>
  );
}

import React from 'react';

// Lightweight waves background inspired by shadcn/21st.dev presets
// Renders a gradient backdrop with animated svg waves
export default function WavesBackground({ className = '', children }) {
  return (
    <div className={`relative min-h-screen overflow-hidden ${className}`}>
      {/* gradient backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sky-900 via-slate-900 to-slate-950" />

      {/* animated gradient fallback layer */}
      <div className="animated-gradient" aria-hidden="true" />

      {/* radial glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />

      {/* pure CSS moving waves (fallback that always animates) */}
      <div className="wave" aria-hidden="true" />
      <div className="wave2" aria-hidden="true" />

      {/* svg waves */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36rem] w-full"
        viewBox="0 0 1440 600"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path
          fill="url(#grad)"
          d="M0,480 C240,420 480,540 720,510 C960,480 1200,360 1440,420 L1440,600 L0,600 Z"
        >
          <animate
            attributeName="d"
            dur="12s"
            repeatCount="indefinite"
            values="
              M0,480 C240,420 480,540 720,510 C960,480 1200,360 1440,420 L1440,600 L0,600 Z;
              M0,500 C240,460 480,520 720,500 C960,480 1200,420 1440,440 L1440,600 L0,600 Z;
              M0,480 C240,420 480,540 720,510 C960,480 1200,360 1440,420 L1440,600 L0,600 Z
            "
          />
        </path>
      </svg>

      {/* content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

"use client";

import { siteConfig } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function CvDownloadButton() {
  return (
    <div className="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 md:right-8 md:bottom-8">
      <MagneticButton
        href={siteConfig.cv}
        download={siteConfig.cvFileName}
        className="min-h-12! px-4! text-sm shadow-[0_14px_36px_rgba(18,22,28,0.18)] md:min-h-13! md:px-5!"
        aria-label="Download CV"
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden
          className="h-4 w-4 shrink-0"
        >
          <path
            d="M10 3.5v8.2m0 0 3.1-3.1M10 11.7 6.9 8.6M4.5 13.8v.9A1.8 1.8 0 0 0 6.3 16.5h7.4a1.8 1.8 0 0 0 1.8-1.8v-.9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="sm:hidden">Download CV</span>
        <span className="hidden sm:inline">Download CV</span>
      </MagneticButton>
    </div>
  );
}

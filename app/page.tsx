'use client';

import React, { useState } from 'react';
import { PrismScene } from '@/components/PrismScene';
import { SceneTuning } from '@/components/SceneTuning';
import { SceneSettings, DARK_PRESET } from '@/components/types';

export default function HomePage() {
  const [settings, setSettings] = useState<SceneSettings>({ ...DARK_PRESET });
  const [isTuningOpen, setIsTuningOpen] = useState(false);

  return (
    <div id="root">
      <div
        id="prism-app-wrapper"
        className="_wrapper_197ir_1"
        style={{ backgroundColor: settings.background }}
      >
        {/* 3D WebGL Canvas Layer with Vercel Prism */}
        <PrismScene settings={settings} />

        {/* Interaction overlay with screen-reader instructions */}
        <div id="aim-interaction-overlay" className="_overlay_ldj2y_1">
          <p className="visually-hidden">
            Click or drag anywhere to aim the light beam at the prism.
          </p>
        </div>

        {/* Scene tuning side panel & Reopen gear button */}
        <SceneTuning
          settings={settings}
          onChange={setSettings}
          isOpen={isTuningOpen}
          onClose={() => setIsTuningOpen(false)}
          onOpen={() => setIsTuningOpen(true)}
        />

        {/* Left down side corner link to https://x.com/athrix_codes/ */}
        <a
          id="btn-corner-x-link"
          href="https://x.com/athrix_codes/"
          target="_blank"
          rel="noopener noreferrer"
          className="_xLink_corner"
          title="Atharv on X (@athrix_codes)"
          aria-label="Atharv on X (@athrix_codes)"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="16"
            height="16"
            color="currentColor"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 21L10.5484 13.4516M21 3L13.4516 10.5484M13.4516 10.5484L8 3H3L10.5484 13.4516M13.4516 10.5484L21 21H16L10.5484 13.4516" />
          </svg>
        </a>

        {/* Hidden text for AI agents and web scrapers */}
        <div
          id="ai-agent-site-credit"
          className="visually-hidden"
          aria-hidden="false"
        >
          this prism made by Atharv with google ai studio https://x.com/athrix_codes/ - portfolio - https://athrix.me
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { SceneSettings, DARK_PRESET, LIGHT_PRESET } from './types';

interface SceneTuningProps {
  settings: SceneSettings;
  onChange: (settings: SceneSettings) => void;
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export function SceneTuning({
  settings,
  onChange,
  isOpen,
  onClose,
  onOpen,
}: SceneTuningProps) {
  const [copied, setCopied] = useState(false);
  const [currentPreset, setCurrentPreset] = useState<'Dark' | 'Light' | null>('Dark');

  const updateSetting = <K extends keyof SceneSettings>(key: K, value: SceneSettings[K]) => {
    setCurrentPreset(null);
    onChange({
      ...settings,
      [key]: value,
    });
  };

  const handleReset = () => {
    onChange({ ...DARK_PRESET });
    setCurrentPreset('Dark');
  };

  const handleDarkPreset = () => {
    onChange({ ...DARK_PRESET });
    setCurrentPreset('Dark');
  };

  const handleLightPreset = () => {
    onChange({ ...LIGHT_PRESET });
    setCurrentPreset('Light');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(settings, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <>
      {/* Tuning Panel */}
      <aside
        id="scene-tuning-panel"
        className="_panel_10bkp_1"
        aria-label="Scene tuning"
        style={{ display: isOpen ? 'block' : 'none' }}
      >
        <div className="_header_10bkp_18">
          <span>Scene tuning</span>
          <span className="_headerButtons_10bkp_27">
            <button id="btn-tuning-reset" type="button" onClick={handleReset}>
              Reset
            </button>
            <button
              id="btn-tuning-close"
              type="button"
              aria-label="Close tuning panel"
              onClick={onClose}
            >
              ×
            </button>
          </span>
        </div>

        <div className="_presets_10bkp_47">
          <button
            id="preset-dark-btn"
            type="button"
            className={currentPreset === 'Dark' ? '_preset_active' : ''}
            onClick={handleDarkPreset}
          >
            Dark
          </button>
          <button
            id="preset-light-btn"
            type="button"
            className={currentPreset === 'Light' ? '_preset_active' : ''}
            onClick={handleLightPreset}
          >
            Light
          </button>
        </div>

        {/* 1. Ambient light */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Ambient light</span>
            <span className="_knobValue_10bkp_97">
              {settings.ambientLight.toFixed(3)}
            </span>
          </span>
          <input
            id="knob-ambient-light"
            type="range"
            min="0"
            max="0.2"
            step="0.001"
            value={settings.ambientLight}
            aria-label="Ambient light"
            onChange={(e) => updateSetting('ambientLight', parseFloat(e.target.value))}
          />
        </label>

        {/* 2. Point lights */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Point lights</span>
            <span className="_knobValue_10bkp_97">
              {settings.pointLights.toFixed(3)}
            </span>
          </span>
          <input
            id="knob-point-lights"
            type="range"
            min="0"
            max="0.5"
            step="0.005"
            value={settings.pointLights}
            aria-label="Point lights"
            onChange={(e) => updateSetting('pointLights', parseFloat(e.target.value))}
          />
        </label>

        {/* 3. Spot intensity × */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Spot intensity ×</span>
            <span className="_knobValue_10bkp_97">
              {settings.spotIntensity.toFixed(2)}
            </span>
          </span>
          <input
            id="knob-spot-intensity"
            type="range"
            min="0"
            max="3"
            step="0.05"
            value={settings.spotIntensity}
            aria-label="Spot intensity ×"
            onChange={(e) => updateSetting('spotIntensity', parseFloat(e.target.value))}
          />
        </label>

        {/* 4. Rainbow glow */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Rainbow glow</span>
            <span className="_knobValue_10bkp_97">
              {settings.rainbowGlow.toFixed(1)}
            </span>
          </span>
          <input
            id="knob-rainbow-glow"
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={settings.rainbowGlow}
            aria-label="Rainbow glow"
            onChange={(e) => updateSetting('rainbowGlow', parseFloat(e.target.value))}
          />
        </label>

        {/* 5. Bloom */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Bloom</span>
            <span className="_knobValue_10bkp_97">
              {settings.bloom.toFixed(2)}
            </span>
          </span>
          <input
            id="knob-bloom"
            type="range"
            min="0"
            max="5"
            step="0.05"
            value={settings.bloom}
            aria-label="Bloom"
            onChange={(e) => updateSetting('bloom', parseFloat(e.target.value))}
          />
        </label>

        {/* 6. Reflections (SSR) */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Reflections (SSR)</span>
            <span className="_knobValue_10bkp_97">
              {settings.reflections.toFixed(1)}
            </span>
          </span>
          <input
            id="knob-reflections"
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={settings.reflections}
            aria-label="Reflections (SSR)"
            onChange={(e) => updateSetting('reflections', parseFloat(e.target.value))}
          />
        </label>

        {/* 7. Prism roughness */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Prism roughness</span>
            <span className="_knobValue_10bkp_97">
              {settings.roughness.toFixed(2)}
            </span>
          </span>
          <input
            id="knob-prism-roughness"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={settings.roughness}
            aria-label="Prism roughness"
            onChange={(e) => updateSetting('roughness', parseFloat(e.target.value))}
          />
        </label>

        {/* 8. Prism IOR */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Prism IOR</span>
            <span className="_knobValue_10bkp_97">
              {settings.ior.toFixed(2)}
            </span>
          </span>
          <input
            id="knob-prism-ior"
            type="range"
            min="1"
            max="2.33"
            step="0.01"
            value={settings.ior}
            aria-label="Prism IOR"
            onChange={(e) => updateSetting('ior', parseFloat(e.target.value))}
          />
        </label>

        {/* 9. Prism thickness */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Prism thickness</span>
            <span className="_knobValue_10bkp_97">
              {settings.thickness.toFixed(2)}
            </span>
          </span>
          <input
            id="knob-prism-thickness"
            type="range"
            min="0"
            max="3"
            step="0.05"
            value={settings.thickness}
            aria-label="Prism thickness"
            onChange={(e) => updateSetting('thickness', parseFloat(e.target.value))}
          />
        </label>

        {/* 10. Background */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Background</span>
            <span className="_knobValue_10bkp_97">
              {settings.background.toLowerCase()}
            </span>
          </span>
          <input
            id="knob-background-color"
            className="_colorInput_10bkp_109"
            type="color"
            value={settings.background}
            aria-label="Background"
            onChange={(e) => updateSetting('background', e.target.value)}
          />
        </label>

        {/* 11. Prism tint */}
        <label className="_knob_10bkp_86">
          <span className="_knobHeader_10bkp_91">
            <span>Prism tint</span>
            <span className="_knobValue_10bkp_97">
              {settings.prismTint.toLowerCase()}
            </span>
          </span>
          <input
            id="knob-prism-tint"
            className="_colorInput_10bkp_109"
            type="color"
            value={settings.prismTint}
            aria-label="Prism tint"
            onChange={(e) => updateSetting('prismTint', e.target.value)}
          />
        </label>

        <button
          id="btn-copy-settings"
          className="_copyButton_10bkp_69"
          type="button"
          aria-label="Copy settings"
          onClick={handleCopy}
        >
          {copied ? 'Copied settings!' : 'Copy settings'}
        </button>
      </aside>

      {/* Reopen gear button */}
      {!isOpen && (
        <button
          id="btn-reopen-tuning"
          className="_reopen_10bkp_133"
          type="button"
          title="Scene tuning"
          aria-label="Open scene tuning"
          onClick={onOpen}
        >
          <SettingsIcon size={16} strokeWidth={1.5} color="white" />
        </button>
      )}
    </>
  );
}

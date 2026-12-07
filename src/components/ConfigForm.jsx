import React from 'react';
import { Sliders, Sparkles } from 'lucide-react';
import { CHARACTER_OPTIONS } from '../constants/presets';

const MIN_LENGTH = 4;
const MAX_LENGTH = 128;

export default function ConfigForm({
  options,
  count,
  onCountChange,
  onUpdateOption,
  onToggleOption,
  onGenerate,
  hasSelectedCharacterSet,
}) {
  const handleManualLengthChange = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      onUpdateOption('length', '');
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      onUpdateOption('length', Math.min(MAX_LENGTH, Math.max(1, parsed)));
    }
  };

  const handleLengthBlur = () => {
    const current = Number(options.length);
    if (!current || current < MIN_LENGTH) {
      onUpdateOption('length', MIN_LENGTH);
    } else if (current > MAX_LENGTH) {
      onUpdateOption('length', MAX_LENGTH);
    }
  };

  return (
    <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-white font-semibold">
          <Sliders className="w-4 h-4 text-indigo-400" />
          <h2>Generator Configuration</h2>
        </div>
        {!hasSelectedCharacterSet && (
          <span className="text-xs text-amber-400">
            Select at least one character type below
          </span>
        )}
      </div>

      {/* String Length: Manual Entry + Slider */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="length-input" className="text-slate-300 text-sm font-medium">
            String Length ({MIN_LENGTH}–{MAX_LENGTH})
          </label>
          <div className="flex items-center gap-2">
            <input
              id="length-input"
              type="number"
              min={MIN_LENGTH}
              max={MAX_LENGTH}
              value={options.length}
              onChange={handleManualLengthChange}
              onBlur={handleLengthBlur}
              aria-label="String length manual input"
              className="w-20 bg-slate-950 border border-slate-700 focus:border-indigo-500 rounded-lg px-2.5 py-1 text-right font-mono text-sm font-bold text-indigo-400 focus:outline-none"
            />
            <span className="text-xs text-slate-400">chars</span>
          </div>
        </div>

        <input
          id="length-slider"
          type="range"
          min={MIN_LENGTH}
          max={MAX_LENGTH}
          value={Number(options.length) || MIN_LENGTH}
          onChange={(e) => onUpdateOption('length', Number(e.target.value))}
          aria-label="String length slider"
          className="w-full accent-indigo-500 cursor-pointer"
        />

        <div className="flex justify-between text-xs text-slate-500">
          <span>4</span>
          <span>32</span>
          <span>64</span>
          <span>128</span>
        </div>
      </div>

      {/* Batch Count & Prefix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="batch-count" className="text-xs font-medium text-slate-400">
            Quantity (Batch Size: 1–50)
          </label>
          <input
            id="batch-count"
            type="number"
            min="1"
            max="50"
            value={count}
            onChange={(e) =>
              onCountChange(Math.min(50, Math.max(1, Number(e.target.value) || 1)))
            }
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="custom-prefix" className="text-xs font-medium text-slate-400">
            Optional Prefix (e.g., <code className="text-slate-300">tok_</code>)
          </label>
          <input
            id="custom-prefix"
            type="text"
            maxLength={20}
            placeholder="None"
            value={options.customPrefix}
            onChange={(e) => onUpdateOption('customPrefix', e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Character Set Toggles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {CHARACTER_OPTIONS.map((item) => (
          <label
            key={item.key}
            className="flex items-center justify-between p-3 rounded-xl bg-slate-950/80 border border-slate-800/90 hover:border-slate-700 cursor-pointer transition"
          >
            <span className="text-sm text-slate-200">{item.label}</span>
            <input
              type="checkbox"
              checked={options[item.key]}
              onChange={() => onToggleOption(item.key)}
              className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
            />
          </label>
        ))}
      </div>

      {/* Explicit Generate Action */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onGenerate}
          disabled={!hasSelectedCharacterSet}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white shadow-lg shadow-indigo-600/20 disabled:shadow-none transition cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Generate Random String{count > 1 ? 's' : ''}
        </button>
      </div>
    </section>
  );
}
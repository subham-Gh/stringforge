import React from 'react';
import { Copy, Check, Download, Layers, Terminal } from 'lucide-react';

export default function OutputPanel({
  outputs,
  error,
  strength,
  copiedIndex,
  copiedAll,
  onCopy,
  onDownload,
}) {
  const hasOutputs = outputs.length > 0;

  return (
    <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Generated Output {hasOutputs ? `(${outputs.length})` : ''}
          </span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            Entropy: <strong>{strength.bits} bits</strong> ({strength.label})
          </span>
        </div>

        {hasOutputs && (
          <div className="flex items-center gap-2">
            {outputs.length > 1 && (
              <button
                type="button"
                onClick={() => onCopy(outputs.join('\n'))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
              >
                {copiedAll ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Layers className="w-3.5 h-3.5" />
                )}
                {copiedAll ? 'Copied All' : 'Copy All'}
              </button>
            )}
            <button
              type="button"
              onClick={() => onDownload('txt')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              .TXT
            </button>
            <button
              type="button"
              onClick={() => onDownload('json')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              .JSON
            </button>
          </div>
        )}
      </div>

      {/* Strength Indicator */}
      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${strength.color}`}
          style={{ width: `${strength.percent}%` }}
        />
      </div>

      {/* Conditional Output State */}
      {error ? (
        <div className="p-4 rounded-xl bg-rose-950/50 border border-rose-800 text-rose-300 text-sm">
          {error}
        </div>
      ) : !hasOutputs ? (
        <div className="flex flex-col items-center justify-center text-center py-10 px-4 rounded-xl bg-slate-950/70 border border-dashed border-slate-800 text-slate-500 space-y-2">
          <Terminal className="w-6 h-6 text-slate-600" />
          <p className="text-sm text-slate-400">No string generated yet</p>
          <p className="text-xs text-slate-500">
            Configure your character options below and click{' '}
            <span className="text-slate-300 font-medium">Generate Random String</span>.
          </p>
        </div>
      ) : (
        <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
          {outputs.map((str, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-3 bg-slate-950 border border-slate-800/90 hover:border-slate-700 rounded-xl px-4 py-3 transition"
            >
              <code className="font-mono text-sm sm:text-base text-indigo-300 break-all select-all">
                {str}
              </code>
              <button
                type="button"
                onClick={() => onCopy(str, idx)}
                className="shrink-0 p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition cursor-pointer"
                aria-label="Copy string"
              >
                {copiedIndex === idx ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
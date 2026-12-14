
import { useState } from "react";
import CryptoPanel from "./components/CryptoPanel";
import Header from "./components/Header";
import OutputPanel from "./components/OutputPanel";
import ConfigForm from "./components/ConfigForm";
import { useStringGenerator } from "./hooks/useStringGenerator";

export default function App() {
  const [activeTool, setActiveTool] = useState("generator");

  const {
    options,
    count,
    setCount,
    outputs,
    error,
    strength,
    hasSelectedCharacterSet,
    copiedIndex,
    copiedAll,
    updateOption,
    toggleOption,
    applyPreset,
    resetAll,
    generate,
    copyToClipboard,
    downloadFile,
  } = useStringGenerator();

  const navigationItems = [
    {
      id: "generator",
      label: "String Generator",
      description: "Create secure random strings",
      icon: "⌘",
    },
    {
      id: "crypto",
      label: "AES Encryption",
      description: "Encrypt and decrypt JSON",
      icon: "◈",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-6 text-slate-100 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">

        {/* Application navigation */}
        <header className="mb-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                StringForge
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Your toolkit for random strings and secure JSON encryption.
              </p>
            </div>

            <span className="w-fit rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">
              ● Client-side processing
            </span>
          </div>

          {/* Modern segmented navigation */}
          <nav
            aria-label="Application tools"
            className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-700/70 bg-slate-900/80 p-2 shadow-xl shadow-black/20 sm:grid-cols-2"
          >
            {navigationItems.map((item) => {
              const isActive = activeTool === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTool(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/40"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-slate-800 text-indigo-300 group-hover:bg-slate-700"
                    }`}
                  >
                    {item.icon}
                  </span>

                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">
                      {item.label}
                    </span>
                    <span
                      className={`mt-0.5 block text-xs ${
                        isActive ? "text-indigo-100" : "text-slate-500"
                      }`}
                    >
                      {item.description}
                    </span>
                  </span>

                  {isActive && (
                    <span className="ml-auto text-sm text-white">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Selected application tool */}
        {activeTool === "generator" ? (
          <div className="mx-auto max-w-3xl space-y-6">
            <Header
              onSelectPreset={applyPreset}
              onReset={resetAll}
            />

            <OutputPanel
              outputs={outputs}
              error={error}
              strength={strength}
              copiedIndex={copiedIndex}
              copiedAll={copiedAll}
              onCopy={copyToClipboard}
              onDownload={downloadFile}
            />

            <ConfigForm
              options={options}
              count={count}
              onCountChange={setCount}
              onUpdateOption={updateOption}
              onToggleOption={toggleOption}
              onGenerate={generate}
              hasSelectedCharacterSet={hasSelectedCharacterSet}
            />
          </div>
        ) : (
          <CryptoPanel />
        )}
      </div>
    </main>
  );
}

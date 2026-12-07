import React from 'react';
import Header from './components/Header';
import OutputPanel from './components/OutputPanel';
import ConfigForm from './components/ConfigForm';
import { useStringGenerator } from './hooks/useStringGenerator';

export default function App() {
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <Header onSelectPreset={applyPreset} onReset={resetAll} />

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
    </div>
  );
}
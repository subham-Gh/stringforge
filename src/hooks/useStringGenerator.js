import { useState, useCallback, useMemo } from 'react';
import { INITIAL_OPTIONS } from '../constants/presets';
import { generateSecureString, calculateStrength } from '../utils/generator';

export function useStringGenerator() {
  const [options, setOptions] = useState(INITIAL_OPTIONS);
  const [count, setCount] = useState(1);
  const [outputs, setOutputs] = useState([]);
  const [error, setError] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const hasSelectedCharacterSet = useMemo(
    () => options.uppercase || options.lowercase || options.numbers || options.symbols,
    [options.uppercase, options.lowercase, options.numbers, options.symbols]
  );

  const strength = useMemo(
    () => calculateStrength(options.length, options),
    [options]
  );

  const updateOption = useCallback((key, value) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
    setError('');
  }, []);

  const toggleOption = useCallback((key) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
    setError('');
  }, []);

  const runGeneration = useCallback(
    (targetOptions, targetCount) => {
      try {
        setError('');
        const batch = Array.from({ length: targetCount }, () =>
          generateSecureString(targetOptions)
        );
        setOutputs(batch);
        setCopiedIndex(null);
        setCopiedAll(false);
      } catch (err) {
        setError(err.message);
      }
    },
    []
  );

  const applyPreset = useCallback(
    (presetConfig) => {
      setOptions(presetConfig);
      runGeneration(presetConfig, count);
    },
    [count, runGeneration]
  );

  const resetAll = useCallback(() => {
    setOptions(INITIAL_OPTIONS);
    setCount(1);
    setOutputs([]);
    setError('');
  }, []);

  const generate = useCallback(() => {
    runGeneration(options, count);
  }, [options, count, runGeneration]);

  const copyToClipboard = useCallback(async (text, index = null) => {
    await navigator.clipboard.writeText(text);
    if (index !== null) {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1800);
    } else {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1800);
    }
  }, []);

  const downloadFile = useCallback(
    (format) => {
      if (outputs.length === 0) return;

      const content =
        format === 'json'
          ? JSON.stringify({ generatedAt: new Date().toISOString(), strings: outputs }, null, 2)
          : outputs.join('\n');

      const blob = new Blob([content], {
        type: format === 'json' ? 'application/json' : 'text/plain',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `random-strings-${Date.now()}.${format}`;
      a.click();
      URL.revokeObjectURL(url);
    },
    [outputs]
  );

  return {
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
  };
}

import { useState } from "react";
import {
  encryptPayload,
  decryptPayload,
} from "../utils/aes";

export default function CryptoPanel() {
  const [mode, setMode] = useState("encrypt");
  const [input, setInput] = useState(
    '{\n  "name": "Subham",\n  "role": "Developer"\n}'
  );
  const [passphrase, setPassphrase] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleProcess = async () => {
    setError("");
    setOutput("");
    setCopied(false);
    setLoading(true);

    try {
      const result =
        mode === "encrypt"
          ? await encryptPayload(input, passphrase)
          : await decryptPayload(input, passphrase);

      setOutput(result);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError("Unable to copy. Please copy the output manually.");
    }
  };

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setInput(
      nextMode === "encrypt"
        ? '{\n  "name": "Subham",\n  "role": "Developer"\n}'
        : ""
    );
    setOutput("");
    setError("");
    setCopied(false);
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError("");
    setCopied(false);
  };

  return (
    <section className="mx-auto max-w-3xl space-y-6">

      {/* Heading */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-sm text-indigo-300">
            ◈ AES-256-GCM
          </span>
          <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm text-emerald-300">
            Secure
          </span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          JSON Encryption Tool
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Encrypt your JSON data with a passphrase and decrypt it whenever
          you need it. Your data is processed locally in your browser.
        </p>
      </div>

      {/* Encrypt / Decrypt tabs */}
      <div className="rounded-xl border border-slate-700/70 bg-slate-900/80 p-1.5">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => changeMode("encrypt")}
            className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
              mode === "encrypt"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/40"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span>🔒</span>
            Encrypt
          </button>

          <button
            type="button"
            onClick={() => changeMode("decrypt")}
            className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
              mode === "decrypt"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/40"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span>🔓</span>
            Decrypt
          </button>
        </div>
      </div>

      {/* Input editor */}
      <div className="overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/80 shadow-xl shadow-black/10">

        <div className="flex flex-col gap-2 border-b border-slate-700/70 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <label
              htmlFor="crypto-input"
              className="block text-sm font-semibold text-slate-100"
            >
              {mode === "encrypt" ? "JSON Input" : "Encrypted Payload"}
            </label>

            <p className="mt-1 text-xs text-slate-500">
              {mode === "encrypt"
                ? "Paste a JSON object or a JSON.stringify() result."
                : "Paste the complete encrypted JSON payload."}
            </p>
          </div>

          <span className="w-fit rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-indigo-300">
            {mode === "encrypt" ? "JSON EDITOR" : "ENCRYPTED JSON"}
          </span>
        </div>

        <div className="p-3 sm:p-4">
          <textarea
            id="crypto-input"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setOutput("");
              setError("");
            }}
            rows={10}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            placeholder={
              mode === "encrypt"
                ? '{\n  "name": "John",\n  "role": "Developer"\n}'
                : "Paste your encrypted payload here..."
            }
            className="min-h-[220px] w-full resize-y rounded-xl border border-slate-700 bg-slate-950/80 p-4 font-mono text-sm leading-7 text-emerald-300 outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-500">
              {input.length} characters
            </p>

            <button
              type="button"
              onClick={handleClear}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              Clear input
            </button>
          </div>
        </div>
      </div>

      {/* Passphrase editor */}
      <div className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-4 shadow-xl shadow-black/10 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <label
              htmlFor="crypto-passphrase"
              className="block text-sm font-semibold text-slate-100"
            >
              Encryption Key / Passphrase
            </label>

            <p className="mt-1 text-xs text-slate-500">
              Use the same passphrase when decrypting.
            </p>
          </div>

          <span className="rounded-md border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-300">
            Minimum 12 characters
          </span>
        </div>

        <div className="relative">
          <input
            id="crypto-passphrase"
            type={showKey ? "text" : "password"}
            value={passphrase}
            onChange={(e) => setPassphrase(e.target.value)}
            placeholder="Enter your secret passphrase"
            autoComplete="new-password"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3.5 pr-20 font-mono text-sm text-white outline-none transition placeholder:font-sans placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />

          <button
            type="button"
            onClick={() => setShowKey((previous) => !previous)}
            aria-label={showKey ? "Hide passphrase" : "Show passphrase"}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-3 py-1.5 text-xs font-semibold text-indigo-300 transition hover:bg-slate-800 hover:text-indigo-200"
          >
            {showKey ? "Hide" : "Show"}
          </button>
        </div>

        <p className="mt-2 text-xs text-slate-500">
          Your passphrase is not included in the encrypted payload.
        </p>
      </div>

      {/* Process button */}
      <button
        type="button"
        onClick={handleProcess}
        disabled={loading || !input.trim() || !passphrase}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-950/40 transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {loading ? (
          <>
            <span className="animate-spin">◌</span>
            Processing...
          </>
        ) : mode === "encrypt" ? (
          <>
            🔒 Encrypt JSON
          </>
        ) : (
          <>
            🔓 Decrypt Payload
          </>
        )}
      </button>

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
        >
          <span className="font-semibold">Error: </span>
          {error}
        </div>
      )}

      {/* Output panel */}
      {output && (
        <div className="overflow-hidden rounded-2xl border border-emerald-500/20 bg-slate-900/90 shadow-xl shadow-black/10">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/70 px-4 py-4">
            <div>
              <h3 className="text-sm font-semibold text-white">
                {mode === "encrypt"
                  ? "Encrypted Output"
                  : "Decrypted JSON"}
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                {mode === "encrypt"
                  ? "Your encrypted JSON payload is ready."
                  : "Your original JSON text has been restored."}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              {copied ? "✓ Copied" : "Copy Output"}
            </button>
          </div>

          <div className="p-3 sm:p-4">
            <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap break-all rounded-xl border border-slate-700 bg-slate-950/80 p-4 font-mono text-sm leading-7 text-emerald-300">
              {output}
            </pre>
          </div>
        </div>
      )}

      {/* Security information */}
      <div className="rounded-xl border border-slate-700/60 bg-slate-900/50 p-4">
        <div className="flex items-start gap-3">
          <span className="text-lg">🛡️</span>
          <div>
            <h4 className="text-sm font-semibold text-slate-200">
              Your data stays in your browser
            </h4>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Encryption and decryption use the browser's Web Crypto API.
              Never share your passphrase, and keep a copy of your encrypted
              payload because it cannot be recovered without the correct key.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

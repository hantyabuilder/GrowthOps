import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: "subtle" | "outline" | "dark";
  className?: string;
}

export function CopyButton({
  text,
  label = "Salin",
  copiedLabel = "Tersalin",
  variant = "outline",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const base =
    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40";

  const styles =
    variant === "dark"
      ? copied
        ? "bg-emerald-600 text-white"
        : "bg-navy-900 text-white hover:bg-navy-800"
      : variant === "subtle"
      ? copied
        ? "bg-emerald-50 text-emerald-700"
        : "bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-navy-900"
      : copied
      ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
      : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-navy-900";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${base} ${styles} ${className}`}
      aria-label={copied ? copiedLabel : label}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

import { Play, RotateCcw, Square, FileText } from "lucide-react";
import type { BriefInput, PrimaryGoal } from "../types/marketing";
import {
  BUDGET_PRESETS,
  PRIMARY_GOAL_OPTIONS,
  SAMPLE_BRIEFS,
  formatRupiah,
} from "../data/presets";

interface BriefPanelProps {
  brief: BriefInput;
  onChange: (next: BriefInput) => void;
  onLoadSample: (index: number) => void;
  sampleIndex: number;
  onRunAll: () => void;
  onStop: () => void;
  onReset: () => void;
  isRunning: boolean;
  hasAnyOutput: boolean;
  validationError?: string | null;
}

export function BriefPanel({
  brief,
  onChange,
  onLoadSample,
  sampleIndex,
  onRunAll,
  onStop,
  onReset,
  isRunning,
  hasAnyOutput,
  validationError,
}: BriefPanelProps) {
  function updateField<K extends keyof BriefInput>(
    key: K,
    value: BriefInput[K]
  ) {
    onChange({ ...brief, [key]: value });
  }

  return (
    <aside
      id="brief-bisnis"
      className="bg-white border border-slate-200 rounded-xl p-5 lg:p-6 flex flex-col gap-5"
    >
      <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-base font-semibold text-navy-900 leading-snug">
            Brief Bisnis
          </h2>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Isi profil produk dan anggaran untuk dibedah oleh 6 agen secara berurutan.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => onLoadSample((sampleIndex + 1) % SAMPLE_BRIEFS.length)}
          disabled={isRunning}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-navy-50 px-3.5 py-2.5 text-xs font-medium text-navy-900 hover:bg-navy-100 hover:border-slate-300 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40"
        >
          <FileText className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>Muat Contoh Brief Bisnis</span>
        </button>
        <div className="flex items-center justify-between text-[11px] text-slate-500 px-0.5">
          <span>Pilihan cepat:</span>
          <div className="flex items-center gap-2">
            {SAMPLE_BRIEFS.map((s, idx) => (
              <button
                key={s.label}
                type="button"
                disabled={isRunning}
                onClick={() => onLoadSample(idx)}
                className={`cursor-pointer transition-colors underline-offset-4 hover:underline disabled:opacity-50 whitespace-nowrap ${
                  sampleIndex === idx && brief.productName === s.data.productName
                    ? "text-emerald-700 font-semibold"
                    : "text-slate-500 hover:text-navy-900"
                }`}
              >
                {idx === 0 ? "SaaS" : idx === 1 ? "Klinik" : "Kopi"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          onRunAll();
        }}
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="productName"
            className="text-xs font-medium text-navy-900"
          >
            Nama Produk / Layanan
          </label>
          <input
            id="productName"
            type="text"
            value={brief.productName}
            onChange={(e) => updateField("productName", e.target.value)}
            placeholder="Contoh: KaryaSync — Software HRIS & Payroll"
            disabled={isRunning}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 disabled:bg-slate-50 disabled:text-slate-500 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="description"
            className="text-xs font-medium text-navy-900"
          >
            Deskripsi & Keunggulan Utama
          </label>
          <textarea
            id="description"
            rows={4}
            value={brief.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Jelaskan cara kerja produk, nilai unik, promo masuk, atau jaminan yang membedakan dari kompetitor..."
            disabled={isRunning}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 disabled:bg-slate-50 disabled:text-slate-500 transition-colors resize-y leading-relaxed"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="targetAudience"
            className="text-xs font-medium text-navy-900"
          >
            Target Audiens & Lokasi Pasar
          </label>
          <textarea
            id="targetAudience"
            rows={2}
            value={brief.targetAudience}
            onChange={(e) => updateField("targetAudience", e.target.value)}
            placeholder="Contoh: Pemilik UMKM & Manajer HR di Jabodetabek, Bandung, Surabaya"
            disabled={isRunning}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 disabled:bg-slate-50 disabled:text-slate-500 transition-colors resize-y leading-relaxed"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="monthlyBudget"
              className="text-xs font-medium text-navy-900"
            >
              Estimasi Anggaran Bulanan (Rp)
            </label>
            <span className="font-mono text-xs font-medium text-emerald-700 tabular-nums">
              {formatRupiah(brief.monthlyBudget)}
            </span>
          </div>
          <input
            id="monthlyBudget"
            type="number"
            min={500000}
            step={500000}
            value={brief.monthlyBudget || ""}
            onChange={(e) =>
              updateField("monthlyBudget", Number(e.target.value || 0))
            }
            placeholder="25000000"
            disabled={isRunning}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-sm text-navy-900 tabular-nums placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 disabled:bg-slate-50 disabled:text-slate-500 transition-colors"
          />
          <div className="grid grid-cols-4 gap-1.5 pt-0.5">
            {BUDGET_PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                disabled={isRunning}
                onClick={() => updateField("monthlyBudget", preset.value)}
                className={`rounded-md py-1.5 px-1 font-mono text-[11px] font-medium tabular-nums transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 ${
                  brief.monthlyBudget === preset.value
                    ? "bg-navy-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy-900"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="primaryGoal"
            className="text-xs font-medium text-navy-900"
          >
            Tujuan Utama
          </label>
          <select
            id="primaryGoal"
            value={brief.primaryGoal}
            onChange={(e) =>
              updateField("primaryGoal", e.target.value as PrimaryGoal)
            }
            disabled={isRunning}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 disabled:bg-slate-50 disabled:text-slate-500 transition-colors cursor-pointer"
          >
            {PRIMARY_GOAL_OPTIONS.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="competitorsOrNotes"
            className="text-xs font-medium text-navy-900"
          >
            Catatan Kompetitor / Promo{" "}
            <span className="text-slate-400 font-normal">(opsional)</span>
          </label>
          <textarea
            id="competitorsOrNotes"
            rows={2}
            value={brief.competitorsOrNotes ?? ""}
            onChange={(e) =>
              updateField("competitorsOrNotes", e.target.value)
            }
            placeholder="Misalnya: uji coba gratis 14 hari, kompetitor utama lebih mahal..."
            disabled={isRunning}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-navy-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 disabled:bg-slate-50 disabled:text-slate-500 transition-colors resize-y leading-relaxed"
          />
        </div>

        {validationError && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 leading-relaxed"
          >
            {validationError}
          </p>
        )}

        <div className="pt-2 flex flex-col gap-2">
          {isRunning ? (
            <button
              type="button"
              onClick={onStop}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900/40"
            >
              <Square className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Hentikan Alur Kerja</span>
            </button>
          ) : (
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Jalankan Full Marketing Team</span>
            </button>
          )}

          {hasAnyOutput && !isRunning && (
            <button
              type="button"
              onClick={onReset}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 hover:text-navy-900 hover:border-slate-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bersihkan Hasil & Mulai Baru</span>
            </button>
          )}
        </div>
      </form>
    </aside>
  );
}

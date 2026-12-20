import { useState } from "react";
import type { AdsOutput } from "../../types/marketing";
import { formatRupiah } from "../../data/presets";
import { CopyButton } from "../CopyButton";

interface AdsTabProps {
  data: AdsOutput;
}

export function AdsTab({ data }: AdsTabProps) {
  const g = data.googleSearchCampaign;
  const s = data.socialAdsCampaign;
  const [matchFilter, setMatchFilter] = useState<string>("Semua");

  const matchTypes = [
    "Semua",
    ...Array.from(new Set(g.highIntentKeywords.map((k) => k.matchType))),
  ];

  const filteredKeywords =
    matchFilter === "Semua"
      ? g.highIntentKeywords
      : g.highIntentKeywords.filter((k) => k.matchType === matchFilter);

  return (
    <div className="flex flex-col gap-8">
      {/* Overview note */}
      <section className="flex flex-col gap-3">
        <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
          {data.campaignStrategyNote}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="rounded-lg border border-slate-200 p-4">
            <div className="text-xs text-slate-500">Google Search Ads</div>
            <div className="font-mono text-lg font-semibold text-navy-900 tabular-nums mt-1">
              {formatRupiah(g.monthlyBudgetRp)}
            </div>
            <div className="text-xs text-slate-600 mt-1">
              {g.biddingStrategy}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <div className="text-xs text-slate-500">
              {s.platforms.join(" · ")}
            </div>
            <div className="font-mono text-lg font-semibold text-navy-900 tabular-nums mt-1">
              {formatRupiah(s.monthlyBudgetRp)}
            </div>
            <div className="text-xs text-slate-600 mt-1">
              {s.adConcepts.length} konsep hook & skrip video siap produksi
            </div>
          </div>
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Google Search Keywords */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Kata Kunci Intent Tinggi — {g.campaignName}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Daftar frase pencarian niat beli spesifik untuk Google Search Ads
            </p>
          </div>
          <CopyButton
            text={g.highIntentKeywords
              .map((k) => `${k.keyword} (${k.matchType}) — ${k.estimatedCpcNote}`)
              .join("\n")}
            label="Salin Kata Kunci"
          />
        </div>

        {/* Interactive filter segmented control */}
        <div className="flex flex-wrap items-center gap-1.5">
          {matchTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setMatchFilter(type)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                matchFilter === type
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy-900"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Kata Kunci</th>
                <th className="py-2.5 px-3">Match Type</th>
                <th className="py-2.5 px-3">Level Intent</th>
                <th className="py-2.5 pl-3">Catatan Estimasi CPC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredKeywords.map((kw, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 pr-4 font-medium text-navy-900">
                    {kw.keyword}
                  </td>
                  <td className="py-3 px-3 font-mono text-xs text-slate-600 whitespace-nowrap">
                    {kw.matchType}
                  </td>
                  <td className="py-3 px-3 text-xs font-medium text-emerald-700 whitespace-nowrap">
                    {kw.intentLevel}
                  </td>
                  <td className="py-3 pl-3 text-xs text-slate-600 font-mono tabular-nums whitespace-nowrap">
                    {kw.estimatedCpcNote}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-2 text-xs text-slate-600 leading-relaxed flex flex-wrap items-baseline justify-between gap-2 border-t border-slate-100">
          <div>
            <span className="font-semibold text-navy-900">
              Kata kunci negatif:{" "}
            </span>
            {g.negativeKeywords.join(" · ")}
          </div>
          <CopyButton
            text={g.negativeKeywords.join(", ")}
            label="Salin Negatif"
            variant="subtle"
          />
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Google Search Ad Variations */}
      <section className="flex flex-col gap-4">
        <h3 className="text-base font-semibold text-navy-900">
          3 Variasi Copy Iklan Google Ads
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {g.adVariations.map((ad, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200 p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-navy-900">
                  Variasi 0{idx + 1} · {ad.label}
                </span>
                <CopyButton
                  text={`Headline: ${ad.headlines.join(" | ")}\nDeskripsi: ${ad.descriptions.join(" ")}\nPath: ${ad.displayPath}\nCallout: ${ad.callout}`}
                  label="Salin Ad Copy"
                  variant="subtle"
                />
              </div>

              {/* Realistic SERP ad preview */}
              <div className="rounded-md bg-slate-50 p-4 flex flex-col gap-1">
                <div className="text-[11px] text-slate-600">
                  <span className="font-semibold text-navy-900">Bersponsor</span>{" "}
                  · domainbisnis.co.id/{ad.displayPath}
                </div>
                <div className="text-base font-medium text-[#1A0DAB] leading-snug">
                  {ad.headlines.join(" | ")}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed mt-0.5 max-w-2xl">
                  {ad.descriptions.join(" ")}
                </p>
                <div className="text-[11px] text-slate-500 mt-1">
                  Callout: {ad.callout}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Meta / TikTok Ads Concepts */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Konsep Hook & Skrip Meta / TikTok Ads
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Targeting: {s.targetingLayers.join(" · ")}
            </p>
          </div>
          <CopyButton
            text={s.adConcepts
              .map(
                (c, i) =>
                  `Konsep ${i + 1}: ${c.title} (${c.format})\nHook 3 Detik: "${c.hook3Seconds}"\nSkrip: ${c.bodyScript}\nVisual: ${c.visualCue}\nCTA: ${c.cta}`
              )
              .join("\n\n")}
            label="Salin Semua Skrip"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {s.adConcepts.map((concept, idx) => (
            <article
              key={idx}
              className="rounded-lg border border-slate-200 p-4 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div>
                  <div className="text-[11px] text-slate-500">
                    {concept.format} · {concept.angle}
                  </div>
                  <h4 className="text-sm font-semibold text-navy-900 mt-0.5 leading-snug">
                    {concept.title}
                  </h4>
                </div>
                <CopyButton
                  text={`Hook: "${concept.hook3Seconds}"\n\nSkrip:\n${concept.bodyScript}\n\nVisual:\n${concept.visualCue}\n\nCTA: ${concept.cta}`}
                  label="Salin"
                  variant="subtle"
                  className="px-2 py-1"
                />
              </div>

              <div className="flex flex-col gap-2.5 text-xs leading-relaxed">
                <div>
                  <span className="font-semibold text-emerald-700 block mb-0.5">
                    Hook 3 Detik Pertama
                  </span>
                  <p className="text-navy-900 font-medium">
                    “{concept.hook3Seconds}”
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-navy-900 block mb-0.5">
                    Skrip Isi
                  </span>
                  <p className="text-slate-700 whitespace-pre-line">
                    {concept.bodyScript}
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-navy-900 block mb-0.5">
                    Arahan Visual
                  </span>
                  <p className="text-slate-600">{concept.visualCue}</p>
                </div>
              </div>

              <div className="mt-auto pt-2.5 border-t border-slate-100 text-xs">
                <span className="font-semibold text-navy-900">CTA: </span>
                <span className="text-emerald-700 font-medium">{concept.cta}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

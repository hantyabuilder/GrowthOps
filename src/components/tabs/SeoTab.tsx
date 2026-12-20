import { useState } from "react";
import type { SeoOutput } from "../../types/marketing";
import { CopyButton } from "../CopyButton";

interface SeoTabProps {
  data: SeoOutput;
}

export function SeoTab({ data }: SeoTabProps) {
  const [channelFilter, setChannelFilter] = useState<string>("Semua");

  const channels = [
    "Semua",
    ...Array.from(new Set(data.calendar14Days.map((d) => d.channel))),
  ];

  const filteredDays =
    channelFilter === "Semua"
      ? data.calendar14Days
      : data.calendar14Days.filter((d) => d.channel === channelFilter);

  const outline = data.pillarArticleOutline;

  return (
    <div className="flex flex-col gap-8">
      {/* Organic Strategy Note & Content Pillars */}
      <section className="flex flex-col gap-3">
        <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
          {data.organicStrategyNote}
        </p>
        <div className="text-xs text-slate-600 pt-1">
          <span className="font-semibold text-navy-900">Pilar Konten: </span>
          {data.contentPillars.join(" · ")}
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* 14-Day Content Calendar */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Kalender Konten Organik 14 Hari
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Rencana eksekusi lintas kanal untuk membangun trafik organik berkelanjutan
            </p>
          </div>
          <CopyButton
            text={data.calendar14Days
              .map(
                (d) =>
                  `Hari ${d.day} | ${d.channel} (${d.format}) — ${d.topic}\nIntent/Hook: ${d.searchIntentOrHook}\nCTA: ${d.cta} | KPI: ${d.kpiFocus}`
              )
              .join("\n\n")}
            label="Salin Kalender"
          />
        </div>

        {/* Channel filter buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          {channels.map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setChannelFilter(ch)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                channelFilter === ch
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy-900"
              }`}
            >
              {ch}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-3">Hari</th>
                <th className="py-2.5 px-3">Kanal / Format</th>
                <th className="py-2.5 px-3">Topik</th>
                <th className="py-2.5 px-3">Intent / Hook</th>
                <th className="py-2.5 pl-3">CTA & KPI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredDays.map((item) => (
                <tr
                  key={item.day}
                  className="hover:bg-slate-50/80 transition-colors align-top"
                >
                  <td className="py-3 pr-3 font-mono font-semibold text-navy-900 tabular-nums whitespace-nowrap">
                    Hari {String(item.day).padStart(2, "0")}
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <div className="font-medium text-navy-900">
                      {item.channel}
                    </div>
                    <div className="text-slate-500 mt-0.5">{item.format}</div>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-800 min-w-[180px] leading-relaxed">
                    {item.topic}
                  </td>
                  <td className="py-3 px-3 text-slate-600 min-w-[180px] leading-relaxed">
                    {item.searchIntentOrHook}
                  </td>
                  <td className="py-3 pl-3 min-w-[160px] leading-relaxed">
                    <div className="text-emerald-700 font-medium">
                      {item.cta}
                    </div>
                    <div className="text-slate-500 mt-0.5">
                      KPI: {item.kpiFocus}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* 5 Pillar Article Ideas */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              5 Ide Artikel Pilar & Programmatic SEO
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Dipetakan berdasarkan search intent dan tahap funnel
            </p>
          </div>
          <CopyButton
            text={data.pillarArticleIdeas
              .map(
                (a, i) =>
                  `${i + 1}. ${a.title}\nKeyword: ${a.primaryKeyword} | Intent: ${a.searchIntent} | Funnel: ${a.funnelStage}\nSudut Trafik: ${a.trafficAngle}`
              )
              .join("\n\n")}
            label="Salin Ide SEO"
          />
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {data.pillarArticleIdeas.map((idea, idx) => (
            <div
              key={idx}
              className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
            >
              <div className="flex flex-col gap-1 max-w-2xl">
                <h4 className="text-sm font-semibold text-navy-900">
                  0{idx + 1}. {idea.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {idea.trafficAngle}
                </p>
              </div>
              <div className="text-xs text-slate-500 sm:text-right shrink-0">
                <div className="font-mono text-navy-900 font-medium">
                  {idea.primaryKeyword}
                </div>
                <div className="mt-0.5">
                  {idea.searchIntent} · {idea.funnelStage}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Pillar Article Deep Outline */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Kerangka Artikel Edukasi Mendalam
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Kata kunci target:{" "}
              <span className="font-mono text-navy-900 font-medium">
                {outline.targetKeyword}
              </span>{" "}
              · Estimasi panjang: {outline.wordCountTarget}
            </p>
          </div>
          <CopyButton
            text={`${outline.title}\nMeta: ${outline.metaDescription}\nKeyword: ${outline.targetKeyword}\n\n${outline.sections
              .map(
                (sec, i) =>
                  `H2 ${i + 1}: ${sec.heading}\n${sec.keyPoints
                    .map((kp) => `- ${kp}`)
                    .join("\n")}\nInternal Link: ${sec.internalLinkIdea}`
              )
              .join("\n\n")}\n\nFAQ:\n${outline.faqQuestions
              .map((q) => `- ${q}`)
              .join("\n")}`}
            label="Salin Kerangka"
          />
        </div>

        <div className="rounded-lg border border-slate-200 p-5 flex flex-col gap-5">
          <div className="border-b border-slate-100 pb-4">
            <h4 className="text-lg font-semibold text-navy-900 leading-snug">
              {outline.title}
            </h4>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              <span className="font-semibold text-navy-900">
                Meta description:{" "}
              </span>
              {outline.metaDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {outline.sections.map((sec, idx) => (
              <div key={idx} className="flex flex-col gap-1.5">
                <h5 className="text-sm font-semibold text-navy-900">
                  H2 · {sec.heading}
                </h5>
                <ul className="text-xs text-slate-700 leading-relaxed list-disc pl-4 space-y-1 marker:text-emerald-600">
                  {sec.keyPoints.map((kp, i) => (
                    <li key={i}>{kp}</li>
                  ))}
                </ul>
                <div className="text-[11px] text-slate-500 pt-1">
                  Internal link: {sec.internalLinkIdea}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h5 className="text-xs font-semibold text-navy-900 mb-2">
              Bagian FAQ yang Disarankan
            </h5>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-slate-700 list-disc pl-4 marker:text-slate-400">
              {outline.faqQuestions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

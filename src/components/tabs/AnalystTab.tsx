import { CheckCircle2, AlertTriangle, AlertCircle } from "lucide-react";
import type { AnalystOutput } from "../../types/marketing";
import { CopyButton } from "../CopyButton";

interface AnalystTabProps {
  data: AnalystOutput;
}

function getAlignmentDisplay(status: string) {
  const s = status.toLowerCase();
  if (s.includes("selaras") && !s.includes("belum")) {
    return {
      icon: CheckCircle2,
      textClass: "text-emerald-700",
      label: status,
    };
  }
  if (s.includes("prioritas") || s.includes("kritis") || s.includes("belum")) {
    return {
      icon: AlertCircle,
      textClass: "text-red-700",
      label: status,
    };
  }
  return {
    icon: AlertTriangle,
    textClass: "text-amber-700",
    label: status,
  };
}

export function AnalystTab({ data }: AnalystTabProps) {
  return (
    <div className="flex flex-col gap-8">
      {/* Executive Campaign Summary */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Laporan Ringkasan Eksekutif Kampanye
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Hasil audit menyeluruh terhadap konsistensi pesan dan efisiensi anggaran Agen 1–5
            </p>
          </div>
          <CopyButton
            text={`Ringkasan Eksekutif:\n${data.executiveCampaignSummary}\n\nCatatan Efisiensi Anggaran:\n${data.budgetEfficiencyNotes}`}
            label="Salin Ringkasan"
          />
        </div>
        <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
          {data.executiveCampaignSummary}
        </p>
        <div className="rounded-lg border border-slate-200 bg-navy-50/50 p-4 text-xs text-slate-700 leading-relaxed">
          <span className="font-semibold text-navy-900 block mb-1">
            Evaluasi Efisiensi Anggaran
          </span>
          {data.budgetEfficiencyNotes}
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Target KPI Table */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Tabel Target KPI Kampanye
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Tolok ukur performa utama termasuk CTR, CPC, Conversion Rate, CPA, dan ROAS
            </p>
          </div>
          <CopyButton
            text={data.kpiTargets
              .map(
                (k) =>
                  `${k.metric}: ${k.targetValue} | Kanal: ${k.channel} | Evaluasi: ${k.measurementCadence} (${k.benchmarkContext})`
              )
              .join("\n")}
            label="Salin Tabel KPI"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Metrik</th>
                <th className="py-2.5 px-3 text-right">Target</th>
                <th className="py-2.5 px-3">Kanal</th>
                <th className="py-2.5 px-3">Ritme Evaluasi</th>
                <th className="py-2.5 pl-3">Konteks Benchmark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {data.kpiTargets.map((kpi, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 pr-4 font-semibold text-navy-900 whitespace-nowrap">
                    {kpi.metric}
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                    {kpi.targetValue}
                  </td>
                  <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                    {kpi.channel}
                  </td>
                  <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                    {kpi.measurementCadence}
                  </td>
                  <td className="py-3 pl-3 text-slate-600 leading-relaxed min-w-[200px]">
                    {kpi.benchmarkContext}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Message Alignment Audit */}
      <section className="flex flex-col gap-4">
        <h3 className="text-base font-semibold text-navy-900">
          Audit Keselarasan Pesan Lintas Kanal
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Pasangan Kanal</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Observasi</th>
                <th className="py-2.5 pl-3">Rekomendasi Penyesuaian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs align-top">
              {data.messageAlignmentAudit.map((row, idx) => {
                const display = getAlignmentDisplay(row.alignmentStatus);
                const Icon = display.icon;
                return (
                  <tr
                    key={idx}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3 pr-4 font-semibold text-navy-900 whitespace-nowrap">
                      {row.channelPair}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 font-medium ${display.textClass}`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{display.label}</span>
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-700 leading-relaxed min-w-[200px]">
                      {row.observation}
                    </td>
                    <td className="py-3 pl-3 text-slate-600 leading-relaxed min-w-[200px]">
                      {row.recommendation}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* 2-Week A/B Testing Plan */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Rencana Eksperimen A/B Testing (2 Minggu Pertama)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Hipotesis terukur untuk memvalidasi pesan, visual, dan halaman penawaran terbaik
            </p>
          </div>
          <CopyButton
            text={data.abTestingPlan
              .map(
                (t) =>
                  `${t.experimentCode} — ${t.element} (${t.channel}, ${t.durationDays} hari)\nHipotesis: ${t.hypothesis}\nA: ${t.variantA}\nB: ${t.variantB}\nMetrik: ${t.primaryMetric} | Sukses: ${t.successCriteria}`
              )
              .join("\n\n")}
            label="Salin Rencana Tes"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {data.abTestingPlan.map((exp, idx) => (
            <article
              key={idx}
              className="rounded-lg border border-slate-200 p-4 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div>
                  <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                    {exp.experimentCode} · {exp.channel} · {exp.durationDays}{" "}
                    hari
                  </div>
                  <h4 className="text-sm font-semibold text-navy-900 mt-0.5">
                    {exp.element}
                  </h4>
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">
                <span className="font-semibold text-navy-900">Hipotesis: </span>
                {exp.hypothesis}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-md bg-slate-50 p-3">
                  <div className="font-mono text-[11px] font-semibold text-navy-900 mb-1">
                    Varian A
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {exp.variantA}
                  </p>
                </div>
                <div className="rounded-md bg-emerald-50/60 p-3">
                  <div className="font-mono text-[11px] font-semibold text-emerald-800 mb-1">
                    Varian B
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {exp.variantB}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-600 flex flex-col gap-0.5">
                <div>
                  <span className="font-semibold text-navy-900">
                    Metrik utama:{" "}
                  </span>
                  <span className="font-mono text-emerald-700 font-medium">
                    {exp.primaryMetric}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-navy-900">
                    Kriteria sukses:{" "}
                  </span>
                  {exp.successCriteria}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Week 1 & 2 Execution Checklist */}
      <section className="flex flex-col gap-3">
        <h3 className="text-base font-semibold text-navy-900">
          Daftar Aksi Eksekusi Minggu 1 & 2
        </h3>
        <div className="divide-y divide-slate-100 border-y border-slate-200 text-xs">
          {data.week1And2ActionChecklist.map((item, idx) => (
            <div
              key={idx}
              className="py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4"
            >
              <span className="font-mono text-[11px] font-medium text-emerald-700 w-24 shrink-0">
                {item.week}
              </span>
              <span className="font-semibold text-navy-900 w-40 shrink-0">
                {item.ownerRole}
              </span>
              <span className="text-slate-700 leading-relaxed flex-1">
                {item.actionItem}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

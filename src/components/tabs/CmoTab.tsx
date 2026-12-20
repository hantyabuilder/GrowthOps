import type { CmoOutput } from "../../types/marketing";
import { formatRupiah } from "../../data/presets";
import { CopyButton } from "../CopyButton";

interface CmoTabProps {
  data: CmoOutput;
  monthlyBudget: number;
}

const STAGE_BAR_COLORS = [
  "bg-navy-900",
  "bg-navy-700",
  "bg-emerald-600",
  "bg-emerald-400",
];

export function CmoTab({ data, monthlyBudget }: CmoTabProps) {
  const totalPct = data.funnelBudgetAllocation.reduce(
    (sum, s) => sum + (Number(s.percentage) || 0),
    0
  );

  return (
    <div className="flex flex-col gap-8">
      {/* Executive summary, UVP & Positioning */}
      <section className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Ringkasan Strategi Utama
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Arah makro bisnis, proposisi nilai, dan posisi pasar terhadap kompetitor
            </p>
          </div>
          <CopyButton
            text={`Ringkasan Eksekutif:\n${data.executiveSummary}\n\nUVP:\n${data.uvpStatement}\n\nPositioning:\n${data.positioningStatement}\n\nICP:\n${data.icpSummary}`}
            label="Salin Strategi"
          />
        </div>

        <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
          {data.executiveSummary}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="rounded-lg border border-slate-200 bg-navy-50/50 p-4 flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate-500">
              Nilai Jual Unik (UVP)
            </span>
            <p className="text-sm font-medium text-navy-900 leading-relaxed">
              {data.uvpStatement}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-emerald-50/40 p-4 flex flex-col gap-1.5">
            <span className="text-xs font-medium text-emerald-700">
              Positioning Statement
            </span>
            <p className="text-sm font-medium text-navy-900 leading-relaxed">
              {data.positioningStatement}
            </p>
          </div>
        </div>

        <div className="pt-2 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-semibold text-navy-900">
              Profil Pelanggan Ideal (ICP)
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {data.icpSummary}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-semibold text-navy-900">
              Diferensiasi Kompetitif
            </h4>
            <ul className="flex flex-col gap-1.5 text-sm text-slate-700 leading-relaxed list-disc pl-4 marker:text-emerald-600">
              {data.competitorDifferentiation.map((diff, idx) => (
                <li key={idx}>{diff}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Funnel Budget Allocation */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Alokasi Anggaran per Tahap Funnel
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Total anggaran bulanan{" "}
              <span className="font-mono font-medium text-navy-900 tabular-nums">
                {formatRupiah(monthlyBudget)}
              </span>{" "}
              · Distribusi {totalPct}%
            </p>
          </div>
          <CopyButton
            text={data.funnelBudgetAllocation
              .map(
                (f) =>
                  `${f.stage}: ${f.percentage}% (${formatRupiah(f.budgetRp)}) — ${f.primaryChannels.join(", ")} | ${f.objective}`
              )
              .join("\n")}
            label="Salin Alokasi"
          />
        </div>

        {/* Stacked proportional bar */}
        <div
          className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100"
          role="img"
          aria-label="Grafik batang proporsi anggaran per tahap funnel"
        >
          {data.funnelBudgetAllocation.map((stage, idx) => (
            <div
              key={stage.stage}
              className={`${STAGE_BAR_COLORS[idx % STAGE_BAR_COLORS.length]} transition-all`}
              style={{ width: `${Math.max(Number(stage.percentage) || 0, 2)}%` }}
              title={`${stage.stage}: ${stage.percentage}%`}
            />
          ))}
        </div>

        {/* Legend + table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Tahap Funnel</th>
                <th className="py-2.5 px-3 text-right">Porsi</th>
                <th className="py-2.5 px-3 text-right">Anggaran</th>
                <th className="py-2.5 px-3">Kanal Utama</th>
                <th className="py-2.5 pl-3">Objektif</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {data.funnelBudgetAllocation.map((stage, idx) => (
                <tr key={stage.stage} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 pr-4 font-medium text-navy-900 whitespace-nowrap">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={`inline-block h-2.5 w-2.5 rounded-sm ${STAGE_BAR_COLORS[idx % STAGE_BAR_COLORS.length]}`}
                        aria-hidden="true"
                      />
                      {stage.stage}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-navy-900 whitespace-nowrap">
                    {stage.percentage}%
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums font-medium text-emerald-700 whitespace-nowrap">
                    {formatRupiah(stage.budgetRp)}
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-600">
                    {stage.primaryChannels.join(" · ")}
                  </td>
                  <td className="py-3 pl-3 text-xs text-slate-600 leading-relaxed min-w-[200px]">
                    {stage.objective}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Core Message Pillars */}
      <section className="flex flex-col gap-4">
        <h3 className="text-base font-semibold text-navy-900">
          Pilar Pesan Utama
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.coreMessagePillars.map((pillar, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200 p-4 flex flex-col gap-2"
            >
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                0{idx + 1}. Pilar Komunikasi
              </span>
              <h4 className="text-sm font-semibold text-navy-900 leading-snug">
                {pillar.pillar}
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {pillar.angle}
              </p>
              <p className="text-xs text-slate-500 pt-1 mt-auto border-t border-slate-100">
                Bukti pendukung: {pillar.proofIdea}
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Buyer Personas */}
      <section className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-base font-semibold text-navy-900">
            Peta Persona Pembeli
          </h3>
          <CopyButton
            text={data.buyerPersonas
              .map(
                (p, i) =>
                  `Persona ${i + 1}: ${p.name} (${p.roleAndSegment})\nDemografi: ${p.demographics}\nTujuan: ${p.goals.join("; ")}\nMasalah: ${p.painPoints.join("; ")}\nKeberatan: ${p.objections.join("; ")}\nKanal: ${p.preferredChannels.join(", ")}\nPemicu Beli: ${p.buyingTriggers.join("; ")}`
              )
              .join("\n\n")}
            label="Salin Persona"
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {data.buyerPersonas.map((persona, idx) => (
            <article
              key={idx}
              className="rounded-lg border border-slate-200 p-5 flex flex-col gap-4"
            >
              <div className="border-b border-slate-100 pb-3">
                <div className="text-xs text-slate-500">
                  Persona 0{idx + 1} · {persona.roleAndSegment}
                </div>
                <h4 className="text-base font-semibold text-navy-900 mt-1">
                  {persona.name}
                </h4>
                <p className="text-xs text-slate-600 mt-1">
                  {persona.demographics}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="font-semibold text-navy-900 mb-1.5">
                    Tujuan Utama
                  </div>
                  <ul className="space-y-1 text-slate-700 list-disc pl-4 marker:text-emerald-600">
                    {persona.goals.map((g, i) => (
                      <li key={i}>{g}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-navy-900 mb-1.5">
                    Pain Points
                  </div>
                  <ul className="space-y-1 text-slate-700 list-disc pl-4 marker:text-navy-700">
                    {persona.painPoints.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-navy-900 mb-1.5">
                    Keberatan Pembelian
                  </div>
                  <ul className="space-y-1 text-slate-600 list-disc pl-4 marker:text-slate-400">
                    {persona.objections.map((o, i) => (
                      <li key={i}>{o}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-navy-900 mb-1.5">
                    Pemicu Pembelian
                  </div>
                  <ul className="space-y-1 text-slate-700 list-disc pl-4 marker:text-emerald-600">
                    {persona.buyingTriggers.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                <span className="font-medium text-navy-900">Kanal aktif: </span>
                {persona.preferredChannels.join(" · ")}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

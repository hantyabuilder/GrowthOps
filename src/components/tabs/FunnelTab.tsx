import type { FunnelOutput } from "../../types/marketing";
import { CopyButton } from "../CopyButton";

interface FunnelTabProps {
  data: FunnelOutput;
}

export function FunnelTab({ data }: FunnelTabProps) {
  const lp = data.landingPageWireframe;

  const fullLandingCopy = [
    `[${lp.heroEyebrow}]`,
    lp.heroHeadline,
    lp.heroSubheadline,
    `CTA Utama: ${lp.primaryCta} | CTA Sekunder: ${lp.secondaryCta}`,
    `Trust: ${lp.trustStrip.join(" · ")}`,
    `\nMASALAH: ${lp.problemTitle}`,
    ...lp.problemPoints.map((p) => `- ${p}`),
    `\nSOLUSI & MANFAAT:`,
    ...lp.solutionBenefits.map((b) => `- ${b.title}: ${b.description}`),
    `\nSOCIAL PROOF: ${lp.socialProofSection.sectionTitle}`,
    ...lp.socialProofSection.proofElements.map((e) => `- ${e}`),
    lp.socialProofSection.testimonialTemplate,
    `\nPENANGANAN KEBERATAN:`,
    ...lp.objectionHandling.map((o) => `Q: ${o.question}\nA: ${o.answer}`),
    `\nPENAWARAN & GARANSI:\n${lp.offerAndGuarantee}`,
    `\nCTA PENUTUP:\n${lp.finalCtaHeadline}\n${lp.finalCtaSubheadline}\nTombol: ${lp.finalCtaButton}`,
  ].join("\n");

  return (
    <div className="flex flex-col gap-8">
      {/* Conversion Angle */}
      <section className="flex flex-col gap-2">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Wireframe Teks Landing Page
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Sudut konversi: {data.conversionAngle}
            </p>
          </div>
          <CopyButton text={fullLandingCopy} label="Salin Wireframe LP" />
        </div>
      </section>

      {/* Visual Wireframe Preview */}
      <section className="rounded-xl border border-slate-200 overflow-hidden bg-white">
        {/* Hero Block */}
        <div className="bg-navy-900 text-white p-6 lg:p-8 flex flex-col gap-3">
          <span className="text-xs font-medium text-emerald-400">
            {lp.heroEyebrow}
          </span>
          <h4 className="text-xl lg:text-2xl font-bold leading-tight max-w-2xl">
            {lp.heroHeadline}
          </h4>
          <p className="text-sm text-slate-200 leading-relaxed max-w-2xl">
            {lp.heroSubheadline}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-xs font-semibold text-white">
              {lp.primaryCta}
            </span>
            <span className="inline-flex items-center rounded-md border border-white/25 px-4 py-2 text-xs font-medium text-white/90">
              {lp.secondaryCta}
            </span>
          </div>
          <div className="pt-4 mt-2 border-t border-white/10 text-xs text-slate-300 flex flex-wrap gap-x-4 gap-y-1">
            {lp.trustStrip.map((item, idx) => (
              <span key={idx}>{item}</span>
            ))}
          </div>
        </div>

        {/* Problem & Solution */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 border-b border-slate-200">
          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[11px] text-slate-500">
              Blok 02 · Masalah Audiens
            </span>
            <h5 className="text-sm font-semibold text-navy-900">
              {lp.problemTitle}
            </h5>
            <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed list-disc pl-4 marker:text-slate-400">
              {lp.problemPoints.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[11px] text-slate-500">
              Blok 03 · Solusi & Manfaat
            </span>
            <div className="grid grid-cols-1 gap-3">
              {lp.solutionBenefits.map((b, i) => (
                <div key={i} className="text-xs">
                  <div className="font-semibold text-navy-900">{b.title}</div>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">
                    {b.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="p-6 bg-slate-50/70 border-b border-slate-200 flex flex-col gap-3">
          <span className="font-mono text-[11px] text-slate-500">
            Blok 04 · Social Proof
          </span>
          <h5 className="text-sm font-semibold text-navy-900">
            {lp.socialProofSection.sectionTitle}
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
            {lp.socialProofSection.proofElements.map((el, i) => (
              <div
                key={i}
                className="border border-slate-200 bg-white rounded-md p-3 leading-relaxed"
              >
                {el}
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-600 italic leading-relaxed pt-1">
            {lp.socialProofSection.testimonialTemplate}
          </p>
        </div>

        {/* Objection Handling */}
        <div className="p-6 border-b border-slate-200 flex flex-col gap-3">
          <span className="font-mono text-[11px] text-slate-500">
            Blok 05 · Penanganan Keberatan (FAQ)
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lp.objectionHandling.map((item, i) => (
              <div key={i} className="text-xs flex flex-col gap-1">
                <div className="font-semibold text-navy-900">
                  {item.question}
                </div>
                <p className="text-slate-600 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Offer & Final CTA */}
        <div className="p-6 bg-emerald-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1 max-w-xl">
            <span className="font-mono text-[11px] text-emerald-700">
              Blok 06 · Penawaran, Garansi & CTA Penutup
            </span>
            <h5 className="text-base font-semibold text-navy-900">
              {lp.finalCtaHeadline}
            </h5>
            <p className="text-xs text-slate-700 leading-relaxed">
              {lp.finalCtaSubheadline}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {lp.offerAndGuarantee}
            </p>
          </div>
          <span className="inline-flex items-center justify-center rounded-md bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0">
            {lp.finalCtaButton}
          </span>
        </div>
      </section>

      {/* WhatsApp Follow-Up Sequence */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Urutan Follow-Up WhatsApp (3 Pesan)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Pesan singkat bernada natural untuk mempercepat closing prospek masuk
            </p>
          </div>
          <CopyButton
            text={data.whatsappSequence
              .map(
                (w) =>
                  `--- WA ${w.step} (${w.timing} · ${w.goal}) ---\n${w.messageTemplate}`
              )
              .join("\n\n")}
            label="Salin Semua WA"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {data.whatsappSequence.map((wa) => (
            <div
              key={wa.step}
              className="rounded-lg border border-slate-200 p-4 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div>
                  <div className="font-mono text-[11px] font-medium text-emerald-700">
                    Pesan 0{wa.step} · {wa.timing}
                  </div>
                  <div className="text-xs font-semibold text-navy-900 mt-0.5">
                    {wa.goal}
                  </div>
                </div>
                <CopyButton
                  text={wa.messageTemplate}
                  label="Salin"
                  variant="subtle"
                  className="px-2 py-1"
                />
              </div>
              <div className="rounded-lg bg-[#EEF7F1] border border-[#D4EADF] p-3.5 text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                {wa.messageTemplate}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* Email Follow-Up Sequence */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Urutan Follow-Up Email Marketing (3 Email)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Edukasi nilai, penanganan keraguan, dan penawaran penutup
            </p>
          </div>
          <CopyButton
            text={data.emailSequence
              .map(
                (e) =>
                  `--- Email ${e.step} (${e.timing}) ---\nSubjek: ${e.subjectLine}\nPreview: ${e.previewText}\n\n${e.bodyTemplate}\n\nCTA: ${e.ctaText}`
              )
              .join("\n\n")}
            label="Salin Semua Email"
          />
        </div>

        <div className="flex flex-col gap-4">
          {data.emailSequence.map((email) => (
            <article
              key={email.step}
              className="rounded-lg border border-slate-200 p-5 flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-slate-500">
                    Email 0{email.step} · {email.timing}
                  </div>
                  <h4 className="text-sm font-semibold text-navy-900 mt-0.5">
                    Subjek: {email.subjectLine}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Preview: {email.previewText}
                  </p>
                </div>
                <CopyButton
                  text={`Subjek: ${email.subjectLine}\nPreview: ${email.previewText}\n\n${email.bodyTemplate}\n\nCTA: ${email.ctaText}`}
                  label="Salin Email"
                  variant="subtle"
                />
              </div>
              <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed max-w-3xl">
                {email.bodyTemplate}
              </p>
              <div className="text-xs pt-2 border-t border-slate-100">
                <span className="font-semibold text-navy-900">Tombol CTA: </span>
                <span className="text-emerald-700 font-medium">
                  {email.ctaText}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

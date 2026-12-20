import type { CreativeOutput } from "../../types/marketing";
import { CopyButton } from "../CopyButton";

interface CreativeTabProps {
  data: CreativeOutput;
}

export function CreativeTab({ data }: CreativeTabProps) {
  const identity = data.visualIdentityDirection;

  return (
    <div className="flex flex-col gap-8">
      {/* Visual Identity Direction */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Arahan Identitas Visual
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Panduan konsistensi warna, tipografi, dan gaya foto di seluruh materi kampanye
            </p>
          </div>
          <CopyButton
            text={`Mood & Tone: ${identity.moodAndTone}\nTipografi: ${identity.typographyDirection}\nGaya Fotografi: ${identity.photographyStyle}\nPalet Warna:\n${identity.colorPalette
              .map((c) => `- ${c.name} (${c.hex}): ${c.usage}`)
              .join("\n")}\n\nDo's: ${identity.dos.join("; ")}\nDon'ts: ${identity.donts.join("; ")}`}
            label="Salin Brand Brief"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-lg border border-slate-200 p-4 flex flex-col gap-1">
            <span className="font-semibold text-navy-900">Mood & Tone</span>
            <p className="text-slate-600 leading-relaxed">
              {identity.moodAndTone}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4 flex flex-col gap-1">
            <span className="font-semibold text-navy-900">Arah Tipografi</span>
            <p className="text-slate-600 leading-relaxed">
              {identity.typographyDirection}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4 flex flex-col gap-1">
            <span className="font-semibold text-navy-900">Gaya Fotografi</span>
            <p className="text-slate-600 leading-relaxed">
              {identity.photographyStyle}
            </p>
          </div>
        </div>

        {/* Color swatches */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {identity.colorPalette.map((color, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200 overflow-hidden bg-white flex flex-col"
            >
              <div
                className="h-14 w-full border-b border-slate-100"
                style={{
                  backgroundColor: /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(
                    color.hex.trim()
                  )
                    ? color.hex.trim()
                    : "#0F1F3D",
                }}
              />
              <div className="p-3 flex flex-col gap-0.5">
                <div className="text-xs font-semibold text-navy-900">
                  {color.name}
                </div>
                <div className="font-mono text-[11px] text-slate-500">
                  {color.hex}
                </div>
                <div className="text-[11px] text-slate-600 mt-1 leading-snug">
                  {color.usage}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Do's and Don'ts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/40 p-4">
            <h4 className="font-semibold text-emerald-800 mb-2">
              Wajib Diterapkan (Do’s)
            </h4>
            <ul className="space-y-1 text-slate-700 list-disc pl-4 marker:text-emerald-600 leading-relaxed">
              {identity.dos.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <h4 className="font-semibold text-navy-900 mb-2">
              Harus Dihindari (Don’ts)
            </h4>
            <ul className="space-y-1 text-slate-700 list-disc pl-4 marker:text-slate-400 leading-relaxed">
              {identity.donts.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* 3 Creative Concepts & AI Image Prompts */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              3 Konsep Materi Desain & Prompt Generator Gambar AI
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Prompt berbahasa Inggris siap disalin ke Imagen atau Nano Banana
            </p>
          </div>
          <CopyButton
            text={data.creativeConcepts
              .map(
                (c, i) =>
                  `=== Konsep ${i + 1}: ${c.type} — ${c.title} (${c.aspectRatio}) ===\nTeks Overlay: ${c.hookOverlayText}\nSubteks: ${c.supportingText}\nCTA: ${c.ctaText}\nPrompt AI:\n${c.aiImagePrompt}\nNegative Prompt: ${c.negativePrompt}`
              )
              .join("\n\n")}
            label="Salin Semua Prompt"
          />
        </div>

        <div className="flex flex-col gap-5">
          {data.creativeConcepts.map((concept, idx) => (
            <article
              key={idx}
              className="rounded-xl border border-slate-200 overflow-hidden bg-white grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Styled Typographic Visual Frame Mockup */}
              <div className="lg:col-span-5 bg-navy-900 text-white p-6 flex flex-col justify-between gap-6">
                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span className="font-medium text-emerald-400">
                    {concept.type}
                  </span>
                  <span className="font-mono tabular-nums">
                    {concept.aspectRatio}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="text-lg font-bold leading-snug">
                    {concept.hookOverlayText}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {concept.supportingText}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <span className="inline-flex items-center rounded-md bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white">
                    {concept.ctaText}
                  </span>
                  <span className="text-[11px] text-slate-400 text-right">
                    {concept.targetChannel}
                  </span>
                </div>
              </div>

              {/* Specs & AI Prompt */}
              <div className="lg:col-span-7 p-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <div className="font-mono text-[11px] text-slate-500">
                      Konsep 0{idx + 1} · Model: {concept.recommendedModel}
                    </div>
                    <h4 className="text-base font-semibold text-navy-900 mt-0.5">
                      {concept.title}
                    </h4>
                  </div>
                  <CopyButton
                    text={concept.aiImagePrompt}
                    label="Salin Prompt AI"
                    variant="dark"
                  />
                </div>

                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold text-navy-900">
                    Catatan Tata Letak:{" "}
                  </span>
                  {concept.layoutNotes}
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-navy-900">
                    Prompt Imagen / Nano Banana
                  </span>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-[11px] text-slate-800 leading-relaxed select-all">
                    {concept.aiImagePrompt}
                  </div>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2 text-[11px] text-slate-500">
                  <p className="leading-relaxed">
                    <span className="font-semibold text-slate-700">
                      Negative prompt:{" "}
                    </span>
                    {concept.negativePrompt}
                  </p>
                  <CopyButton
                    text={concept.negativePrompt}
                    label="Salin Negative"
                    variant="subtle"
                    className="px-2 py-1"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

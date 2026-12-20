import type {
  AgentId,
  AgentOutputs,
  BriefInput,
  CmoOutput,
  AdsOutput,
  SeoOutput,
  FunnelOutput,
  CreativeOutput,
  AnalystOutput,
} from "../types/marketing";
import { formatRupiah } from "../data/presets";

export function formatCmoMarkdown(data: CmoOutput): string {
  const lines: string[] = [
    "## 01. Strategi Pemasaran & Persona Pembeli (CMO)",
    "",
    "### Ringkasan Eksekutif",
    data.executiveSummary,
    "",
    "### Nilai Jual Unik (UVP)",
    data.uvpStatement,
    "",
    "### Positioning Statement",
    data.positioningStatement,
    "",
    "### Profil Pelanggan Ideal (ICP)",
    data.icpSummary,
    "",
    "### Diferensiasi terhadap Kompetitor",
    ...data.competitorDifferentiation.map((item) => `- ${item}`),
    "",
    "### Pilar Pesan Utama",
    ...data.coreMessagePillars.map(
      (p) => `- **${p.pillar}**: ${p.angle} (Bukti: ${p.proofIdea})`
    ),
    "",
    "### Peta Persona Pembeli",
  ];

  data.buyerPersonas.forEach((p, idx) => {
    lines.push(
      `\n#### Persona ${idx + 1}: ${p.name} — ${p.roleAndSegment}`,
      `- Demografi: ${p.demographics}`,
      `- Tujuan: ${p.goals.join("; ")}`,
      `- Pain Points: ${p.painPoints.join("; ")}`,
      `- Keberatan Utama: ${p.objections.join("; ")}`,
      `- Kanal Favorit: ${p.preferredChannels.join(", ")}`,
      `- Pemicu Pembelian: ${p.buyingTriggers.join("; ")}`
    );
  });

  lines.push(
    "",
    "### Alokasi Anggaran per Tahap Funnel",
    "| Tahap Funnel | Porsi | Estimasi Anggaran | Kanal Utama | Objektif |",
    "| --- | ---: | ---: | --- | --- |",
    ...data.funnelBudgetAllocation.map(
      (f) =>
        `| ${f.stage} | ${f.percentage}% | ${formatRupiah(f.budgetRp)} | ${f.primaryChannels.join(", ")} | ${f.objective} |`
    )
  );

  return lines.join("\n");
}

export function formatAdsMarkdown(data: AdsOutput): string {
  const g = data.googleSearchCampaign;
  const s = data.socialAdsCampaign;
  const lines: string[] = [
    "## 02. Struktur Kampanye Iklan Berbayar & Ad Copy (Performance Ads)",
    "",
    data.campaignStrategyNote,
    "",
    `### Google Search Ads — ${g.campaignName}`,
    `- Strategi Bidding: ${g.biddingStrategy}`,
    `- Anggaran Bulanan: ${formatRupiah(g.monthlyBudgetRp)}`,
    "",
    "#### Kata Kunci Intent Tinggi",
    "| Kata Kunci | Match Type | Level Intent | Catatan Estimasi CPC |",
    "| --- | --- | --- | --- |",
    ...g.highIntentKeywords.map(
      (k) =>
        `| ${k.keyword} | ${k.matchType} | ${k.intentLevel} | ${k.estimatedCpcNote} |`
    ),
    "",
    `**Kata Kunci Negatif:** ${g.negativeKeywords.join(", ")}`,
    "",
    "#### Variasi Copy Iklan Google Ads",
  ];

  g.adVariations.forEach((v, i) => {
    lines.push(
      `\n**Variasi ${i + 1}: ${v.label}**`,
      `- Headlines: ${v.headlines.join(" | ")}`,
      `- Descriptions: ${v.descriptions.join(" ")}`,
      `- Display Path: ${v.displayPath}`,
      `- Callout: ${v.callout}`
    );
  });

  lines.push(
    "",
    `### Meta / TikTok Ads (${s.platforms.join(", ")})`,
    `- Anggaran Bulanan: ${formatRupiah(s.monthlyBudgetRp)}`,
    `- Lapisan Targeting: ${s.targetingLayers.join("; ")}`,
    "",
    "#### Konsep Hook & Skrip Iklan Sosial"
  );

  s.adConcepts.forEach((c, i) => {
    lines.push(
      `\n**Konsep ${i + 1}: ${c.title}** (${c.format} · ${c.angle})`,
      `- Hook 3 Detik: "${c.hook3Seconds}"`,
      `- Skrip Isi: ${c.bodyScript}`,
      `- Arahan Visual: ${c.visualCue}`,
      `- CTA: ${c.cta}`
    );
  });

  return lines.join("\n");
}

export function formatSeoMarkdown(data: SeoOutput): string {
  const o = data.pillarArticleOutline;
  const lines: string[] = [
    "## 03. Peta Jalan Konten Organik 14 Hari & SEO (Organic Lead)",
    "",
    data.organicStrategyNote,
    "",
    `**Pilar Konten:** ${data.contentPillars.join(" · ")}`,
    "",
    "### Kalender Konten 14 Hari",
    "| Hari | Kanal | Format | Topik | Intent / Hook | CTA | Fokus KPI |",
    "| ---: | --- | --- | --- | --- | --- | --- |",
    ...data.calendar14Days.map(
      (d) =>
        `| ${d.day} | ${d.channel} | ${d.format} | ${d.topic} | ${d.searchIntentOrHook} | ${d.cta} | ${d.kpiFocus} |`
    ),
    "",
    "### 5 Ide Artikel Pilar / Programmatic SEO",
    "| Judul Artikel | Kata Kunci Utama | Search Intent | Tahap Funnel | Sudut Trafik |",
    "| --- | --- | --- | --- | --- |",
    ...data.pillarArticleIdeas.map(
      (a) =>
        `| ${a.title} | ${a.primaryKeyword} | ${a.searchIntent} | ${a.funnelStage} | ${a.trafficAngle} |`
    ),
    "",
    `### Kerangka Artikel Pilar Mendalam: ${o.title}`,
    `- Kata Kunci Target: ${o.targetKeyword}`,
    `- Meta Description: ${o.metaDescription}`,
    `- Target Panjang: ${o.wordCountTarget}`,
    "",
  ];

  o.sections.forEach((sec, idx) => {
    lines.push(
      `#### ${idx + 1}. ${sec.heading}`,
      ...sec.keyPoints.map((kp) => `- ${kp}`),
      `- Ide Internal Link: ${sec.internalLinkIdea}`,
      ""
    );
  });

  lines.push(
    "#### FAQ Artikel",
    ...o.faqQuestions.map((q) => `- ${q}`)
  );

  return lines.join("\n");
}

export function formatFunnelMarkdown(data: FunnelOutput): string {
  const lp = data.landingPageWireframe;
  const lines: string[] = [
    "## 04. Wireframe Landing Page & Follow-Up WA/Email (Funnel Copywriter)",
    "",
    `**Sudut Konversi Utama:** ${data.conversionAngle}`,
    "",
    "### Wireframe Teks Landing Page",
    `- Eyebrow: ${lp.heroEyebrow}`,
    `- Hero Headline: ${lp.heroHeadline}`,
    `- Hero Subheadline: ${lp.heroSubheadline}`,
    `- CTA Utama: ${lp.primaryCta} | CTA Sekunder: ${lp.secondaryCta}`,
    `- Trust Strip: ${lp.trustStrip.join(" · ")}`,
    "",
    `#### Bagian Masalah: ${lp.problemTitle}`,
    ...lp.problemPoints.map((p) => `- ${p}`),
    "",
    "#### Solusi & Manfaat Utama",
    ...lp.solutionBenefits.map((b) => `- **${b.title}**: ${b.description}`),
    "",
    `#### Social Proof: ${lp.socialProofSection.sectionTitle}`,
    ...lp.socialProofSection.proofElements.map((e) => `- ${e}`),
    `- Template Testimoni: ${lp.socialProofSection.testimonialTemplate}`,
    "",
    "#### Penanganan Keberatan (FAQ)",
    ...lp.objectionHandling.map(
      (o) => `- **${o.question}**\n  ${o.answer}`
    ),
    "",
    `#### Penawaran & Garansi`,
    lp.offerAndGuarantee,
    "",
    `#### CTA Penutup`,
    `- Headline: ${lp.finalCtaHeadline}`,
    `- Subheadline: ${lp.finalCtaSubheadline}`,
    `- Tombol CTA: ${lp.finalCtaButton}`,
    "",
    "### Urutan Follow-Up WhatsApp (3 Pesan)",
  ];

  data.whatsappSequence.forEach((w) => {
    lines.push(
      `\n**Pesan WA ${w.step}** (${w.timing} · Tujuan: ${w.goal})`,
      w.messageTemplate
    );
  });

  lines.push("", "### Urutan Follow-Up Email Marketing (3 Email)");
  data.emailSequence.forEach((e) => {
    lines.push(
      `\n**Email ${e.step}** (${e.timing})`,
      `- Subjek: ${e.subjectLine}`,
      `- Preview: ${e.previewText}`,
      `- Isi:\n${e.bodyTemplate}`,
      `- CTA: ${e.ctaText}`
    );
  });

  return lines.join("\n");
}

export function formatCreativeMarkdown(data: CreativeOutput): string {
  const v = data.visualIdentityDirection;
  const lines: string[] = [
    "## 05. Creative Brief & Prompt Generasi Gambar AI (Creative Director)",
    "",
    "### Arahan Identitas Visual",
    `- Mood & Tone: ${v.moodAndTone}`,
    `- Arah Tipografi: ${v.typographyDirection}`,
    `- Gaya Fotografi: ${v.photographyStyle}`,
    `- Palet Warna: ${v.colorPalette.map((c) => `${c.name} (${c.hex} — ${c.usage})`).join("; ")}`,
    `- Do's: ${v.dos.join("; ")}`,
    `- Don'ts: ${v.donts.join("; ")}`,
    "",
    "### 3 Konsep Materi Desain & Prompt AI",
  ];

  data.creativeConcepts.forEach((c, idx) => {
    lines.push(
      `\n#### Konsep ${idx + 1}: ${c.type} — ${c.title}`,
      `- Rasio & Kanal: ${c.aspectRatio} · ${c.targetChannel}`,
      `- Teks Overlay Utama: ${c.hookOverlayText}`,
      `- Teks Pendukung: ${c.supportingText}`,
      `- Teks CTA: ${c.ctaText}`,
      `- Catatan Tata Letak: ${c.layoutNotes}`,
      `- Rekomendasi Model: ${c.recommendedModel}`,
      `- Prompt Gambar AI:\n\`\`\`\n${c.aiImagePrompt}\n\`\`\``,
      `- Negative Prompt: ${c.negativePrompt}`
    );
  });

  return lines.join("\n");
}

export function formatAnalystMarkdown(data: AnalystOutput): string {
  const lines: string[] = [
    "## 06. Laporan Audit Kampanye, Target KPI & A/B Testing (Growth Analyst)",
    "",
    "### Ringkasan Eksekutif Kampanye",
    data.executiveCampaignSummary,
    "",
    "### Catatan Efisiensi Anggaran",
    data.budgetEfficiencyNotes,
    "",
    "### Audit Keselarasan Pesan Lintas Kanal",
    "| Pasangan Kanal | Status | Observasi | Rekomendasi |",
    "| --- | --- | --- | --- |",
    ...data.messageAlignmentAudit.map(
      (a) =>
        `| ${a.channelPair} | ${a.alignmentStatus} | ${a.observation} | ${a.recommendation} |`
    ),
    "",
    "### Tabel Target KPI",
    "| Metrik | Target | Konteks Benchmark | Kanal | Evaluasi |",
    "| --- | ---: | --- | --- | --- |",
    ...data.kpiTargets.map(
      (k) =>
        `| ${k.metric} | ${k.targetValue} | ${k.benchmarkContext} | ${k.channel} | ${k.measurementCadence} |`
    ),
    "",
    "### Rencana Eksperimen A/B Testing (2 Minggu Pertama)",
  ];

  data.abTestingPlan.forEach((t) => {
    lines.push(
      `\n**${t.experimentCode}: ${t.element}** (${t.channel} · ${t.durationDays} hari)`,
      `- Hipotesis: ${t.hypothesis}`,
      `- Varian A: ${t.variantA}`,
      `- Varian B: ${t.variantB}`,
      `- Metrik Utama: ${t.primaryMetric}`,
      `- Kriteria Sukses: ${t.successCriteria}`
    );
  });

  lines.push(
    "",
    "### Checklist Aksi Minggu 1 & 2",
    ...data.week1And2ActionChecklist.map(
      (i) => `- [${i.week}] **${i.ownerRole}**: ${i.actionItem}`
    )
  );

  return lines.join("\n");
}

export function formatAgentSectionMarkdown(
  agentId: AgentId,
  outputs: AgentOutputs
): string {
  switch (agentId) {
    case "cmo":
      return outputs.cmo ? formatCmoMarkdown(outputs.cmo) : "";
    case "ads":
      return outputs.ads ? formatAdsMarkdown(outputs.ads) : "";
    case "seo":
      return outputs.seo ? formatSeoMarkdown(outputs.seo) : "";
    case "funnel":
      return outputs.funnel ? formatFunnelMarkdown(outputs.funnel) : "";
    case "creative":
      return outputs.creative ? formatCreativeMarkdown(outputs.creative) : "";
    case "analyst":
      return outputs.analyst ? formatAnalystMarkdown(outputs.analyst) : "";
  }
}

export function buildMasterPlanDocument(
  brief: BriefInput,
  outputs: AgentOutputs
): string {
  const dateLabel = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const sections: string[] = [
    `# Master Marketing Plan — ${brief.productName}`,
    `Disusun oleh: GrowthOps Multi-Agent Full Marketing Team · ${dateLabel}`,
    "",
    "## Ringkasan Brief Bisnis",
    `- **Nama Produk / Layanan:** ${brief.productName}`,
    `- **Deskripsi & Keunggulan Utama:** ${brief.description}`,
    `- **Target Audiens & Lokasi Pasar:** ${brief.targetAudience}`,
    `- **Estimasi Anggaran Bulanan:** ${formatRupiah(brief.monthlyBudget)}`,
    `- **Tujuan Utama:** ${brief.primaryGoal}`,
    brief.competitorsOrNotes?.trim()
      ? `- **Catatan / Kompetitor:** ${brief.competitorsOrNotes.trim()}`
      : "",
    "",
    "---",
  ].filter((line) => line !== undefined);

  const orderedIds: AgentId[] = [
    "cmo",
    "ads",
    "seo",
    "funnel",
    "creative",
    "analyst",
  ];

  for (const id of orderedIds) {
    const md = formatAgentSectionMarkdown(id, outputs);
    if (md) {
      sections.push("", md, "", "---");
    }
  }

  return sections.join("\n").trim() + "\n";
}

export function triggerFileDownload(
  content: string,
  filename: string,
  mimeType: string
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

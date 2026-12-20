import dotenv from "dotenv";
dotenv.config();

import express from "express";
import fs from "fs";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === "production";
const MODEL_NAME = "gemini-helium";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

type AgentId = "cmo" | "ads" | "seo" | "funnel" | "creative" | "analyst";

interface BriefInput {
  productName: string;
  description: string;
  targetAudience: string;
  monthlyBudget: number;
  primaryGoal: string;
  competitorsOrNotes?: string;
}

const VALID_AGENTS = new Set<AgentId>([
  "cmo",
  "ads",
  "seo",
  "funnel",
  "creative",
  "analyst",
]);

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

function getAgentSystemInstruction(agentId: AgentId): string {
  const baseRule =
    "Anda adalah spesialis pemasaran senior Indonesia yang bekerja dalam tim terpadu 'GrowthOps Multi-Agent Full Marketing Team'. " +
    "Semua output wajib ditulis dalam Bahasa Indonesia yang tajam, strategis, praktis, dan siap dieksekusi oleh bisnis nyata di Indonesia " +
    "(kecuali prompt gambar AI pada Agen 5 yang wajib dalam Bahasa Inggris agar optimal di Imagen / Nano Banana). " +
    "Jangan mengarang testimoni palsu yang mengatasnamakan tokoh nyata; bila mencontohkan testimoni, tandai sebagai '[Template Testimoni]'. " +
    "Pastikan semua angka anggaran Rupiah konsisten dengan anggaran bulanan pengguna.";

  switch (agentId) {
    case "cmo":
      return (
        `${baseRule}\n\n` +
        "Peran Anda: Agen 1 — Chief Marketing Officer / Brand Strategist (Direktur Strategi Pemasaran). " +
        "Bedah produk/jasa secara tajam, definisikan ICP (Ideal Customer Profile), susun UVP dan positioning kompetitif, " +
        "buat 2 buyer persona yang realistis dan mendalam, serta tetapkan alokasi persentase anggaran yang totalnya TEPAT 100% " +
        "untuk 4 tahap funnel: Awareness, Consideration, Conversion, dan Retention (hitung budgetRp secara akurat dari anggaran bulanan)."
      );
    case "ads":
      return (
        `${baseRule}\n\n` +
        "Peran Anda: Agen 2 — Performance Ads & Media Buyer (Spesialis Iklan Berbayar). " +
        "Rancang struktur kampanye Google Search Ads dan Meta/TikTok Ads berdasarkan strategi Agen 1. " +
        "Untuk Google Search Ads, berikan minimal 6 kata kunci intent tinggi (usahakan minimal 5 kata per frase atau frase panjang niat beli spesifik yang sangat relevan untuk pasar Indonesia), " +
        "kata kunci negatif (negative keywords), serta tepat 3 variasi copy iklan Google Ads (masing-masing 3 headline singkat max ~30 karakter & 2 description max ~90 karakter). " +
        "Untuk Meta/TikTok Ads, berikan 3 konsep hook 3 detik & skrip iklan media sosial siap syuting."
      );
    case "seo":
      return (
        `${baseRule}\n\n` +
        "Peran Anda: Agen 3 — SEO & Organic Content Lead (Kepala Konten Organik & SEO). " +
        "Susun peta jalan konten organik jangka menengah yang selaras dengan persona Agen 1 dan kata kunci Agen 2. " +
        "Wajib menghasilkan tepat 14 hari kalender konten (Hari 1 sampai Hari 14) dengan kanal variatif (SEO/Blog, Instagram, TikTok/Reels, LinkedIn/Email), " +
        "tepat 5 ide topik artikel pilar / programmatic SEO berbasis search intent, dan 1 kerangka artikel edukasi mendalam lengkap dengan H2, poin kunci, ide internal link, serta FAQ."
      );
    case "funnel":
      return (
        `${baseRule}\n\n` +
        "Peran Anda: Agen 4 — Conversion & Funnel Copywriter (Penulis Landing Page & Follow-Up). " +
        "Rancang wireframe teks Landing Page berkonversi tinggi yang mencakup Hero Headline, Subheadline, CTA utama & sekunder, trust strip, " +
        "bagian masalah audiens, 3-4 manfaat solusi, struktur social proof (dengan template jelas), 4 penanganan keberatan (Q&A), penawaran/garansi, dan CTA penutup. " +
        "Lengkapi dengan tepat 3 urutan pesan follow-up WhatsApp (siap kirim, natural, tidak kaku) dan tepat 3 urutan email marketing agar prospek segera closing."
      );
    case "creative":
      return (
        `${baseRule}\n\n` +
        "Peran Anda: Agen 5 — Creative & Visual Director (Pengarah Kreatif & Aset Visual). " +
        "Terjemahkan strategi, hook iklan, dan pesan landing page dari Agen 1–4 menjadi arahan visual yang konsisten. " +
        "Berikan palet warna hex yang harmonis (3-4 warna), arah tipografi, gaya fotografi, panduan Do's & Don'ts. " +
        "Buat tepat 3 konsep materi desain: (1) Banner Iklan, (2) Carousel Edukasi, dan (3) Thumbnail Video. " +
        "Setiap konsep wajib menyertakan teks overlay di dalam gambar (Bahasa Indonesia), catatan tata letak, dan prompt Bahasa Inggris yang kaya detail & siap pakai untuk Imagen / Nano Banana (subjek, komposisi, pencahayaan, mood, kamera, warna, tanpa typo/watermark)."
      );
    case "analyst":
      return (
        `${baseRule}\n\n` +
        "Peran Anda: Agen 6 — Growth Analyst & KPI Auditor (Analis Pertumbuhan & Auditor Kampanye). " +
        "Audit seluruh rencana dari Agen 1–5 secara objektif: periksa keselarasan pesan lintas kanal (Iklan vs Landing Page, SEO vs Persona, Visual vs Brand Voice, Follow-Up vs Penawaran). " +
        "Susun laporan ringkasan eksekutif kampanye yang realistis sesuai anggaran pengguna, " +
        "tabel target KPI lengkap (wajib mencakup CTR, CPC, Conversion Rate, CPA, ROAS, dan metrik relevan tambahan seperti CPL/Retention), " +
        "tepat 4-5 skenario eksperimen A/B testing untuk 2 minggu pertama, serta checklist aksi Minggu 1 dan Minggu 2."
      );
  }
}

function getAgentSchema(agentId: AgentId): Record<string, unknown> {
  switch (agentId) {
    case "cmo":
      return {
        type: "object",
        properties: {
          executiveSummary: { type: "string" },
          uvpStatement: { type: "string" },
          positioningStatement: { type: "string" },
          icpSummary: { type: "string" },
          competitorDifferentiation: {
            type: "array",
            items: { type: "string" },
          },
          coreMessagePillars: {
            type: "array",
            items: {
              type: "object",
              properties: {
                pillar: { type: "string" },
                angle: { type: "string" },
                proofIdea: { type: "string" },
              },
              required: ["pillar", "angle", "proofIdea"],
            },
          },
          buyerPersonas: {
            type: "array",
            items: {
              type: "object",
              properties: {
                name: { type: "string" },
                roleAndSegment: { type: "string" },
                demographics: { type: "string" },
                goals: { type: "array", items: { type: "string" } },
                painPoints: { type: "array", items: { type: "string" } },
                objections: { type: "array", items: { type: "string" } },
                preferredChannels: { type: "array", items: { type: "string" } },
                buyingTriggers: { type: "array", items: { type: "string" } },
              },
              required: [
                "name",
                "roleAndSegment",
                "demographics",
                "goals",
                "painPoints",
                "objections",
                "preferredChannels",
                "buyingTriggers",
              ],
            },
          },
          funnelBudgetAllocation: {
            type: "array",
            items: {
              type: "object",
              properties: {
                stage: {
                  type: "string",
                  description:
                    "Awareness, Consideration, Conversion, atau Retention",
                },
                percentage: { type: "number" },
                budgetRp: { type: "number" },
                primaryChannels: { type: "array", items: { type: "string" } },
                objective: { type: "string" },
              },
              required: [
                "stage",
                "percentage",
                "budgetRp",
                "primaryChannels",
                "objective",
              ],
            },
          },
        },
        required: [
          "executiveSummary",
          "uvpStatement",
          "positioningStatement",
          "icpSummary",
          "competitorDifferentiation",
          "coreMessagePillars",
          "buyerPersonas",
          "funnelBudgetAllocation",
        ],
      };

    case "ads":
      return {
        type: "object",
        properties: {
          campaignStrategyNote: { type: "string" },
          googleSearchCampaign: {
            type: "object",
            properties: {
              campaignName: { type: "string" },
              biddingStrategy: { type: "string" },
              monthlyBudgetRp: { type: "number" },
              highIntentKeywords: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    keyword: { type: "string" },
                    matchType: { type: "string" },
                    intentLevel: { type: "string" },
                    estimatedCpcNote: { type: "string" },
                  },
                  required: [
                    "keyword",
                    "matchType",
                    "intentLevel",
                    "estimatedCpcNote",
                  ],
                },
              },
              negativeKeywords: { type: "array", items: { type: "string" } },
              adVariations: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    label: { type: "string" },
                    headlines: { type: "array", items: { type: "string" } },
                    descriptions: { type: "array", items: { type: "string" } },
                    displayPath: { type: "string" },
                    callout: { type: "string" },
                  },
                  required: [
                    "label",
                    "headlines",
                    "descriptions",
                    "displayPath",
                    "callout",
                  ],
                },
              },
            },
            required: [
              "campaignName",
              "biddingStrategy",
              "monthlyBudgetRp",
              "highIntentKeywords",
              "negativeKeywords",
              "adVariations",
            ],
          },
          socialAdsCampaign: {
            type: "object",
            properties: {
              platforms: { type: "array", items: { type: "string" } },
              monthlyBudgetRp: { type: "number" },
              targetingLayers: { type: "array", items: { type: "string" } },
              adConcepts: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    format: { type: "string" },
                    angle: { type: "string" },
                    hook3Seconds: { type: "string" },
                    bodyScript: { type: "string" },
                    visualCue: { type: "string" },
                    cta: { type: "string" },
                  },
                  required: [
                    "title",
                    "format",
                    "angle",
                    "hook3Seconds",
                    "bodyScript",
                    "visualCue",
                    "cta",
                  ],
                },
              },
            },
            required: [
              "platforms",
              "monthlyBudgetRp",
              "targetingLayers",
              "adConcepts",
            ],
          },
        },
        required: [
          "campaignStrategyNote",
          "googleSearchCampaign",
          "socialAdsCampaign",
        ],
      };

    case "seo":
      return {
        type: "object",
        properties: {
          organicStrategyNote: { type: "string" },
          contentPillars: { type: "array", items: { type: "string" } },
          calendar14Days: {
            type: "array",
            items: {
              type: "object",
              properties: {
                day: { type: "integer" },
                channel: { type: "string" },
                format: { type: "string" },
                topic: { type: "string" },
                searchIntentOrHook: { type: "string" },
                cta: { type: "string" },
                kpiFocus: { type: "string" },
              },
              required: [
                "day",
                "channel",
                "format",
                "topic",
                "searchIntentOrHook",
                "cta",
                "kpiFocus",
              ],
            },
          },
          pillarArticleIdeas: {
            type: "array",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                primaryKeyword: { type: "string" },
                searchIntent: { type: "string" },
                funnelStage: { type: "string" },
                trafficAngle: { type: "string" },
              },
              required: [
                "title",
                "primaryKeyword",
                "searchIntent",
                "funnelStage",
                "trafficAngle",
              ],
            },
          },
          pillarArticleOutline: {
            type: "object",
            properties: {
              title: { type: "string" },
              targetKeyword: { type: "string" },
              metaDescription: { type: "string" },
              wordCountTarget: { type: "string" },
              sections: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    heading: { type: "string" },
                    keyPoints: { type: "array", items: { type: "string" } },
                    internalLinkIdea: { type: "string" },
                  },
                  required: ["heading", "keyPoints", "internalLinkIdea"],
                },
              },
              faqQuestions: { type: "array", items: { type: "string" } },
            },
            required: [
              "title",
              "targetKeyword",
              "metaDescription",
              "wordCountTarget",
              "sections",
              "faqQuestions",
            ],
          },
        },
        required: [
          "organicStrategyNote",
          "contentPillars",
          "calendar14Days",
          "pillarArticleIdeas",
          "pillarArticleOutline",
        ],
      };

    case "funnel":
      return {
        type: "object",
        properties: {
          conversionAngle: { type: "string" },
          landingPageWireframe: {
            type: "object",
            properties: {
              heroEyebrow: { type: "string" },
              heroHeadline: { type: "string" },
              heroSubheadline: { type: "string" },
              primaryCta: { type: "string" },
              secondaryCta: { type: "string" },
              trustStrip: { type: "array", items: { type: "string" } },
              problemTitle: { type: "string" },
              problemPoints: { type: "array", items: { type: "string" } },
              solutionBenefits: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    description: { type: "string" },
                  },
                  required: ["title", "description"],
                },
              },
              socialProofSection: {
                type: "object",
                properties: {
                  sectionTitle: { type: "string" },
                  proofElements: { type: "array", items: { type: "string" } },
                  testimonialTemplate: { type: "string" },
                },
                required: [
                  "sectionTitle",
                  "proofElements",
                  "testimonialTemplate",
                ],
              },
              objectionHandling: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    question: { type: "string" },
                    answer: { type: "string" },
                  },
                  required: ["question", "answer"],
                },
              },
              offerAndGuarantee: { type: "string" },
              finalCtaHeadline: { type: "string" },
              finalCtaSubheadline: { type: "string" },
              finalCtaButton: { type: "string" },
            },
            required: [
              "heroEyebrow",
              "heroHeadline",
              "heroSubheadline",
              "primaryCta",
              "secondaryCta",
              "trustStrip",
              "problemTitle",
              "problemPoints",
              "solutionBenefits",
              "socialProofSection",
              "objectionHandling",
              "offerAndGuarantee",
              "finalCtaHeadline",
              "finalCtaSubheadline",
              "finalCtaButton",
            ],
          },
          whatsappSequence: {
            type: "array",
            items: {
              type: "object",
              properties: {
                step: { type: "integer" },
                timing: { type: "string" },
                goal: { type: "string" },
                messageTemplate: { type: "string" },
              },
              required: ["step", "timing", "goal", "messageTemplate"],
            },
          },
          emailSequence: {
            type: "array",
            items: {
              type: "object",
              properties: {
                step: { type: "integer" },
                timing: { type: "string" },
                subjectLine: { type: "string" },
                previewText: { type: "string" },
                bodyTemplate: { type: "string" },
                ctaText: { type: "string" },
              },
              required: [
                "step",
                "timing",
                "subjectLine",
                "previewText",
                "bodyTemplate",
                "ctaText",
              ],
            },
          },
        },
        required: [
          "conversionAngle",
          "landingPageWireframe",
          "whatsappSequence",
          "emailSequence",
        ],
      };

    case "creative":
      return {
        type: "object",
        properties: {
          visualIdentityDirection: {
            type: "object",
            properties: {
              moodAndTone: { type: "string" },
              colorPalette: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    hex: { type: "string" },
                    usage: { type: "string" },
                  },
                  required: ["name", "hex", "usage"],
                },
              },
              typographyDirection: { type: "string" },
              photographyStyle: { type: "string" },
              dos: { type: "array", items: { type: "string" } },
              donts: { type: "array", items: { type: "string" } },
            },
            required: [
              "moodAndTone",
              "colorPalette",
              "typographyDirection",
              "photographyStyle",
              "dos",
              "donts",
            ],
          },
          creativeConcepts: {
            type: "array",
            items: {
              type: "object",
              properties: {
                type: {
                  type: "string",
                  description:
                    "Banner Iklan, Carousel Edukasi, atau Thumbnail Video",
                },
                title: { type: "string" },
                aspectRatio: { type: "string" },
                targetChannel: { type: "string" },
                hookOverlayText: { type: "string" },
                supportingText: { type: "string" },
                ctaText: { type: "string" },
                layoutNotes: { type: "string" },
                aiImagePrompt: {
                  type: "string",
                  description:
                    "Detailed English prompt ready for Imagen / Nano Banana",
                },
                negativePrompt: { type: "string" },
                recommendedModel: { type: "string" },
              },
              required: [
                "type",
                "title",
                "aspectRatio",
                "targetChannel",
                "hookOverlayText",
                "supportingText",
                "ctaText",
                "layoutNotes",
                "aiImagePrompt",
                "negativePrompt",
                "recommendedModel",
              ],
            },
          },
        },
        required: ["visualIdentityDirection", "creativeConcepts"],
      };

    case "analyst":
      return {
        type: "object",
        properties: {
          executiveCampaignSummary: { type: "string" },
          budgetEfficiencyNotes: { type: "string" },
          messageAlignmentAudit: {
            type: "array",
            items: {
              type: "object",
              properties: {
                channelPair: { type: "string" },
                alignmentStatus: {
                  type: "string",
                  description:
                    "Selaras, Perlu Penajaman, atau Prioritas Perbaikan",
                },
                observation: { type: "string" },
                recommendation: { type: "string" },
              },
              required: [
                "channelPair",
                "alignmentStatus",
                "observation",
                "recommendation",
              ],
            },
          },
          kpiTargets: {
            type: "array",
            items: {
              type: "object",
              properties: {
                metric: { type: "string" },
                targetValue: { type: "string" },
                benchmarkContext: { type: "string" },
                channel: { type: "string" },
                measurementCadence: { type: "string" },
              },
              required: [
                "metric",
                "targetValue",
                "benchmarkContext",
                "channel",
                "measurementCadence",
              ],
            },
          },
          abTestingPlan: {
            type: "array",
            items: {
              type: "object",
              properties: {
                experimentCode: { type: "string" },
                element: { type: "string" },
                channel: { type: "string" },
                hypothesis: { type: "string" },
                variantA: { type: "string" },
                variantB: { type: "string" },
                primaryMetric: { type: "string" },
                successCriteria: { type: "string" },
                durationDays: { type: "integer" },
              },
              required: [
                "experimentCode",
                "element",
                "channel",
                "hypothesis",
                "variantA",
                "variantB",
                "primaryMetric",
                "successCriteria",
                "durationDays",
              ],
            },
          },
          week1And2ActionChecklist: {
            type: "array",
            items: {
              type: "object",
              properties: {
                week: { type: "string" },
                ownerRole: { type: "string" },
                actionItem: { type: "string" },
              },
              required: ["week", "ownerRole", "actionItem"],
            },
          },
        },
        required: [
          "executiveCampaignSummary",
          "budgetEfficiencyNotes",
          "messageAlignmentAudit",
          "kpiTargets",
          "abTestingPlan",
          "week1And2ActionChecklist",
        ],
      };
  }
}

function summarizePreviousOutputs(
  agentId: AgentId,
  previousOutputs: Record<string, unknown> | undefined
): string {
  if (!previousOutputs || typeof previousOutputs !== "object") {
    return "Belum ada output agen sebelumnya.";
  }

  const pick = (key: string) => {
    const val = previousOutputs[key];
    if (!val) return null;
    try {
      const str = JSON.stringify(val);
      return str.length > 5500 ? str.slice(0, 5500) + "...(dipotong)" : str;
    } catch {
      return null;
    }
  };

  const parts: string[] = [];
  if (agentId !== "cmo") {
    const cmo = pick("cmo");
    if (cmo) parts.push(`OUTPUT AGEN 1 (CMO & Strategi):\n${cmo}`);
  }
  if (agentId === "seo" || agentId === "funnel" || agentId === "creative" || agentId === "analyst") {
    const ads = pick("ads");
    if (ads) parts.push(`OUTPUT AGEN 2 (Performance Ads):\n${ads}`);
  }
  if (agentId === "creative" || agentId === "analyst") {
    const seo = pick("seo");
    if (seo) parts.push(`OUTPUT AGEN 3 (SEO & Content):\n${seo}`);
    const funnel = pick("funnel");
    if (funnel) parts.push(`OUTPUT AGEN 4 (Landing Page & Follow-Up):\n${funnel}`);
  }
  if (agentId === "analyst") {
    const creative = pick("creative");
    if (creative) parts.push(`OUTPUT AGEN 5 (Creative Director):\n${creative}`);
  }

  return parts.length > 0
    ? parts.join("\n\n---\n\n")
    : "Belum ada output agen sebelumnya.";
}

function extractRetryError(err: unknown): {
  status: number;
  message: string;
  retryable: boolean;
} {
  const e = err as {
    status?: number;
    code?: number;
    message?: string;
    error?: { code?: number; status?: string; message?: string };
  };
  const status = Number(e?.status ?? e?.code ?? e?.error?.code ?? 500);
  const rawMessage = String(
    e?.error?.message ?? e?.message ?? "Terjadi kesalahan saat memanggil Gemini API."
  );

  if (
    status === 403 ||
    rawMessage.includes("PERMISSION_DENIED") ||
    rawMessage.includes("API_KEY_INVALID") ||
    rawMessage.toLowerCase().includes("api key")
  ) {
    return {
      status: 403,
      message:
        "Kunci Gemini API tidak valid atau tidak memiliki izin. Silakan periksa GEMINI_API_KEY di panel Settings > Secrets.",
      retryable: false,
    };
  }
  if (status === 429 || rawMessage.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message:
        "Kuota Gemini API sedang terlampaui (429). Tunggu beberapa saat lalu jalankan ulang agen ini, atau periksa tier billing di panel Settings > Secrets.",
      retryable: true,
    };
  }
  if (status >= 500) {
    return {
      status: 502,
      message: `Layanan Gemini API sedang sibuk (${status}). Silakan coba lagi sebentar.`,
      retryable: true,
    };
  }
  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: rawMessage,
    retryable: false,
  };
}

function cleanJsonString(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```")) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
  }
  return trimmed;
}

async function runAgentWithRetry(
  agentId: AgentId,
  brief: BriefInput,
  previousOutputs?: Record<string, unknown>
): Promise<unknown> {
  const contextText = summarizePreviousOutputs(agentId, previousOutputs);

  const userPrompt = [
    "=== BRIEF BISNIS PENGGUNA ===",
    `Nama Produk / Layanan: ${brief.productName}`,
    `Deskripsi & Keunggulan Utama: ${brief.description}`,
    `Target Audiens & Lokasi Pasar: ${brief.targetAudience}`,
    `Estimasi Anggaran Pemasaran Bulanan: ${formatRupiah(brief.monthlyBudget)} (${brief.monthlyBudget})`,
    `Tujuan Utama Kampanye: ${brief.primaryGoal}`,
    brief.competitorsOrNotes?.trim()
      ? `Catatan Tambahan / Kompetitor: ${brief.competitorsOrNotes.trim()}`
      : "",
    "",
    "=== KONTEKS KOORDINASI DARI AGEN SEBELUMNYA ===",
    contextText,
    "",
    `Jalankan tugas lengkap untuk peran "${agentId}" sesuai skema JSON yang ditentukan.`,
  ]
    .filter(Boolean)
    .join("\n");

  const systemInstruction = getAgentSystemInstruction(agentId);
  const schema = getAgentSchema(agentId);

  let lastErr: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        system_instruction: systemInstruction,
        input: userPrompt,
        generation_config: {
          thinking_level: "low",
        },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema,
        },
        store: false,
      });

      const outputText = interaction.output_text ?? "";
      if (!outputText.trim()) {
        throw new Error("Respons model kosong. Silakan coba jalankan ulang.");
      }

      const parsed = JSON.parse(cleanJsonString(outputText));
      return parsed;
    } catch (err) {
      lastErr = err;
      const info = extractRetryError(err);
      if (!info.retryable || attempt === 1) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 1200 * (attempt + 1)));
    }
  }

  throw lastErr;
}

const app = express();
app.use(express.json({ limit: "2mb" }));

app.post("/api/agents/run", async (req, res) => {
  try {
    const { agentId, brief, previousOutputs } = req.body ?? {};

    if (!agentId || !VALID_AGENTS.has(agentId)) {
      res.status(400).json({ error: "ID agen tidak valid." });
      return;
    }

    if (
      !brief ||
      typeof brief.productName !== "string" ||
      !brief.productName.trim() ||
      typeof brief.description !== "string" ||
      !brief.description.trim() ||
      typeof brief.targetAudience !== "string" ||
      !brief.targetAudience.trim()
    ) {
      res.status(400).json({
        error:
          "Lengkapi Nama Produk/Layanan, Deskripsi & Keunggulan Utama, serta Target Audiens & Lokasi Pasar.",
      });
      return;
    }

    const monthlyBudget = Number(brief.monthlyBudget);
    if (!Number.isFinite(monthlyBudget) || monthlyBudget <= 0) {
      res.status(400).json({
        error: "Estimasi Anggaran Pemasaran Bulanan harus lebih besar dari 0.",
      });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(400).json({
        error:
          "GEMINI_API_KEY belum terkonfigurasi. Tambahkan kunci API di panel Settings > Secrets.",
      });
      return;
    }

    const normalizedBrief: BriefInput = {
      productName: brief.productName.trim(),
      description: brief.description.trim(),
      targetAudience: brief.targetAudience.trim(),
      monthlyBudget,
      primaryGoal: String(brief.primaryGoal || "Lead Generation"),
      competitorsOrNotes: brief.competitorsOrNotes
        ? String(brief.competitorsOrNotes).trim()
        : undefined,
    };

    const result = await runAgentWithRetry(
      agentId as AgentId,
      normalizedBrief,
      previousOutputs
    );

    res.json({ agentId, data: result });
  } catch (err) {
    console.error("[GrowthOps] Agent error:", err);
    const info = extractRetryError(err);
    res.status(info.status).json({ error: info.message });
  }
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages, brief, outputs } = req.body ?? {};

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "Pesan tidak boleh kosong." });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(400).json({
        error:
          "GEMINI_API_KEY belum terkonfigurasi. Tambahkan kunci API di panel Settings > Secrets.",
      });
      return;
    }

    const recentMessages = messages
      .filter(
        (m: unknown): m is { role: string; content: string } =>
          typeof m === "object" &&
          m !== null &&
          typeof (m as { content?: unknown }).content === "string" &&
          (m as { content: string }).content.trim().length > 0
      )
      .slice(-12);

    if (recentMessages.length === 0) {
      res.status(400).json({ error: "Pesan tidak valid." });
      return;
    }

    const briefSummary =
      brief && typeof brief === "object" && brief.productName
        ? [
            `Produk/Layanan: ${brief.productName}`,
            brief.description ? `Deskripsi: ${brief.description}` : "",
            brief.targetAudience ? `Target Audiens: ${brief.targetAudience}` : "",
            brief.monthlyBudget
              ? `Anggaran Bulanan: ${formatRupiah(Number(brief.monthlyBudget))}`
              : "",
            brief.primaryGoal ? `Tujuan Utama: ${brief.primaryGoal}` : "",
          ]
            .filter(Boolean)
            .join("\n")
        : "Pengguna belum mengisi brief bisnis.";

    const outputKeys =
      outputs && typeof outputs === "object" ? Object.keys(outputs) : [];
    let outputContext = "";
    if (outputKeys.length > 0) {
      const compactParts: string[] = [];
      for (const k of outputKeys) {
        const val = outputs[k];
        if (!val) continue;
        try {
          const str = JSON.stringify(val);
          compactParts.push(
            `[${k.toUpperCase()}]: ${str.length > 1800 ? str.slice(0, 1800) + "...(dipotong)" : str}`
          );
        } catch {
          // ignore unserializable
        }
      }
      outputContext = compactParts.join("\n\n");
    }

    const systemInstruction =
      "Anda adalah Konsultan Strategi Pemasaran AI di aplikasi 'GrowthOps Multi-Agent Full Marketing Team'. " +
      "Jawab dalam Bahasa Indonesia yang jelas, ringkas, praktis, dan langsung bisa diterapkan oleh pemilik bisnis atau tim marketing. " +
      "Gunakan konteks Brief Bisnis dan hasil agen di bawah ini bila tersedia agar jawaban Anda sangat spesifik dan relevan. " +
      "Jika pengguna belum mengisi brief atau belum menjalankan agen, tetap bantu dengan ramah dan sarankan informasi singkat yang perlu dilengkapi. " +
      "Jangan gunakan sintaks kode atau header markdown berlebihan; susun poin dengan rapi agar mudah dibaca di jendela chat.\n\n" +
      `=== KONTEKS BRIEF BISNIS SAAT INI ===\n${briefSummary}` +
      (outputContext
        ? `\n\n=== RINGKASAN HASIL DEPARTEMEN PEMASARAN ===\n${outputContext}`
        : "");

    const conversationText = recentMessages
      .map((m) =>
        m.role === "assistant"
          ? `Asisten: ${m.content.trim()}`
          : `Pengguna: ${m.content.trim()}`
      )
      .join("\n\n");

    const inputPrompt = `${conversationText}\n\nAsisten:`;

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: systemInstruction,
      input: inputPrompt,
      generation_config: {
        thinking_level: "low",
      },
      store: false,
    });

    const reply = (interaction.output_text ?? "").trim();
    if (!reply) {
      throw new Error("Respons AI kosong. Silakan kirim ulang pesan Anda.");
    }

    res.json({ reply });
  } catch (err) {
    console.error("[GrowthOps] Chat error:", err);
    const info = extractRetryError(err);
    res.status(info.status).json({ error: info.message });
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

async function startServer() {
  const httpServer = http.createServer(app);

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const disableHmr = process.env.DISABLE_HMR === "true";
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: disableHmr ? false : { server: httpServer },
        ws: disableHmr ? false : { server: httpServer },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexHtml = path.join(distDir, "index.html");
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send("Build output not found.");
      }
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`GrowthOps server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

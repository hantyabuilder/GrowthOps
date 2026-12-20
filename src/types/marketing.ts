export type AgentId = "cmo" | "ads" | "seo" | "funnel" | "creative" | "analyst";

export type AgentStatus = "idle" | "running" | "done" | "error";

export type PrimaryGoal =
  | "Lead Generation"
  | "Penjualan Langsung (E-Commerce)"
  | "Brand Awareness"
  | "Akuisisi Klien B2B";

export interface BriefInput {
  productName: string;
  description: string;
  targetAudience: string;
  monthlyBudget: number;
  primaryGoal: PrimaryGoal;
  competitorsOrNotes?: string;
}

export interface AgentMeta {
  id: AgentId;
  index: string;
  shortTitle: string;
  roleTitle: string;
  tabLabel: string;
  outputLabel: string;
  description: string;
}

export const AGENT_LIST: AgentMeta[] = [
  {
    id: "cmo",
    index: "01",
    shortTitle: "CMO",
    roleTitle: "Chief Marketing Officer / Brand Strategist",
    tabLabel: "Strategi & Persona",
    outputLabel: "Master Marketing Strategy & Persona Pembeli",
    description:
      "ICP, UVP, positioning kompetitor, dan alokasi anggaran per tahap funnel.",
  },
  {
    id: "ads",
    index: "02",
    shortTitle: "Performance Ads",
    roleTitle: "Performance Ads & Media Buyer",
    tabLabel: "Iklan Berbayar",
    outputLabel: "Struktur Kampanye Iklan & Ad Copy",
    description:
      "Kata kunci intent tinggi, 3 copy Google Ads, serta hook & skrip Meta/TikTok.",
  },
  {
    id: "seo",
    index: "03",
    shortTitle: "SEO & Content",
    roleTitle: "SEO & Organic Content Lead",
    tabLabel: "Konten & SEO",
    outputLabel: "Peta Jalan Konten 14 Hari & Artikel Pilar",
    description:
      "Kalender editorial 14 hari, 5 ide artikel pilar, dan kerangka artikel mendalam.",
  },
  {
    id: "funnel",
    index: "04",
    shortTitle: "Funnel Copy",
    roleTitle: "Conversion & Funnel Copywriter",
    tabLabel: "Landing Page & WA/Email",
    outputLabel: "Wireframe Landing Page & Skrip Follow-Up",
    description:
      "Struktur halaman penawaran konversi tinggi plus urutan WA dan Email.",
  },
  {
    id: "creative",
    index: "05",
    shortTitle: "Creative Dir.",
    roleTitle: "Creative & Visual Director",
    tabLabel: "Arahan Visual & Prompt",
    outputLabel: "Creative Brief & 3 Prompt Gambar AI",
    description:
      "Identitas visual, 3 konsep desain materi iklan, dan prompt Imagen/Nano Banana.",
  },
  {
    id: "analyst",
    index: "06",
    shortTitle: "Growth Analyst",
    roleTitle: "Growth Analyst & KPI Auditor",
    tabLabel: "Target KPI & A/B Test",
    outputLabel: "Audit Keselarasan, Tabel KPI & A/B Testing",
    description:
      "Audit pesan lintas kanal, target KPI terukur, dan eksperimen 2 minggu.",
  },
];

// Agent 1: CMO
export interface CmoOutput {
  executiveSummary: string;
  uvpStatement: string;
  positioningStatement: string;
  icpSummary: string;
  competitorDifferentiation: string[];
  coreMessagePillars: {
    pillar: string;
    angle: string;
    proofIdea: string;
  }[];
  buyerPersonas: {
    name: string;
    roleAndSegment: string;
    demographics: string;
    goals: string[];
    painPoints: string[];
    objections: string[];
    preferredChannels: string[];
    buyingTriggers: string[];
  }[];
  funnelBudgetAllocation: {
    stage: string;
    percentage: number;
    budgetRp: number;
    primaryChannels: string[];
    objective: string;
  }[];
}

// Agent 2: Performance Ads
export interface AdsOutput {
  campaignStrategyNote: string;
  googleSearchCampaign: {
    campaignName: string;
    biddingStrategy: string;
    monthlyBudgetRp: number;
    highIntentKeywords: {
      keyword: string;
      matchType: string;
      intentLevel: string;
      estimatedCpcNote: string;
    }[];
    negativeKeywords: string[];
    adVariations: {
      label: string;
      headlines: string[];
      descriptions: string[];
      displayPath: string;
      callout: string;
    }[];
  };
  socialAdsCampaign: {
    platforms: string[];
    monthlyBudgetRp: number;
    targetingLayers: string[];
    adConcepts: {
      title: string;
      format: string;
      angle: string;
      hook3Seconds: string;
      bodyScript: string;
      visualCue: string;
      cta: string;
    }[];
  };
}

// Agent 3: SEO & Organic Content
export interface SeoOutput {
  organicStrategyNote: string;
  contentPillars: string[];
  calendar14Days: {
    day: number;
    channel: string;
    format: string;
    topic: string;
    searchIntentOrHook: string;
    cta: string;
    kpiFocus: string;
  }[];
  pillarArticleIdeas: {
    title: string;
    primaryKeyword: string;
    searchIntent: string;
    funnelStage: string;
    trafficAngle: string;
  }[];
  pillarArticleOutline: {
    title: string;
    targetKeyword: string;
    metaDescription: string;
    wordCountTarget: string;
    sections: {
      heading: string;
      keyPoints: string[];
      internalLinkIdea: string;
    }[];
    faqQuestions: string[];
  };
}

// Agent 4: Funnel Copywriter
export interface FunnelOutput {
  conversionAngle: string;
  landingPageWireframe: {
    heroEyebrow: string;
    heroHeadline: string;
    heroSubheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trustStrip: string[];
    problemTitle: string;
    problemPoints: string[];
    solutionBenefits: {
      title: string;
      description: string;
    }[];
    socialProofSection: {
      sectionTitle: string;
      proofElements: string[];
      testimonialTemplate: string;
    };
    objectionHandling: {
      question: string;
      answer: string;
    }[];
    offerAndGuarantee: string;
    finalCtaHeadline: string;
    finalCtaSubheadline: string;
    finalCtaButton: string;
  };
  whatsappSequence: {
    step: number;
    timing: string;
    goal: string;
    messageTemplate: string;
  }[];
  emailSequence: {
    step: number;
    timing: string;
    subjectLine: string;
    previewText: string;
    bodyTemplate: string;
    ctaText: string;
  }[];
}

// Agent 5: Creative Director
export interface CreativeOutput {
  visualIdentityDirection: {
    moodAndTone: string;
    colorPalette: {
      name: string;
      hex: string;
      usage: string;
    }[];
    typographyDirection: string;
    photographyStyle: string;
    dos: string[];
    donts: string[];
  };
  creativeConcepts: {
    type: string;
    title: string;
    aspectRatio: string;
    targetChannel: string;
    hookOverlayText: string;
    supportingText: string;
    ctaText: string;
    layoutNotes: string;
    aiImagePrompt: string;
    negativePrompt: string;
    recommendedModel: string;
  }[];
}

// Agent 6: Growth Analyst
export interface AnalystOutput {
  executiveCampaignSummary: string;
  budgetEfficiencyNotes: string;
  messageAlignmentAudit: {
    channelPair: string;
    alignmentStatus: string;
    observation: string;
    recommendation: string;
  }[];
  kpiTargets: {
    metric: string;
    targetValue: string;
    benchmarkContext: string;
    channel: string;
    measurementCadence: string;
  }[];
  abTestingPlan: {
    experimentCode: string;
    element: string;
    channel: string;
    hypothesis: string;
    variantA: string;
    variantB: string;
    primaryMetric: string;
    successCriteria: string;
    durationDays: number;
  }[];
  week1And2ActionChecklist: {
    week: string;
    ownerRole: string;
    actionItem: string;
  }[];
}

export interface AgentOutputs {
  cmo?: CmoOutput;
  ads?: AdsOutput;
  seo?: SeoOutput;
  funnel?: FunnelOutput;
  creative?: CreativeOutput;
  analyst?: AnalystOutput;
}

export interface AgentErrors {
  cmo?: string;
  ads?: string;
  seo?: string;
  funnel?: string;
  creative?: string;
  analyst?: string;
}

export interface AgentStatuses {
  cmo: AgentStatus;
  ads: AgentStatus;
  seo: AgentStatus;
  funnel: AgentStatus;
  creative: AgentStatus;
  analyst: AgentStatus;
}

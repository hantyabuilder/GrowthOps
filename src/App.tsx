import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import {
  AGENT_LIST,
  type AgentErrors,
  type AgentId,
  type AgentOutputs,
  type AgentStatuses,
  type BriefInput,
} from "./types/marketing";
import { SAMPLE_BRIEFS } from "./data/presets";
import {
  buildMasterPlanDocument,
  triggerFileDownload,
} from "./utils/exportMarkdown";
import { BriefPanel } from "./components/BriefPanel";
import { TeamStepper } from "./components/TeamStepper";
import { DepartmentDashboard } from "./components/DepartmentDashboard";
import { MarketingChatbox } from "./components/MarketingChatbox";

const STORAGE_KEY = "growthops_marketing_state_v1";

const INITIAL_STATUSES: AgentStatuses = {
  cmo: "idle",
  ads: "idle",
  seo: "idle",
  funnel: "idle",
  creative: "idle",
  analyst: "idle",
};

const EMPTY_BRIEF: BriefInput = {
  productName: "",
  description: "",
  targetAudience: "",
  monthlyBudget: 25000000,
  primaryGoal: "Lead Generation",
  competitorsOrNotes: "",
};

function loadInitialState(): {
  brief: BriefInput;
  outputs: AgentOutputs;
  statuses: AgentStatuses;
} {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        brief: EMPTY_BRIEF,
        outputs: {},
        statuses: { ...INITIAL_STATUSES },
      };
    }
    const parsed = JSON.parse(raw) as {
      brief?: BriefInput;
      outputs?: AgentOutputs;
    };
    const outputs = parsed.outputs ?? {};
    const statuses: AgentStatuses = {
      cmo: outputs.cmo ? "done" : "idle",
      ads: outputs.ads ? "done" : "idle",
      seo: outputs.seo ? "done" : "idle",
      funnel: outputs.funnel ? "done" : "idle",
      creative: outputs.creative ? "done" : "idle",
      analyst: outputs.analyst ? "done" : "idle",
    };
    return {
      brief: parsed.brief ? { ...EMPTY_BRIEF, ...parsed.brief } : EMPTY_BRIEF,
      outputs,
      statuses,
    };
  } catch {
    return {
      brief: EMPTY_BRIEF,
      outputs: {},
      statuses: { ...INITIAL_STATUSES },
    };
  }
}

export default function App() {
  const initial = loadInitialState();
  const [brief, setBrief] = useState<BriefInput>(initial.brief);
  const [sampleIndex, setSampleIndex] = useState<number>(-1);
  const [outputs, setOutputs] = useState<AgentOutputs>(initial.outputs);
  const [statuses, setStatuses] = useState<AgentStatuses>(initial.statuses);
  const [errors, setErrors] = useState<AgentErrors>({});
  const [activeTab, setActiveTab] = useState<AgentId>("cmo");
  const [isRunningAll, setIsRunningAll] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const userChoseTabDuringRunRef = useRef(false);

  const hasAnyOutput = AGENT_LIST.some((a) => Boolean(outputs[a.id]));
  const isAnyRunning =
    isRunningAll || AGENT_LIST.some((a) => statuses[a.id] === "running");

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ brief, outputs })
      );
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [brief, outputs]);

  function showToast(msg: string) {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }

  function validateBrief(targetBrief: BriefInput): string | null {
    if (!targetBrief.productName.trim()) {
      return "Nama Produk / Layanan wajib diisi.";
    }
    if (!targetBrief.description.trim()) {
      return "Deskripsi & Keunggulan Utama wajib diisi.";
    }
    if (!targetBrief.targetAudience.trim()) {
      return "Target Audiens & Lokasi Pasar wajib diisi.";
    }
    if (!Number.isFinite(targetBrief.monthlyBudget) || targetBrief.monthlyBudget <= 0) {
      return "Estimasi Anggaran Pemasaran Bulanan harus lebih besar dari Rp 0.";
    }
    return null;
  }

  async function callAgentEndpoint(
    agentId: AgentId,
    targetBrief: BriefInput,
    priorOutputs: AgentOutputs,
    signal?: AbortSignal
  ): Promise<unknown> {
    const res = await fetch("/api/agents/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        agentId,
        brief: targetBrief,
        previousOutputs: priorOutputs,
      }),
      signal,
    });

    const payload = (await res.json().catch(() => ({}))) as {
      data?: unknown;
      error?: string;
    };

    if (!res.ok) {
      throw new Error(
        payload.error || `Gagal menjalankan agen (${res.status}).`
      );
    }

    return payload.data;
  }

  async function runWorkflow(targetBrief: BriefInput) {
    const err = validateBrief(targetBrief);
    if (err) {
      setValidationError(err);
      return;
    }

    setValidationError(null);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    userChoseTabDuringRunRef.current = false;

    setIsRunningAll(true);
    setOutputs({});
    setErrors({});
    setStatuses({ ...INITIAL_STATUSES });
    setActiveTab("cmo");

    const collected: AgentOutputs = {};

    try {
      for (const agent of AGENT_LIST) {
        if (controller.signal.aborted) break;

        setStatuses((prev) => ({ ...prev, [agent.id]: "running" }));
        if (!userChoseTabDuringRunRef.current) {
          setActiveTab(agent.id);
        }

        try {
          const data = await callAgentEndpoint(
            agent.id,
            targetBrief,
            collected,
            controller.signal
          );
          (collected as Record<string, unknown>)[agent.id] = data;
          setOutputs({ ...collected });
          setStatuses((prev) => ({ ...prev, [agent.id]: "done" }));
          setErrors((prev) => ({ ...prev, [agent.id]: undefined }));
        } catch (agentErr) {
          if (controller.signal.aborted) {
            setStatuses((prev) => ({ ...prev, [agent.id]: "idle" }));
            break;
          }
          const message =
            agentErr instanceof Error
              ? agentErr.message
              : "Terjadi kesalahan saat memanggil agen.";
          setStatuses((prev) => ({ ...prev, [agent.id]: "error" }));
          setErrors((prev) => ({ ...prev, [agent.id]: message }));
          showToast(`Agen ${agent.index} gagal: ${agent.shortTitle}`);
          break;
        }
      }

      if (!controller.signal.aborted && AGENT_LIST.every((a) => collected[a.id])) {
        showToast("Semua 6 agen pemasaran selesai berkoordinasi.");
      }
    } finally {
      setIsRunningAll(false);
    }
  }

  async function runSingleAgent(agentId: AgentId) {
    const err = validateBrief(brief);
    if (err) {
      setValidationError(err);
      return;
    }

    setValidationError(null);
    setStatuses((prev) => ({ ...prev, [agentId]: "running" }));
    setErrors((prev) => ({ ...prev, [agentId]: undefined }));
    setActiveTab(agentId);

    try {
      const data = await callAgentEndpoint(agentId, brief, outputs);
      setOutputs((prev) => ({
        ...prev,
        [agentId]: data,
      }));
      setStatuses((prev) => ({ ...prev, [agentId]: "done" }));
      const meta = AGENT_LIST.find((a) => a.id === agentId);
      if (meta) {
        showToast(`Agen ${meta.index} (${meta.shortTitle}) berhasil diperbarui.`);
      }
    } catch (agentErr) {
      const message =
        agentErr instanceof Error
          ? agentErr.message
          : "Terjadi kesalahan saat memanggil agen.";
      setStatuses((prev) => ({ ...prev, [agentId]: "error" }));
      setErrors((prev) => ({ ...prev, [agentId]: message }));
    }
  }

  function handleStop() {
    abortRef.current?.abort();
    setIsRunningAll(false);
    showToast("Alur kerja dihentikan.");
  }

  function handleReset() {
    abortRef.current?.abort();
    setIsRunningAll(false);
    setOutputs({});
    setErrors({});
    setStatuses({ ...INITIAL_STATUSES });
    setActiveTab("cmo");
    setValidationError(null);
    window.localStorage.removeItem(STORAGE_KEY);
    showToast("Hasil dibersihkan. Siap menyusun kampanye baru.");
  }

  function handleLoadSample(index: number) {
    const chosen = SAMPLE_BRIEFS[index];
    if (!chosen) return;
    setSampleIndex(index);
    setBrief({ ...chosen.data });
    setValidationError(null);
    showToast(`Contoh brief dimuat: ${chosen.label}`);
  }

  function handleQuickStartSample() {
    const chosen = SAMPLE_BRIEFS[0];
    setSampleIndex(0);
    setBrief({ ...chosen.data });
    setValidationError(null);
    void runWorkflow(chosen.data);
  }

  function handleDownloadMaster(format: "md" | "txt") {
    if (!hasAnyOutput) return;
    const doc = buildMasterPlanDocument(brief, outputs);
    const slug = (brief.productName || "growthops-plan")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48);
    const filename = `master-marketing-plan-${slug || "kampanye"}.${format}`;
    triggerFileDownload(
      doc,
      filename,
      format === "md" ? "text/markdown;charset=utf-8" : "text/plain;charset=utf-8"
    );
    showToast(`File ${filename} diunduh.`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-navy-900">
      {/* Top Bar Contract: 3 zones, single line, clean hairline */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-14 lg:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0"
          >
            GrowthOps
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#brief-bisnis"
              className="hover:text-navy-900 transition-colors whitespace-nowrap shrink-0"
            >
              Brief Bisnis
            </a>
            <a
              href="#rapat-tim"
              className="hover:text-navy-900 transition-colors whitespace-nowrap shrink-0"
            >
              Rapat Tim
            </a>
            <a
              href="#hasil-departemen"
              className="hover:text-navy-900 transition-colors whitespace-nowrap shrink-0"
            >
              Hasil Departemen
            </a>
            <a
              href="#chat-ai"
              className="hover:text-navy-900 transition-colors whitespace-nowrap shrink-0"
            >
              Chat AI
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              disabled={!hasAnyOutput}
              onClick={() => handleDownloadMaster("md")}
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unduh Master Plan</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        id="top"
        className="flex-1 max-w-[1440px] w-full mx-auto px-4 lg:px-8 py-6 lg:py-8 flex flex-col gap-6"
      >
        {/* Quiet page heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h1 className="text-2xl lg:text-[28px] font-bold tracking-tight text-navy-900 leading-tight">
              GrowthOps Multi-Agent Full Marketing Team
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Simulasi dan eksekusi departemen pemasaran terkoordinasi dari strategi merek, iklan berbayar, SEO, copywriting funnel, arahan kreatif, hingga audit KPI.
            </p>
          </div>
        </div>

        {/* Top Real-Time 6-Role Team Meeting Stepper */}
        <TeamStepper
          statuses={statuses}
          activeTab={activeTab}
          onSelectTab={(id) => {
            if (isRunningAll) userChoseTabDuringRunRef.current = true;
            setActiveTab(id);
          }}
          isRunning={isAnyRunning}
        />

        {/* Main Workspace Split: Left Brief Panel + Right Department Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 xl:col-span-4">
            <BriefPanel
              brief={brief}
              onChange={(next) => {
                setBrief(next);
                if (validationError) setValidationError(null);
              }}
              onLoadSample={handleLoadSample}
              sampleIndex={sampleIndex}
              onRunAll={() => void runWorkflow(brief)}
              onStop={handleStop}
              onReset={handleReset}
              isRunning={isAnyRunning}
              hasAnyOutput={hasAnyOutput}
              validationError={validationError}
            />
          </div>

          <div className="lg:col-span-8 xl:col-span-8 min-w-0">
            <DepartmentDashboard
              brief={brief}
              activeTab={activeTab}
              onSelectTab={(id) => {
                if (isRunningAll) userChoseTabDuringRunRef.current = true;
                setActiveTab(id);
              }}
              outputs={outputs}
              statuses={statuses}
              errors={errors}
              isRunningAll={isRunningAll}
              onRunSingle={(id) => void runSingleAgent(id)}
              onDownloadMaster={handleDownloadMaster}
              onQuickStartSample={handleQuickStartSample}
            />
          </div>
        </div>

        {/* AI Marketing Consultant Chatbox on Home */}
        <MarketingChatbox brief={brief} outputs={outputs} />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>GrowthOps Multi-Agent Full Marketing Team</span>
          <span>Hasil kampanye dapat diekspor sebagai dokumen .md atau .txt</span>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-lg bg-navy-900 text-white px-4 py-2.5 text-xs font-medium shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

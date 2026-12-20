import { useState } from "react";
import {
  Download,
  RefreshCw,
  Loader2,
  AlertCircle,
  Play,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import {
  AGENT_LIST,
  type AgentErrors,
  type AgentId,
  type AgentOutputs,
  type AgentStatuses,
  type BriefInput,
} from "../types/marketing";
import { formatAgentSectionMarkdown } from "../utils/exportMarkdown";
import { CopyButton } from "./CopyButton";
import { CmoTab } from "./tabs/CmoTab";
import { AdsTab } from "./tabs/AdsTab";
import { SeoTab } from "./tabs/SeoTab";
import { FunnelTab } from "./tabs/FunnelTab";
import { CreativeTab } from "./tabs/CreativeTab";
import { AnalystTab } from "./tabs/AnalystTab";

interface DepartmentDashboardProps {
  brief: BriefInput;
  activeTab: AgentId;
  onSelectTab: (id: AgentId) => void;
  outputs: AgentOutputs;
  statuses: AgentStatuses;
  errors: AgentErrors;
  isRunningAll: boolean;
  onRunSingle: (id: AgentId) => void;
  onDownloadMaster: (format: "md" | "txt") => void;
  onQuickStartSample: () => void;
}

const STUDIO_HERO_IMAGE =
  "/src/assets/images/agency_strategy_studio_1797775679330.jpg";

export function DepartmentDashboard({
  brief,
  activeTab,
  onSelectTab,
  outputs,
  statuses,
  errors,
  isRunningAll,
  onRunSingle,
  onDownloadMaster,
  onQuickStartSample,
}: DepartmentDashboardProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const activeMeta = AGENT_LIST.find((a) => a.id === activeTab)!;
  const activeStatus = statuses[activeTab];
  const activeData = outputs[activeTab];
  const activeError = errors[activeTab];
  const hasAnyOutput = AGENT_LIST.some((a) => Boolean(outputs[a.id]));
  const sectionMarkdown = activeData
    ? formatAgentSectionMarkdown(activeTab, outputs)
    : "";

  return (
    <section
      id="hasil-departemen"
      className="bg-white border border-slate-200 rounded-xl flex flex-col min-w-0 overflow-hidden"
    >
      {/* 6-Role Tab Navigation Bar */}
      <div
        role="tablist"
        aria-label="Tab Hasil Departemen Pemasaran"
        className="flex items-center overflow-x-auto scroll-strip border-b border-slate-200 px-3 lg:px-5 bg-slate-50/50"
      >
        {AGENT_LIST.map((agent) => {
          const isActive = activeTab === agent.id;
          const st = statuses[agent.id];
          return (
            <button
              key={agent.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(agent.id)}
              className={`relative px-3.5 py-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 border-b-2 -mb-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600/40 ${
                isActive
                  ? "border-emerald-600 text-navy-900 font-semibold"
                  : "border-transparent text-slate-600 hover:text-navy-900"
              }`}
            >
              <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                {agent.index}
              </span>
              <span>{agent.tabLabel}</span>
              {st === "running" && (
                <Loader2
                  className="h-3 w-3 text-emerald-600 animate-spin"
                  aria-hidden="true"
                />
              )}
              {st === "error" && (
                <AlertCircle
                  className="h-3 w-3 text-red-600"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Role Action Toolbar */}
      <div className="px-5 lg:px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-medium text-emerald-700">
            Agen {activeMeta.index} · {activeMeta.roleTitle}
          </div>
          <h2 className="text-lg font-semibold text-navy-900 leading-snug mt-0.5">
            {activeMeta.outputLabel}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {activeData && (
            <CopyButton text={sectionMarkdown} label="Salin Bagian Ini" />
          )}

          <button
            type="button"
            disabled={activeStatus === "running" || isRunningAll}
            onClick={() => onRunSingle(activeTab)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:text-navy-900 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40"
          >
            {activeStatus === "running" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {activeData ? "Jalankan Ulang" : "Jalankan Agen Ini"}
            </span>
          </button>

          {hasAnyOutput && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setExportOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-navy-800 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900/40"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ekspor</span>
                <ChevronDown className="h-3 w-3" aria-hidden="true" />
              </button>
              {exportOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setExportOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 mt-1.5 w-56 rounded-lg border border-slate-200 bg-white shadow-lg z-20 py-1">
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onDownloadMaster("md");
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>Master Plan (.md)</span>
                      <span className="font-mono text-[10px] text-slate-400">
                        Markdown
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onDownloadMaster("txt");
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>Master Plan (.txt)</span>
                      <span className="font-mono text-[10px] text-slate-400">
                        Teks Polos
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Tab Body */}
      <div className="p-5 lg:p-6">
        {/* Error State */}
        {activeStatus === "error" && activeError && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5 text-xs text-red-800 leading-relaxed">
              <AlertCircle
                className="h-4 w-4 text-red-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="font-semibold">
                  Agen {activeMeta.index} ({activeMeta.shortTitle}) gagal
                  menyelesaikan tugas
                </div>
                <p className="mt-0.5">{activeError}</p>
              </div>
            </div>
            <button
              type="button"
              disabled={isRunningAll}
              onClick={() => onRunSingle(activeTab)}
              className="inline-flex items-center gap-1.5 rounded-md bg-white border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Coba Lagi</span>
            </button>
          </div>
        )}

        {/* Loading State */}
        {activeStatus === "running" && (
          <div className="flex flex-col gap-5 py-6">
            <div className="flex items-center gap-3 text-sm font-medium text-navy-900">
              <Loader2
                className="h-4 w-4 text-emerald-600 animate-spin shrink-0"
                aria-hidden="true"
              />
              <span>
                {activeMeta.roleTitle} sedang menyusun{" "}
                {activeMeta.outputLabel.toLowerCase()}...
              </span>
            </div>
            <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
              Agen ini membaca brief bisnis Anda beserta hasil koordinasi dari agen-agen sebelumnya agar seluruh pesan, angka anggaran, dan arahan kreatif tetap selaras.
            </p>
            <div className="space-y-3 pt-2 animate-pulse">
              <div className="h-4 bg-slate-100 rounded w-3/4" />
              <div className="h-4 bg-slate-100 rounded w-full" />
              <div className="h-4 bg-slate-100 rounded w-5/6" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3">
                <div className="h-28 bg-slate-100 rounded-lg" />
                <div className="h-28 bg-slate-100 rounded-lg" />
              </div>
              <div className="h-40 bg-slate-100 rounded-lg mt-2" />
            </div>
          </div>
        )}

        {/* Populated Tab Views */}
        {activeStatus !== "running" && activeData && (
          <>
            {activeTab === "cmo" && outputs.cmo && (
              <CmoTab data={outputs.cmo} monthlyBudget={brief.monthlyBudget} />
            )}
            {activeTab === "ads" && outputs.ads && (
              <AdsTab data={outputs.ads} />
            )}
            {activeTab === "seo" && outputs.seo && (
              <SeoTab data={outputs.seo} />
            )}
            {activeTab === "funnel" && outputs.funnel && (
              <FunnelTab data={outputs.funnel} />
            )}
            {activeTab === "creative" && outputs.creative && (
              <CreativeTab data={outputs.creative} />
            )}
            {activeTab === "analyst" && outputs.analyst && (
              <AnalystTab data={outputs.analyst} />
            )}
          </>
        )}

        {/* Empty State */}
        {activeStatus !== "running" && !activeData && activeStatus !== "error" && (
          <div className="flex flex-col gap-6">
            {!hasAnyOutput ? (
              <>
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                  <div className="xl:col-span-7 flex flex-col justify-between gap-4 py-1">
                    <div className="flex flex-col gap-2.5">
                      <span className="text-xs font-medium text-emerald-700">
                        Siap Dijalankan
                      </span>
                      <h3 className="text-2xl font-bold text-navy-900 leading-tight">
                        Satu brief bisnis untuk menggerakkan 6 spesialis pemasaran.
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                        Lengkapi Brief Bisnis di panel kiri atau muat contoh brief yang sudah tersedia. Keenam agen akan berkoordinasi berurutan mulai dari strategi CMO hingga audit KPI dan rencana eksperimen A/B testing.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={onQuickStartSample}
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Muat Contoh & Jalankan Tim</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRunSingle(activeTab)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-navy-900 hover:border-slate-300 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Jalankan {activeMeta.shortTitle} Saja</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="xl:col-span-5 rounded-lg overflow-hidden border border-slate-200 bg-navy-50 min-h-[180px] relative">
                    {!heroImgFailed ? (
                      <img
                        src={STUDIO_HERO_IMAGE}
                        alt="Meja kerja strategi pemasaran modern dengan diagram funnel dan buku catatan navy"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgFailed(true)}
                        className="w-full h-full object-cover min-h-[180px] lg:h-full"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[180px] bg-gradient-to-br from-navy-900 via-navy-800 to-emerald-700 p-6 flex flex-col justify-end text-white">
                        <div className="text-xs text-emerald-300">
                          GrowthOps Studio
                        </div>
                        <div className="text-base font-semibold mt-1">
                          Alur Kerja Pemasaran Terpadu
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 6 Roles Directory */}
                <div className="pt-4 border-t border-slate-200">
                  <div className="text-xs font-semibold text-navy-900 mb-3">
                    Lingkup Output Departemen
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                    {AGENT_LIST.map((agent) => (
                      <button
                        key={agent.id}
                        type="button"
                        onClick={() => onSelectTab(agent.id)}
                        className="text-left group cursor-pointer border-b border-slate-100 pb-3 hover:border-emerald-300 transition-colors"
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                            {agent.index}
                          </span>
                          <span className="text-sm font-semibold text-navy-900 group-hover:text-emerald-700 transition-colors">
                            {agent.shortTitle}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {agent.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="py-10 flex flex-col items-start gap-3 max-w-lg">
                <span className="font-mono text-xs text-slate-400">
                  Agen {activeMeta.index} belum memiliki hasil
                </span>
                <h3 className="text-lg font-semibold text-navy-900">
                  {activeMeta.roleTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeMeta.description}
                </p>
                <button
                  type="button"
                  disabled={isRunningAll}
                  onClick={() => onRunSingle(activeTab)}
                  className="mt-2 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Jalankan {activeMeta.shortTitle} Sekarang</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

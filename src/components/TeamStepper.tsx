import { Check, Loader2, AlertCircle, Circle } from "lucide-react";
import {
  AGENT_LIST,
  type AgentId,
  type AgentStatuses,
} from "../types/marketing";

interface TeamStepperProps {
  statuses: AgentStatuses;
  activeTab: AgentId;
  onSelectTab: (id: AgentId) => void;
  isRunning: boolean;
}

const STATUS_LABEL: Record<AgentStatuses[AgentId], string> = {
  idle: "Siap",
  running: "Bekerja...",
  done: "Selesai",
  error: "Perlu ulang",
};

export function TeamStepper({
  statuses,
  activeTab,
  onSelectTab,
  isRunning,
}: TeamStepperProps) {
  const doneCount = AGENT_LIST.filter((a) => statuses[a.id] === "done").length;
  const progressPct = (doneCount / AGENT_LIST.length) * 100;

  return (
    <section
      id="rapat-tim"
      aria-label="Alur Kerja Tim Pemasaran"
      className="bg-white border border-slate-200 rounded-xl p-4 lg:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <div className="flex items-baseline gap-2.5">
          <h2 className="text-sm font-semibold text-navy-900">
            Rapat Tim Departemen Pemasaran
          </h2>
          <span className="text-xs text-slate-500">
            Koordinasi berurutan lintas 6 peran spesialis
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span className="font-mono tabular-nums font-medium text-navy-900">
            {doneCount}/6 selesai
          </span>
          {isRunning && (
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              Sedang berjalan
            </span>
          )}
        </div>
      </div>

      {/* Linear progress bar */}
      <div
        className="w-full h-1 bg-slate-100 rounded-full overflow-hidden mb-4"
        role="progressbar"
        aria-valuenow={doneCount}
        aria-valuemin={0}
        aria-valuemax={6}
      >
        <div
          className="h-full bg-emerald-600 transition-all duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* 6-step horizontal stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {AGENT_LIST.map((agent) => {
          const st = statuses[agent.id];
          const isActive = activeTab === agent.id;

          const borderTone = isActive
            ? "border-navy-900 bg-navy-50/70"
            : st === "running"
            ? "border-emerald-500 bg-emerald-50/60"
            : st === "done"
            ? "border-slate-200 bg-white hover:border-emerald-300"
            : st === "error"
            ? "border-red-200 bg-red-50/50 hover:border-red-300"
            : "border-slate-200 bg-slate-50/40 hover:border-slate-300";

          const statusTextColor =
            st === "done"
              ? "text-emerald-700"
              : st === "running"
              ? "text-emerald-700"
              : st === "error"
              ? "text-red-700"
              : "text-slate-500";

          return (
            <button
              key={agent.id}
              type="button"
              onClick={() => onSelectTab(agent.id)}
              className={`group text-left rounded-lg border p-3 transition-colors cursor-pointer flex flex-col gap-1.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40 ${borderTone}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-slate-500 tabular-nums">
                  {agent.index}
                </span>
                {st === "done" ? (
                  <Check
                    className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                    aria-hidden="true"
                  />
                ) : st === "running" ? (
                  <Loader2
                    className="h-3.5 w-3.5 text-emerald-600 animate-spin shrink-0"
                    aria-hidden="true"
                  />
                ) : st === "error" ? (
                  <AlertCircle
                    className="h-3.5 w-3.5 text-red-600 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="h-3 w-3 text-slate-300 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="text-xs font-semibold text-navy-900 truncate">
                {agent.shortTitle}
              </div>
              <div className={`text-[11px] font-medium ${statusTextColor}`}>
                {STATUS_LABEL[st]}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

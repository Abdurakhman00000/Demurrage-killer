 "use client";

import { useMemo, useState } from "react";
import { Search, Send, TriangleAlert } from "lucide-react";
import { useComingSoon } from "../context/coming-soon-context";
import {
  containers,
  formatCurrency,
  getComputedMetrics,
  type Container,
  type ComputedContainerMetrics,
} from "../../../data/containers";

type FilterValue = "ALL" | "SAFE" | "WARNING" | "CRITICAL";

export default function ContainersPage() {
  const [filter, setFilter] = useState<FilterValue>("ALL");
  const [query, setQuery] = useState("");

  const now = useMemo(() => new Date(), []);

  const enriched = useMemo(
    () =>
      containers.map((c) => ({
        container: c,
        metrics: getComputedMetrics(c, now),
      })),
    [now],
  );

  const filtered = enriched.filter(({ container, metrics }) => {
    if (filter !== "ALL" && metrics.status !== filter) return false;
    if (query && !container.container_id.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Containers Risk Grid
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Visual portfolio of every container in your network — colored by
            demurrage risk and financial impact.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <FilterPill
            label="All"
            value="ALL"
            active={filter === "ALL"}
            onClick={setFilter}
          />
          <FilterPill
            label="Safe"
            value="SAFE"
            accent="emerald"
            active={filter === "SAFE"}
            onClick={setFilter}
          />
          <FilterPill
            label="Warning"
            value="WARNING"
            accent="yellow"
            active={filter === "WARNING"}
            onClick={setFilter}
          />
          <FilterPill
            label="Critical"
            value="CRITICAL"
            accent="red"
            active={filter === "CRITICAL"}
            onClick={setFilter}
          />
        </div>
      </header>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-xs text-slate-700 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
            <TriangleAlert className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Show Red Only
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500">
              One click to focus only on containers already generating loss.
            </p>
          </div>
        </div>
        <div className="flex flex-1 items-center gap-2 md:justify-end">
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by container ID…"
              className="w-full rounded-full border border-slate-300 bg-white pl-8 pr-3 py-1.5 text-[11px] text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-slate-500"
            />
          </div>
          <button
            type="button"
            onClick={() => setFilter("CRITICAL")}
            className="hidden rounded-full bg-rose-50 px-3 py-1.5 text-[11px] font-medium text-rose-700 border border-rose-200 sm:inline-flex hover:bg-rose-100"
          >
            Show critical only
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(({ container, metrics }) => (
          <ContainerCard
            key={container.container_id}
            container={container}
            metrics={metrics}
          />
        ))}
      </div>
    </div>
  );
}

function FilterPill(props: {
  label: string;
  value: FilterValue;
  accent?: "emerald" | "yellow" | "red";
  active: boolean;
  onClick: (value: FilterValue) => void;
}) {
  const base =
    "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] transition-colors";
  const activeColor =
    props.accent === "emerald"
      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
      : props.accent === "yellow"
        ? "border-amber-400 bg-amber-50 text-amber-700"
        : props.accent === "red"
          ? "border-rose-500 bg-rose-50 text-rose-700"
          : "border-slate-900 bg-slate-900 text-white";

  const inactive =
    "border-slate-200 bg-white text-slate-600 hover:bg-slate-100";

  return (
    <button
      type="button"
      onClick={() => props.onClick(props.value)}
      className={`${base} ${props.active ? activeColor : inactive}`}
    >
      <span>{props.label}</span>
    </button>
  );
}

function ContainerCard(props: {
  container: Container;
  metrics: ComputedContainerMetrics;
}) {
  const { container, metrics } = props;

  const daysColor =
    metrics.daysLeft < 0
      ? "text-rose-800"
      : metrics.daysLeft <= 3
        ? "text-amber-800"
        : "text-emerald-800";

  const bgGradient =
    metrics.status === "CRITICAL"
      ? "border-rose-400 bg-rose-100"
      : metrics.status === "WARNING"
        ? "border-amber-400 bg-amber-100"
        : "border-emerald-400 bg-emerald-100";

  const statusLabel =
    metrics.status === "CRITICAL"
      ? "Fine Active"
      : metrics.status === "WARNING"
        ? "Deadline Approaching"
        : "Comfort Zone";

  const deadlineStr = metrics.deadlineDate.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
  });

  const arrivalStr = new Date(container.arrival_date).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "2-digit",
    },
  );

  return (
    <div
      className={[
        "relative overflow-hidden rounded-2xl border p-4 text-[13px] text-slate-800 transition duration-200",
        "hover:-translate-y-1 hover:shadow-md",
        bgGradient,
      ].join(" ")}
    >
      <div className="relative flex flex-col gap-3 bg-white">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2 py-1 text-[12px] font-semibold text-white">
              {container.container_id}
            </div>
            <div className="mt-1 text-[11px] text-slate-600">
              {container.shipping_line} · {container.vessel}
            </div>
          </div>
          <div className="text-right text-[11px] text-slate-600">
            <div className="font-semibold text-slate-900">
              {container.port}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">
              Owner: {container.owner}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 text-[12px] text-slate-600">
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span>
              {arrivalStr} →{" "}
              <span className="font-medium text-slate-900">
                {deadlineStr}
              </span>
            </span>
          </div>
          <div
            className={[
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-semibold",
              metrics.daysLeft < 0
                ? "bg-rose-200 text-rose-900"
                : metrics.daysLeft <= 3
                  ? "bg-amber-200 text-amber-900"
                  : "bg-emerald-200 text-emerald-900",
            ].join(" ")}
          >
            <span className={["h-2 w-2 rounded-full", metrics.daysLeft < 0 ? "bg-rose-600" : metrics.daysLeft <= 3 ? "bg-amber-600" : "bg-emerald-600"].join(" ")} />
            <span className="tabular-nums">
              {metrics.daysLeft} days left
            </span>
          </div>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-linear-to-r from-sky-500 via-sky-400 to-indigo-500"
            style={{
              width: `${Math.max(10, Math.min(100, 100 - metrics.daysLeft * 2))}%`,
            }}
          />
        </div>
        <div className="flex items-end justify-between gap-2">
          <div className="space-y-1">
            <div className="text-[11px] text-slate-500">
              Current Loss (USD)
            </div>
            <div className="text-lg font-semibold tabular-nums text-slate-900">
              {formatCurrency(metrics.currentFine)}
            </div>
            <div className="text-[11px] text-slate-500">
              Free time: {container.free_time_days} days · Progressive rate
            </div>
          </div>
          <div className="space-y-1 text-right">
            <div
              className={[
                "inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium",
                metrics.status === "CRITICAL"
                  ? "bg-rose-600 text-white"
                  : metrics.status === "WARNING"
                    ? "bg-amber-500 text-white"
                    : "bg-emerald-600 text-white",
              ].join(" ")}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
              {statusLabel}
            </div>
            <TelegramAlertButton containerId={container.container_id} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TelegramAlertButton({ containerId }: { containerId: string }) {
  const openComingSoon = useComingSoon();
  return (
    <button
      type="button"
      onClick={() =>
        openComingSoon({
          title: "Telegram Alert",
          description: `Instant notification to the container owner (e.g. ${containerId}) via Telegram will be available soon. You will be able to send one-click alerts when a unit enters the red zone or is about to hit the deadline.`,
        })
      }
      className="mt-2 inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-2 py-1 text-[10px] font-medium text-slate-700 hover:bg-slate-50"
    >
      <Send className="h-3 w-3" />
      Telegram Alert
    </button>
  );
}


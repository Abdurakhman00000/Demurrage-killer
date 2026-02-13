 "use client";

import {
  AlertTriangle,
  Bell,
  Clock,
  Download,
} from "lucide-react";
import { useComingSoon } from "./context/coming-soon-context";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEffect, useMemo, useState } from "react";
import {
  containers,
  formatCurrency,
  getAggregatedStats,
  getComputedMetrics,
  getMonthlyLossTrend,
  getRiskDistribution,
  getStatusDistribution,
} from "../../data/containers";

const LIVE_INCREMENT = 0.01;
const LIVE_INTERVAL_MS = 5000;

export default function DashboardPage() {
  const [now, setNow] = useState(() => new Date());
  const [liveOffset, setLiveOffset] = useState(0);
  const openComingSoon = useComingSoon();

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
      setLiveOffset((prev) => Number((prev + LIVE_INCREMENT).toFixed(2)));
    }, LIVE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const computed = useMemo(
    () =>
      containers.map((c) => {
        const metrics = getComputedMetrics(c, now);
        return { container: c, metrics };
      }),
    [now],
  );

  const stats = useMemo(() => getAggregatedStats(now), [now]);
  const totalLossWithLive = stats.totalFine + liveOffset;

  const newestContainers = computed
    .slice()
    .sort(
      (a, b) =>
        new Date(b.container.arrival_date).getTime() -
        new Date(a.container.arrival_date).getTime(),
    )
    .slice(0, 4);

  const oldContainers = computed
    .slice()
    .sort(
      (a, b) =>
        new Date(a.container.arrival_date).getTime() -
        new Date(b.container.arrival_date).getTime(),
    )
    .slice(0, 4);

  const statusDistribution = useMemo(
    () => getStatusDistribution(now),
    [now],
  );
  const monthlyLossTrend = useMemo(
    () => getMonthlyLossTrend(now),
    [now],
  );
  const riskDistribution = useMemo(
    () => getRiskDistribution(now),
    [now],
  );

  const criticalCount = stats.critical;
  const warningCount = stats.warning;

  return (
    <div className="space-y-6 pb-4">
      <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Shipping Guard AI
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Demurrage Killer — Smart Container Risk Dashboard
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate-600">
            Your money should not be standing in a port. One glance at this
            screen in the morning — and your manager knows exactly which
            containers to save first.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <Clock className="h-3.5 w-3.5 text-slate-500" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
                Today
              </span>
              <span className="text-[11px]">
                {now.toLocaleString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.26em]">
                System Status
              </span>
              <span className="text-[11px] font-medium">
                Live monitoring
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard
          title="Total Containers"
          value={stats.totalContainers}
          accent="cyan"
          helper="All active import units under control."
        />
        <StatCard
          title="New Containers"
          value={newestContainers.length}
          accent="violet"
          helper="Fresh arrivals in the last wave."
        />
        <StatCard
          title="Old Containers"
          value={oldContainers.length}
          accent="blue"
          helper="Sitting the longest in port."
        />
        <StatCard
          title="Critical (With Fine)"
          value={criticalCount}
          accent="red"
          helper="Currently generating real financial loss."
          icon="alert"
        />
      </section>

      <section className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
        <div className="space-y-4">
          <LiveLossCard
            totalLoss={stats.totalFine}
            liveOffset={liveOffset}
            forecastLoss={stats.forecastLoss}
          />
          <SummaryStrip
            safe={stats.safe}
            warning={warningCount}
            critical={criticalCount}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
          <ExportCard />
        </div>
      </section>

      <section
        id="analytics"
        className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1.2fr)]"
      >
        <ChartCard title="Containers by Status" helper="Live snapshot by traffic-light logic.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={statusDistribution}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1e293b"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#9ca3af", fontSize: 11 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#9ca3af", fontSize: 11 }}
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(15,23,42,0.9)" }}
                contentStyle={{
                  backgroundColor: "#020617",
                  borderRadius: 12,
                  border: "1px solid rgba(56,189,248,0.45)",
                  boxShadow: "0 0 18px rgba(56,189,248,0.45)",
                  padding: 10,
                }}
              />
              <Bar
                dataKey="value"
                radius={[6, 6, 0, 0]}
                animationDuration={800}
                style={{ filter: "drop-shadow(0 0 12px rgba(56,189,248,0.7))" }}
                fill="#22d3ee"
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Monthly Loss Trend"
          helper="Demurrage accumulation by month."
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyLossTrend}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1e293b"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#9ca3af", fontSize: 11 }}
              />
              <YAxis
                tickFormatter={(v: number) => `$${(v / 1000).toFixed(1)}k`}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#9ca3af", fontSize: 11 }}
              />
              <Tooltip
                cursor={{ stroke: "#22d3ee", strokeWidth: 1 }}
                formatter={(value: number | undefined) => [
                  formatCurrency(value ?? 0),
                  "Loss",
                ]}
                contentStyle={{
                  backgroundColor: "#020617",
                  borderRadius: 12,
                  border: "1px solid rgba(129,140,248,0.4)",
                  boxShadow: "0 0 18px rgba(129,140,248,0.5)",
                  padding: 10,
                }}
              />
              <Line
                type="monotone"
                dataKey="loss"
                stroke="#a855f7"
                strokeWidth={2}
                dot={{ r: 3, strokeWidth: 1 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Risk Distribution"
          helper="How many containers sit in each risk band."
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={riskDistribution} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1f2937"
                horizontal={false}
              />
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="name"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#9ca3af", fontSize: 11 }}
              />
              <Tooltip
                cursor={{ fill: "rgba(15,23,42,0.9)" }}
                contentStyle={{
                  backgroundColor: "#020617",
                  borderRadius: 12,
                  border: "1px solid rgba(56,189,248,0.4)",
                  boxShadow: "0 0 18px rgba(56,189,248,0.5)",
                  padding: 10,
                }}
              />
              <Bar
                dataKey="value"
                radius={[0, 8, 8, 0]}
                fill="#4ade80"
                animationDuration={700}
                style={{
                  filter: "drop-shadow(0 0 14px rgba(74,222,128,0.7))",
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </section>

      <section className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-base font-semibold tracking-wide text-slate-900">
              Container Watchlist
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Live overview of demurrage risk by container. Red rows are already
              burning real money.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <LegendDot color="bg-emerald-400" label="Safe" />
            <LegendDot color="bg-yellow-300" label="Warning" />
            <LegendDot color="bg-red-400" label="Critical" />
            <button
              type="button"
              onClick={() =>
                openComingSoon({
                  title: "Filter: Critical only",
                  description:
                    "Quick filter to show only containers already in demurrage will be available soon. You will be able to focus on the red zone with one click and export or alert from there.",
                })
              }
              className="inline-flex items-center gap-1 rounded-full border border-slate-600 bg-slate-900/80 px-3 py-1 text-[11px] text-slate-200 hover:border-cyan-400/60 hover:text-cyan-100"
            >
              <Bell className="h-3.5 w-3.5" />
              Show critical only
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-[minmax(0,3.2fr)_minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,1.1fr)_minmax(0,1.6fr)] border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-500 uppercase tracking-[0.15em]">
            <div>Container Info</div>
            <div>Location</div>
            <div>Timeline</div>
            <div className="text-right">Days Left</div>
            <div className="text-right">Current Loss</div>
          </div>
          <div className="divide-y divide-slate-100">
            {computed.map(({ container, metrics }) => (
              <ContainerRow
                key={container.container_id}
                container={container}
                metrics={metrics}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard(props: {
  title: string;
  value: number;
  helper: string;
  accent: "cyan" | "violet" | "blue" | "red";
  icon?: "alert";
}) {
  const topBorder =
    props.accent === "cyan"
      ? "border-t-sky-500"
      : props.accent === "violet"
        ? "border-t-indigo-500"
        : props.accent === "blue"
          ? "border-t-blue-500"
          : "border-t-rose-500";

  return (
    <div
      className={[
        "relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-3.5 text-xs shadow-sm transition-transform duration-200 hover:-translate-y-0.5",
        "border-t-4",
        topBorder,
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            {props.title}
          </div>
          <div className="mt-2 text-2xl font-semibold leading-none text-slate-900">
            {props.value}
          </div>
        </div>
        {props.icon === "alert" ? (
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600">
            <AlertTriangle className="h-4 w-4" />
          </div>
        ) : (
          <div className="h-8 w-8 rounded-full border border-slate-100 bg-slate-50" />
        )}
      </div>
      <p className="mt-2 text-[11px] text-slate-500">{props.helper}</p>
    </div>
  );
}

function LiveLossCard(props: {
  totalLoss: number;
  liveOffset: number;
  forecastLoss: number;
}) {
  const formattedTotal = formatCurrency(props.totalLoss + props.liveOffset);
  const forecast = formatCurrency(props.forecastLoss);
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
            Active Loss Counter
          </div>
          <div className="mt-2 text-[13px] text-slate-600">
            Every five seconds we add one more cent — a tiny but very real
            reflection of demurrage slowly eating into your margin.
          </div>
        </div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
            Active Loss (USD)
          </div>
          <div className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-slate-900">
            {formattedTotal}
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Forecast to end of week:{" "}
            <span className="font-medium text-slate-900">{forecast}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryStrip(props: {
  safe: number;
  warning: number;
  critical: number;
}) {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-[11px] text-slate-700 shadow-sm sm:grid-cols-3">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <div>
          <div className="font-semibold text-slate-900">Safe zone</div>
          <div className="text-[11px] text-slate-500">
            {props.safe} containers are comfortably within free time.
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <div>
          <div className="font-semibold text-slate-900">Warning zone</div>
          <div className="text-[11px] text-slate-500">
            {props.warning} units will enter demurrage in the next three days.
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-rose-500" />
        <div>
          <div className="font-semibold text-slate-900">Critical zone</div>
          <div className="text-[11px] text-slate-500">
            {props.critical} containers are already generating loss right now.
          </div>
        </div>
      </div>
    </div>
  );
}

function ExportCard() {
  const openComingSoon = useComingSoon();
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-700 shadow-sm">
      <div>
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          <Download className="h-3.5 w-3.5" />
          Reporting
        </div>
        <h3 className="mt-2 text-sm font-semibold text-slate-900">
          Export loss report for accounting
        </h3>
        <p className="mt-2 text-[11px] text-slate-600">
          One click and finance gets a clean PDF snapshot of all active
          demurrage, grouped by port and shipping line. No more manual Excel
          gymnastics.
        </p>
      </div>
      <button
        type="button"
        onClick={() =>
          openComingSoon({
            title: "Download loss report (PDF)",
            description:
              "One-click PDF export for accounting is in development. You will get a clean snapshot of all active demurrage by port and shipping line — no more manual Excel work. Coming in the next release.",
          })
        }
        className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-slate-800"
      >
        <Download className="h-3 w-3" />
        Download loss report (PDF)
      </button>
    </div>
  );
}

function LegendDot(props: { color: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-2 py-1 text-slate-600 shadow-sm">
      <span className={`h-2 w-2 rounded-full ${props.color}`} />
      <span className="text-[11px]">{props.label}</span>
    </div>
  );
}

import type { Container, ComputedContainerMetrics } from "../../data/containers";

function ContainerRow(props: {
  container: Container;
  metrics: ComputedContainerMetrics;
}) {
  const { container, metrics } = props;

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

  const daysLeftDisplay = metrics.daysLeft.toString();

  const progressRatio = (() => {
    const totalSpan = container.free_time_days + 10;
    const elapsed =
      container.free_time_days - metrics.daysLeft + (metrics.daysLeft < 0 ? Math.abs(metrics.daysLeft) : 0);
    return Math.max(0, Math.min(1, elapsed / totalSpan));
  })();

  const statusColor =
    metrics.status === "SAFE"
      ? "text-emerald-600"
      : metrics.status === "WARNING"
        ? "text-amber-600"
        : "text-rose-600";

  const bgRow =
    metrics.status === "CRITICAL"
      ? "bg-rose-50"
      : metrics.status === "WARNING"
        ? "bg-amber-50"
        : "bg-emerald-50";

  const badgeBg =
    metrics.status === "CRITICAL"
      ? "bg-rose-50 border-rose-200"
      : metrics.status === "WARNING"
        ? "bg-amber-50 border-amber-200"
        : "bg-emerald-50 border-emerald-200";

  const daysColor =
    metrics.daysLeft < 0
      ? "text-rose-600"
      : metrics.daysLeft <= 3
        ? "text-amber-600"
        : "text-emerald-600";

  const fineFlash =
    metrics.currentFine > 0 ? "animate-[pulse_1.3s_ease-in-out_infinite]" : "";

  return (
    <div
      className={[
        "grid items-center gap-3 px-4 py-3 text-[12px] transition-colors",
        "grid-cols-[minmax(0,3.2fr)_minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,1.1fr)_minmax(0,1.6fr)]",
        bgRow,
      ].join(" ")}
    >
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-slate-900/80 px-1.5 py-1 text-[11px] font-semibold text-slate-100">
            {container.container_id}
          </span>
          <span className="text-[10px] text-slate-400">
            {container.shipping_line} · {container.vessel}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-slate-400">
          <span>Owner: {container.owner}</span>
          <span className="h-1 w-1 rounded-full bg-slate-600" />
          <span>Free time: {container.free_time_days} days</span>
        </div>
      </div>
      <div className="text-[10px] text-slate-300">
        <div className="font-medium">{container.port}</div>
        <div className="mt-0.5 text-slate-400">
          Updated{" "}
          {new Date(container.last_update).toLocaleString("en-US", {
            month: "short",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px] text-slate-400">
          <span>{arrivalStr}</span>
          <span className="h-px flex-1 bg-linear-to-r from-slate-600/60 via-slate-500/80 to-transparent" />
          <span className="text-right">{deadlineStr}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div
            className={[
              "h-full rounded-full",
              metrics.status === "SAFE"
                ? "bg-linear-to-r from-emerald-500 to-teal-500"
                : metrics.status === "WARNING"
                  ? "bg-linear-to-r from-amber-400 to-orange-400"
                  : "bg-linear-to-r from-rose-400 to-red-500",
            ].join(" ")}
            style={{ width: `${Math.max(8, progressRatio * 100)}%` }}
          />
        </div>
      </div>
      <div className="text-right">
        <div className={`font-semibold tabular-nums ${daysColor}`}>
          {daysLeftDisplay}
        </div>
        <div className="mt-0.5 text-[10px] text-slate-500">days left</div>
      </div>
      <div className="text-right">
        <div
          className={[
            "inline-flex items-center justify-end gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold tabular-nums",
            badgeBg,
            fineFlash,
          ].join(" ")}
        >
          {formatCurrency(metrics.currentFine)}
        </div>
        <div className="mt-0.5 text-[10px] text-slate-500">current demurrage</div>
      </div>
    </div>
  );
}

function ChartCard(props: {
  title: string;
  helper?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-64 flex-col rounded-2xl border border-slate-200 bg-white p-3.5 text-xs text-slate-700 shadow-sm">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-semibold text-slate-100">
            {props.title}
          </div>
          {props.helper ? (
            <div className="text-[10px] text-slate-400">{props.helper}</div>
          ) : null}
        </div>
      </div>
      <div className="mt-1 flex-1">
        {props.children}
      </div>
    </div>
  );
}


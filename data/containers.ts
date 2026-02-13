export type ContainerStatus = "SAFE" | "WARNING" | "CRITICAL";

export interface Container {
  /** Unique container id, e.g. CMAU8823104 */
  container_id: string;
  /** Owner or client name */
  owner: string;
  /** ISO date string when container arrived to port */
  arrival_date: string;
  /** ISO date string when we last synced data */
  last_update: string;
  /** Port name */
  port: string;
  /** Shipping line / carrier */
  shipping_line: string;
  /** Vessel name (for table details) */
  vessel: string;
  /** Free time days allowed before demurrage starts */
  free_time_days: number;
  /** Daily fine for the first 1–5 days of delay */
  daily_fine_low: number;
  /** Daily fine starting from the 6th day of delay */
  daily_fine_high: number;
}

export interface ComputedContainerMetrics {
  deadlineDate: Date;
  daysLeft: number;
  status: ContainerStatus;
  currentFine: number;
  /** 0–100 abstract risk level for charts */
  riskScore: number;
}

export const FREE_TIME_DEFAULT_DAYS = 7;
export const LOW_RATE_PER_DAY = 100;
export const HIGH_RATE_PER_DAY = 250;

/**
 * All mock container data for the MVP lives here.
 * These dates are intentionally spread around "now" to simulate chaos.
 */
export const containers: Container[] = [
  {
    container_id: "CMAU8823104",
    owner: "Atlas Retail Group",
    arrival_date: "2026-01-15",
    last_update: "2026-02-11T08:12:00Z",
    port: "Hamburg",
    shipping_line: "CMA CGM",
    vessel: "CMA CGM Aurora",
    free_time_days: 7,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "MSCU7749201",
    owner: "Northwind Logistics",
    arrival_date: "2026-01-25",
    last_update: "2026-02-11T09:05:00Z",
    port: "Rotterdam",
    shipping_line: "MSC",
    vessel: "MSC Titan",
    free_time_days: 7,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "TGHU9236110",
    owner: "Skyline Fashion Ltd",
    arrival_date: "2026-02-01",
    last_update: "2026-02-11T06:42:00Z",
    port: "Antwerp",
    shipping_line: "Maersk",
    vessel: "Maersk Horizon",
    free_time_days: 10,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "MAEU5512037",
    owner: "Evergreen Foods",
    arrival_date: "2026-02-05",
    last_update: "2026-02-11T11:23:00Z",
    port: "Hamburg",
    shipping_line: "Maersk",
    vessel: "Maersk Baltic Star",
    free_time_days: 5,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "TRLU8023194",
    owner: "Baltic Timber Trading",
    arrival_date: "2026-01-10",
    last_update: "2026-02-11T05:11:00Z",
    port: "Gdansk",
    shipping_line: "ONE",
    vessel: "ONE Phoenix",
    free_time_days: 7,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "TEMU6639205",
    owner: "Polar Electronics",
    arrival_date: "2026-02-07",
    last_update: "2026-02-11T10:02:00Z",
    port: "Rotterdam",
    shipping_line: "Hapag-Lloyd",
    vessel: "Hapag Arctic",
    free_time_days: 7,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "FCIU9012377",
    owner: "Nova Auto Parts",
    arrival_date: "2026-01-05",
    last_update: "2026-02-11T04:45:00Z",
    port: "Antwerp",
    shipping_line: "COSCO",
    vessel: "COSCO Meridian",
    free_time_days: 7,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "SEGU7712399",
    owner: "Helios Chemicals",
    arrival_date: "2026-01-28",
    last_update: "2026-02-11T07:59:00Z",
    port: "Hamburg",
    shipping_line: "Evergreen",
    vessel: "Ever Zenith",
    free_time_days: 4,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "GESU5528790",
    owner: "Urban Home Supplies",
    arrival_date: "2026-02-08",
    last_update: "2026-02-11T12:18:00Z",
    port: "Rotterdam",
    shipping_line: "CMA CGM",
    vessel: "CMA CGM Horizon",
    free_time_days: 9,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "HLXU8832003",
    owner: "Skybridge Pharma",
    arrival_date: "2026-02-03",
    last_update: "2026-02-11T03:27:00Z",
    port: "Antwerp",
    shipping_line: "Hapag-Lloyd",
    vessel: "Hapag Polaris",
    free_time_days: 3,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "APHU7712033",
    owner: "Coastal Textiles",
    arrival_date: "2025-12-29",
    last_update: "2026-02-11T09:39:00Z",
    port: "Hamburg",
    shipping_line: "Maersk",
    vessel: "Maersk Baltic Star",
    free_time_days: 7,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "MRKU9921038",
    owner: "Silverline Furniture",
    arrival_date: "2026-01-20",
    last_update: "2026-02-11T06:03:00Z",
    port: "Gdansk",
    shipping_line: "MSC",
    vessel: "MSC Horizon",
    free_time_days: 10,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "TCLU5521094",
    owner: "Aurora Components",
    arrival_date: "2026-02-09",
    last_update: "2026-02-11T10:49:00Z",
    port: "Rotterdam",
    shipping_line: "CMA CGM",
    vessel: "CMA CGM Aurora",
    free_time_days: 5,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "OOLU8810251",
    owner: "Global Fresh Foods",
    arrival_date: "2026-01-18",
    last_update: "2026-02-11T02:11:00Z",
    port: "Antwerp",
    shipping_line: "OOCL",
    vessel: "OOCL Infinity",
    free_time_days: 4,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "CAXU7702304",
    owner: "Metro Construction",
    arrival_date: "2026-01-30",
    last_update: "2026-02-11T07:22:00Z",
    port: "Hamburg",
    shipping_line: "COSCO",
    vessel: "COSCO Meridian",
    free_time_days: 6,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "HASU9033118",
    owner: "Bluewave Marine",
    arrival_date: "2026-02-10",
    last_update: "2026-02-11T13:03:00Z",
    port: "Gdansk",
    shipping_line: "Hapag-Lloyd",
    vessel: "Hapag Arctic",
    free_time_days: 7,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "ECMU7728109",
    owner: "Nordic Steelworks",
    arrival_date: "2026-01-08",
    last_update: "2026-02-11T01:34:00Z",
    port: "Rotterdam",
    shipping_line: "Evergreen",
    vessel: "Ever Zenith",
    free_time_days: 5,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "WHLU9017206",
    owner: "City Lights Electronics",
    arrival_date: "2026-02-06",
    last_update: "2026-02-11T08:51:00Z",
    port: "Hamburg",
    shipping_line: "ONE",
    vessel: "ONE Phoenix",
    free_time_days: 8,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "NYKU6610934",
    owner: "Harbor Fashion Group",
    arrival_date: "2026-01-22",
    last_update: "2026-02-11T05:58:00Z",
    port: "Antwerp",
    shipping_line: "NYK Line",
    vessel: "NYK Aurora",
    free_time_days: 6,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
  {
    container_id: "FSCU8023416",
    owner: "Prime Medical Devices",
    arrival_date: "2026-02-02",
    last_update: "2026-02-11T09:14:00Z",
    port: "Gdansk",
    shipping_line: "Maersk",
    vessel: "Maersk Horizon",
    free_time_days: 9,
    daily_fine_low: 100,
    daily_fine_high: 250,
  },
];

export function computeDeadlineDate(container: Container): Date {
  const arrival = new Date(container.arrival_date + "T00:00:00");
  const deadline = new Date(arrival);
  deadline.setDate(deadline.getDate() + container.free_time_days);
  return deadline;
}

export function computeDaysLeft(container: Container, now = new Date()): number {
  const deadline = computeDeadlineDate(container);
  const diffMs = deadline.getTime() - now.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function computeStatus(daysLeft: number): ContainerStatus {
  if (daysLeft > 3) return "SAFE";
  if (daysLeft >= 0) return "WARNING";
  return "CRITICAL";
}

export function computeFineAmount(
  container: Container,
  now = new Date(),
): number {
  const deadline = computeDeadlineDate(container);
  const diffMs = now.getTime() - deadline.getTime();
  const daysLate = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (daysLate <= 0) return 0;

  const lowDays = Math.min(daysLate, 5);
  const highDays = Math.max(daysLate - 5, 0);

  const lowPart = lowDays * container.daily_fine_low;
  const highPart = highDays * container.daily_fine_high;

  return lowPart + highPart;
}

export function computeRiskScore(
  container: Container,
  now = new Date(),
): number {
  const daysLeft = computeDaysLeft(container, now);
  const fine = computeFineAmount(container, now);

  let score = 0;

  if (daysLeft < 0) {
    score = 80 + Math.min(Math.abs(daysLeft) * 2, 20);
  } else if (daysLeft <= 3) {
    score = 50 + (3 - daysLeft) * 5;
  } else {
    score = 20;
  }

  score += Math.min(fine / 500, 20);

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function getComputedMetrics(
  container: Container,
  now = new Date(),
): ComputedContainerMetrics {
  const deadlineDate = computeDeadlineDate(container);
  const daysLeft = computeDaysLeft(container, now);
  const status = computeStatus(daysLeft);
  const currentFine = computeFineAmount(container, now);
  const riskScore = computeRiskScore(container, now);

  return {
    deadlineDate,
    daysLeft,
    status,
    currentFine,
    riskScore,
  };
}

export function formatCurrency(amount: number): string {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function getAggregatedStats(now = new Date()) {
  let totalFine = 0;
  let safe = 0;
  let warning = 0;
  let critical = 0;

  for (const c of containers) {
    const { status, currentFine } = getComputedMetrics(c, now);
    totalFine += currentFine;
    if (status === "SAFE") safe += 1;
    if (status === "WARNING") warning += 1;
    if (status === "CRITICAL") critical += 1;
  }

  const totalContainers = containers.length;
  const forecastLoss =
    totalFine === 0 ? 0 : Math.round(totalFine * 3.5 * 0.1) * 10;

  return {
    totalContainers,
    safe,
    warning,
    critical,
    totalFine,
    forecastLoss,
  };
}

export function getMonthlyLossTrend(now = new Date()) {
  const buckets = new Map<string, number>();

  for (const c of containers) {
    const metrics = getComputedMetrics(c, now);
    if (metrics.currentFine <= 0) continue;

    const deadline = metrics.deadlineDate;
    const key = `${deadline.getFullYear()}-${String(deadline.getMonth() + 1).padStart(2, "0")}`;
    const existing = buckets.get(key) ?? 0;
    buckets.set(key, existing + metrics.currentFine);
  }

  const entries = Array.from(buckets.entries()).sort(([a], [b]) =>
    a.localeCompare(b),
  );

  const monthFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
  });

  return entries.map(([key, value]) => {
    const [year, month] = key.split("-");
    const date = new Date(Number(year), Number(month) - 1, 1);
    return {
      name: monthFormatter.format(date),
      loss: Number(value.toFixed(2)),
    };
  });
}

export function getStatusDistribution(now = new Date()) {
  const stats = getAggregatedStats(now);
  return [
    { name: "Safe", value: stats.safe },
    { name: "Warning", value: stats.warning },
    { name: "Critical", value: stats.critical },
  ];
}

export function getRiskDistribution(now = new Date()) {
  const buckets = {
    Low: 0,
    Medium: 0,
    High: 0,
  };

  for (const c of containers) {
    const { riskScore } = getComputedMetrics(c, now);
    if (riskScore < 40) buckets.Low += 1;
    else if (riskScore < 70) buckets.Medium += 1;
    else buckets.High += 1;
  }

  return [
    { name: "Low", value: buckets.Low },
    { name: "Medium", value: buckets.Medium },
    { name: "High", value: buckets.High },
  ];
}


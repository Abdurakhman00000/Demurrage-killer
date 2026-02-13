 "use client";

import { useState } from "react";
import { Bell, Clock3, Moon, User } from "lucide-react";

export default function SettingsPage() {
  const [theme, setTheme] = useState<"dark" | "darker">("dark");
  const [notifications, setNotifications] = useState(true);
  const [criticalOnly, setCriticalOnly] = useState(true);
  const [interval, setInterval] = useState("5");

  return (
    <div className="space-y-5">
      <header className="space-y-1.5">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 md:text-2xl">
          Command Center Settings
        </h1>
        <p className="max-w-xl text-xs text-slate-600">
          Configure how Demurrage Killer behaves for your team. All controls
          here are part of the MVP demo — no real API changes are triggered.
        </p>
      </header>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.7fr)]">
        <div className="space-y-4">
          <SettingsCard
            icon={<User className="h-4 w-4" />}
            title="Profile"
            description="Operator identity shown in reports and exported PDFs."
          >
            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-300">Full name</label>
                <input
                  defaultValue="Operations Manager, Europe"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-[11px] text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-slate-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-300">
                  Email for alerts
                </label>
                <input
                  defaultValue="ops@shipping-guard.ai"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-[11px] text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-slate-500"
                />
              </div>
            </div>
          </SettingsCard>

          <SettingsCard
            icon={<Moon className="h-4 w-4" />}
            title="Theme"
            description="Dark mode is enforced for the MVP demo. You can still preview contrast levels here."
          >
            <div className="flex gap-3 text-xs">
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={[
                  "flex-1 rounded-xl border px-3 py-2 text-left transition-colors",
                  theme === "dark"
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                ].join(" ")}
              >
                <div className="text-[11px] font-semibold">Classic dark</div>
                <div className="mt-0.5 text-[10px] text-slate-300/90">
                  Optimized for control rooms and long shifts.
                </div>
              </button>
              <button
                type="button"
                onClick={() => setTheme("darker")}
                className={[
                  "flex-1 rounded-xl border px-3 py-2 text-left transition-colors",
                  theme === "darker"
                    ? "border-slate-900 bg-slate-800 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                ].join(" ")}
              >
                <div className="text-[11px] font-semibold">Midnight glass</div>
                <div className="mt-0.5 text-[10px] text-slate-300/90">
                  Higher contrast, stronger neon glow.
                </div>
              </button>
            </div>
          </SettingsCard>
        </div>

        <div className="space-y-4">
          <SettingsCard
            icon={<Bell className="h-4 w-4" />}
            title="Notifications"
            description="Control when Demurrage Killer should proactively ping your team."
          >
            <div className="space-y-3 text-xs">
              <ToggleRow
                label="Enable notifications"
                description="Allow the system to generate Telegram and email alerts."
                value={notifications}
                onChange={setNotifications}
              />
              <ToggleRow
                label="Only for critical containers"
                description="Reduce noise and only alert when real loss is being generated."
                value={criticalOnly}
                onChange={setCriticalOnly}
              />
              <p className="mt-1 text-[10px] text-slate-400">
                In this MVP, toggles do not call any real API — they are here to
                show how the production system will behave.
              </p>
            </div>
          </SettingsCard>

          <SettingsCard
            icon={<Clock3 className="h-4 w-4" />}
            title="Data refresh interval"
            description="Define how frequently the dashboard should pull fresh status from carriers and terminals."
          >
            <div className="flex items-center gap-3 text-xs">
              <select
                value={interval}
                onChange={(e) => setInterval(e.target.value)}
                className="w-32 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[11px] text-slate-900 outline-none ring-0 focus:border-slate-500"
              >
                <option value="1">Every 1 minute</option>
                <option value="5">Every 5 minutes</option>
                <option value="15">Every 15 minutes</option>
                <option value="60">Every hour</option>
              </select>
              <p className="text-[11px] text-slate-300/90">
                For the live demo this timer is simulated — it does not hit any
                external systems but makes the UI feel &quot;wired into&quot;
                real infrastructure.
              </p>
            </div>
          </SettingsCard>
        </div>
      </section>
    </div>
  );
}

function SettingsCard(props: {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-700 shadow-sm">
      <div className="mb-2 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white">
          {props.icon}
        </div>
        <div>
          <div className="text-[11px] font-semibold text-slate-900">
            {props.title}
          </div>
          <p className="text-[10px] text-slate-500">{props.description}</p>
        </div>
      </div>
      <div className="mt-2">{props.children}</div>
    </div>
  );
}

function ToggleRow(props: {
  label: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <div className="text-[11px] font-medium text-slate-900">
          {props.label}
        </div>
        <p className="text-[10px] text-slate-500">{props.description}</p>
      </div>
      <button
        type="button"
        onClick={() => props.onChange(!props.value)}
        className={[
          "relative inline-flex h-5 w-9 items-center rounded-full border transition-colors",
          props.value
            ? "border-slate-900 bg-slate-900"
            : "border-slate-300 bg-slate-200",
        ].join(" ")}
      >
        <span
          className={[
            "inline-block h-3.5 w-3.5 transform rounded-full bg-slate-100 transition-transform",
            props.value ? "translate-x-3.5" : "translate-x-1",
          ].join(" ")}
        />
      </button>
    </div>
  );
}


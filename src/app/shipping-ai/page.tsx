"use client";

import { Sparkles } from "lucide-react";

export default function ShippingAIPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <div className="max-w-xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-slate-200 bg-white shadow-lg">
          <Sparkles className="h-10 w-10 text-slate-600" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
          Shipping AI
        </h1>
        <p className="mt-2 text-base font-medium text-amber-600">
          Coming Soon
        </p>
        <p className="mt-6 text-sm leading-relaxed text-slate-600">
          Shipping AI will combine container tracking, carrier feeds, and
          predictive analytics to automate demurrage risk alerts, suggest
          optimal document submission times, and forecast weekly losses. It will
          integrate with AIS, carrier APIs, and your existing systems to give
          you a single intelligent layer over your entire supply chain.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          Stay tuned — we are building something powerful for logistics teams.
        </p>
      </div>
    </div>
  );
}

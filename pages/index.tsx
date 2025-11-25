// pages/index.tsx
import Head from "next/head";
import { useState } from "react";

type AuditListing = {
  listNumber: number;
  title: string;
  location: string;
  askingPrice: number;
  cashFlow: number | null;
  multiple: number | null;
  verdict: "REAL" | "JUNK";
  redFlags: string;
  notes: string;
};

type AuditDay = {
  date: string;
  dateDisplay: string;
  total: number;
  real: number;
  junk: number;
  listings: AuditListing[];
};

const money = (n?: number | null) =>
  n == null
    ? "—"
    : n.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      });

// Static data - wire to Supabase later
const auditData: AuditDay[] = [
  {
    date: "2024-11-25",
    dateDisplay: "November 25, 2024",
    total: 10,
    real: 1,
    junk: 9,
    listings: [
      {
        listNumber: 2443789,
        title: "Commercial and Residential Pressure Washing",
        location: "Bullitt County, KY",
        askingPrice: 1125000,
        cashFlow: 308555,
        multiple: 3.65,
        verdict: "REAL",
        redFlags: "",
        notes: "Real broker (Edison Business Advisors). Real photos. Established 1980.",
      },
      {
        listNumber: 2444412,
        title: "Profitable Water Damage Cleanup Company",
        location: "Chattanooga, TN",
        askingPrice: 238900,
        cashFlow: 267448,
        multiple: 0.89,
        verdict: "JUNK",
        redFlags: "Impossible multiple, no photos, copy-paste description",
        notes: "",
      },
      {
        listNumber: 2444418,
        title: "Water Damage and Mold-Remediation Business",
        location: "Rock Hill, SC",
        askingPrice: 241900,
        cashFlow: 260484,
        multiple: 0.93,
        verdict: "JUNK",
        redFlags: "Impossible multiple, same broker spam network",
        notes: "",
      },
      {
        listNumber: 2444416,
        title: "Restoration Service Business",
        location: "Myrtle Beach, SC",
        askingPrice: 236900,
        cashFlow: 261471,
        multiple: 0.91,
        verdict: "JUNK",
        redFlags: "Cash flow higher than asking price",
        notes: "",
      },
      {
        listNumber: 2444007,
        title: "High-Demand Water Damage Restoration",
        location: "Houston, TX",
        askingPrice: 229000,
        cashFlow: 279000,
        multiple: 0.82,
        verdict: "JUNK",
        redFlags: "Impossible multiple, no photos",
        notes: "",
      },
      {
        listNumber: 2444128,
        title: "Established Vent/Window Cleaning Franchise",
        location: "Ocoee, FL",
        askingPrice: 50000,
        cashFlow: 250000,
        multiple: 0.2,
        verdict: "JUNK",
        redFlags: "Franchise recruitment, not a real business",
        notes: "",
      },
      {
        listNumber: 2444448,
        title: "Scalable Commercial Cleaning Franchise",
        location: "Charlotte, NC",
        askingPrice: 435000,
        cashFlow: 175000,
        multiple: 2.49,
        verdict: "JUNK",
        redFlags: "Master franchise territory, not operating business",
        notes: "",
      },
      {
        listNumber: 2436305,
        title: "Handyman, Housekeeping and Concierge",
        location: "Winter Garden, FL",
        askingPrice: 575000,
        cashFlow: 200000,
        multiple: 2.88,
        verdict: "JUNK",
        redFlags: "No photos, round numbers, 40 years but no evidence",
        notes: "",
      },
      {
        listNumber: 2443670,
        title: "Local Business - Hood Cleaning",
        location: "Bristol, TN",
        askingPrice: 235000,
        cashFlow: 213000,
        multiple: 1.1,
        verdict: "JUNK",
        redFlags: "Near-impossible multiple, no photos",
        notes: "",
      },
      {
        listNumber: 2418246,
        title: "Systemized Cleaning Biz – Recurring Clients",
        location: "Denton County, TX",
        askingPrice: 30000,
        cashFlow: 19000,
        multiple: 1.58,
        verdict: "JUNK",
        redFlags: "Established 2025 - brand new, unverifiable",
        notes: "",
      },
    ],
  },
];

// Calculate totals
const totalDays = auditData.length;
const totalListings = auditData.reduce((sum, day) => sum + day.total, 0);
const totalReal = auditData.reduce((sum, day) => sum + day.real, 0);
const totalJunk = auditData.reduce((sum, day) => sum + day.junk, 0);
const junkPercent = Math.round((totalJunk / totalListings) * 100);

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const latestDay = auditData[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Wire to your email capture (ConvertKit, Supabase, etc.)
    console.log("Subscribe:", email);
    setSubmitted(true);
  };

  return (
    <>
      <Head>
        <title>Sosville Index — Cleaning Business M&A Intelligence</title>
        <meta
          name="description"
          content="Daily audit of cleaning business listings. Real vs junk. Full transparency."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400;500;600&family=Inter:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="min-h-screen bg-stone-50 font-serif">
        {/* Header */}
        <header className="border-b border-stone-200">
          <div className="mx-auto max-w-4xl px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-600"></div>
              <span className="text-lg font-medium tracking-tight text-stone-900">
                Sosville Index
              </span>
            </div>
            <button className="font-sans text-sm text-stone-500 hover:text-stone-900 transition-colors">
              Subscribe
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-6">
          {/* Niche Tabs */}
          <div className="border-b border-stone-200 pb-8 pt-10">
            <div className="flex gap-8">
              {["Cleaning", "Vending", "ATM"].map((niche, i) => (
                <button
                  key={niche}
                  className={`pb-1 font-sans text-sm tracking-wide transition-all ${
                    i === 0
                      ? "border-b-2 border-stone-900 text-stone-900"
                      : "cursor-not-allowed text-stone-300"
                  }`}
                  disabled={i !== 0}
                >
                  {niche}
                </button>
              ))}
            </div>
          </div>

          {/* Headline */}
          <div className="pb-10 pt-12">
            <p className="mb-3 font-sans text-sm text-stone-400">
              30-Day BizBuySell Audit · Day {totalDays}
            </p>
            <h1 className="mb-4 text-4xl leading-tight text-stone-900 md:text-5xl">
              {junkPercent}% of listings are junk.
            </h1>
            <p className="text-lg text-stone-500">
              Every new cleaning business listing, analyzed daily. Full transparency.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="mb-16 grid grid-cols-2 gap-px border border-stone-200 bg-stone-200 md:grid-cols-4">
            <div className="bg-stone-50 p-6">
              <p className="mb-2 font-sans text-xs uppercase tracking-wider text-stone-400">
                Days
              </p>
              <p className="text-3xl text-stone-900">{totalDays}</p>
              <p className="font-sans text-sm text-stone-400">of 30</p>
            </div>
            <div className="bg-stone-50 p-6">
              <p className="mb-2 font-sans text-xs uppercase tracking-wider text-stone-400">
                Reviewed
              </p>
              <p className="text-3xl text-stone-900">{totalListings}</p>
              <p className="font-sans text-sm text-stone-400">listings</p>
            </div>
            <div className="bg-stone-50 p-6">
              <p className="mb-2 font-sans text-xs uppercase tracking-wider text-stone-400">
                Real
              </p>
              <p className="text-3xl text-emerald-600">{totalReal}</p>
              <p className="font-sans text-sm text-emerald-600">{100 - junkPercent}%</p>
            </div>
            <div className="bg-stone-50 p-6">
              <p className="mb-2 font-sans text-xs uppercase tracking-wider text-stone-400">
                Junk
              </p>
              <p className="text-3xl text-red-500">{totalJunk}</p>
              <p className="font-sans text-sm text-red-500">{junkPercent}%</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-16">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-sans text-xs uppercase tracking-wider text-stone-400">
                Audit Progress
              </span>
            </div>
            <div className="h-1 w-full bg-stone-200">
              <div
                className="h-1 bg-stone-900 transition-all"
                style={{ width: `${(totalDays / 30) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Latest Day */}
          <div className="mb-16">
            <h2 className="mb-8 font-sans text-xs uppercase tracking-wider text-stone-400">
              {latestDay.dateDisplay}
            </h2>

            {/* Day Summary */}
            <div className="mb-8 flex items-center gap-6 border-b border-stone-200 pb-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-emerald-500"></div>
                <span className="text-lg text-stone-900">{latestDay.real} Real</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-400"></div>
                <span className="text-lg text-stone-900">{latestDay.junk} Junk</span>
              </div>
            </div>

            {/* Listings */}
            <div className="space-y-4">
              {latestDay.listings.map((listing) => (
                <div
                  key={listing.listNumber}
                  className={`border-l-2 py-3 pl-6 ${
                    listing.verdict === "REAL"
                      ? "border-emerald-500 bg-emerald-50/30"
                      : "border-stone-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-3">
                        <span
                          className={`rounded px-2 py-0.5 font-sans text-xs font-medium ${
                            listing.verdict === "REAL"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {listing.verdict}
                        </span>
                        <span className="font-sans text-xs text-stone-400">
                          {listing.location}
                        </span>
                      </div>
                      <h3 className="mb-1 truncate text-stone-900">{listing.title}</h3>
                      {listing.redFlags && (
                        <p className="font-sans text-sm text-red-500">
                          {listing.redFlags}
                        </p>
                      )}
                      {listing.verdict === "REAL" && listing.notes && (
                        <p className="font-sans text-sm text-emerald-700">
                          {listing.notes}
                        </p>
                      )}
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="font-medium text-stone-900">
                        {money(listing.askingPrice)}
                      </p>
                      <p
                        className={`font-sans text-sm ${
                          listing.multiple && listing.multiple >= 2.5
                            ? "text-emerald-600"
                            : listing.multiple && listing.multiple >= 1.5
                            ? "text-stone-500"
                            : "text-red-500"
                        }`}
                      >
                        {listing.multiple?.toFixed(2)}x
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pull Quote */}
          <div className="mb-16 border-y border-stone-200 py-12">
            <p className="max-w-2xl text-2xl leading-relaxed text-stone-900">
              Most cleaning business listings are spam, franchise recruitment, or
              mathematically impossible deals. We audit every one so you don't waste
              your time.
            </p>
          </div>

          {/* Email Capture */}
          <div className="py-16 text-center">
            <h2 className="mb-3 text-2xl text-stone-900">Get the daily audit</h2>
            <p className="mb-8 text-stone-500">
              Free. Every morning. Unsubscribe anytime.
            </p>
            {submitted ? (
              <p className="font-sans text-emerald-600">You're in. Check your inbox.</p>
            ) : (
              <form onSubmit={handleSubmit} className="mx-auto flex max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  className="flex-1 border border-r-0 border-stone-300 bg-white px-4 py-3 font-sans text-stone-900 placeholder-stone-400 focus:border-stone-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-stone-900 px-6 py-3 font-sans text-sm text-white transition-colors hover:bg-stone-800"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-stone-200 py-8">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-6 font-sans text-sm text-stone-400">
            <span>© 2024 Sosville Group</span>
            <a href="/methodology" className="transition-colors hover:text-stone-600">
              Full Methodology
            </a>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        .font-serif {
          font-family: "Source Serif 4", Georgia, serif;
        }
        .font-sans {
          font-family: "Inter", system-ui, sans-serif;
        }
      `}</style>
    </>
  );
}

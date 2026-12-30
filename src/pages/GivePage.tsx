import React, { useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Heart,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { CHURCH_INFO } from '../data/mockData';
import { useChurch } from '../context/ChurchContext';

const FUNDS = ['Tithe', 'Offering', 'Missions & Outreach', 'Building Fund'];

export const GivePage: React.FC = () => {
  const { pushToast, recordDemoGiving, givingRecords } = useChurch();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Simulated card checkout state
  const [currency, setCurrency] = useState<'KES' | 'USD'>('KES');
  const [amount, setAmount] = useState<number>(2000);
  const [frequency, setFrequency] = useState<'One-Time' | 'Monthly'>('One-Time');
  const [fund, setFund] = useState(FUNDS[0]);
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [checkoutDone, setCheckoutDone] = useState(false);

  const copyValue = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      pushToast('Copied!', `${label} copied to clipboard.`);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      pushToast('Copy manually', value);
    }
  };

  const presets = currency === 'KES' ? [500, 1000, 2000, 5000] : [10, 25, 50, 100];

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    recordDemoGiving({
      method: 'Card / Stripe',
      fund,
      frequency,
      currency,
      amount: Number(amount) || 0,
      donorName: donorName.trim() || 'Guest Supporter',
      donorEmail: donorEmail.trim() || 'demo@example.com',
    });
    setCheckoutDone(true);
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            Demo Proposal — No Real Payment
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Partner in Generosity
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Preview how Jehovah Nissi Church members and global friends can give effortlessly via
            M-Pesa, local bank transfer, or international card.
          </p>
        </div>
      </section>

      {/* Notice Banner */}
      <section className="border-b border-amber-200 bg-amber-50 dark:border-amber-900/50 dark:bg-amber-950/30">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-3.5 text-xs text-amber-900 sm:items-center sm:px-6 lg:px-8 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 sm:mt-0 dark:text-amber-400" />
          <p>
            <strong>Important:</strong> All Paybill, Till, and bank account numbers displayed below
            are <strong>placeholder details for Nairobi client review</strong>. No real transactions
            can be processed on this prototype.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* M-PESA CARD */}
          <article className="surface-card flex flex-col overflow-hidden border-emerald-500/30">
            <div className="bg-emerald-700 p-6 text-white">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-100">
                  <Smartphone className="h-4 w-4" />
                  Kenya Mobile Money
                </span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                  Placeholder
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold">M-Pesa Express</h2>
              <p className="mt-1 text-xs text-emerald-100">Fastest option across Nairobi</p>
            </div>

            <div className="flex flex-1 flex-col space-y-4 p-6">
              <div className="rounded-2xl bg-[#FAF8F5] p-4 dark:bg-slate-800/70">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Paybill Number (Demo)
                    </p>
                    <p className="mt-0.5 text-2xl font-extrabold tracking-widest text-[#0F172A] dark:text-white">
                      {CHURCH_INFO.giving.mpesaPaybill}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      copyValue('paybill', CHURCH_INFO.giving.mpesaPaybill, 'Paybill Number')
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    aria-label="Copy Paybill"
                  >
                    {copiedKey === 'paybill' ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {CHURCH_INFO.giving.mpesaAccountOptions.map((acc) => (
                    <span
                      key={acc}
                      className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300"
                    >
                      Acc: {acc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Buy Goods Till (Demo)
                  </p>
                  <p className="text-lg font-bold tracking-wider text-[#0F172A] dark:text-white">
                    {CHURCH_INFO.giving.mpesaTill}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('till', CHURCH_INFO.giving.mpesaTill, 'Till Number')}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-200"
                  aria-label="Copy Till number"
                >
                  {copiedKey === 'till' ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <ol className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <li>1. Open M-Pesa → Lipa na M-Pesa → Paybill</li>
                <li>2. Enter placeholder Business No. above</li>
                <li>3. Use Account Name: TITHE, OFFERING, or MISSIONS</li>
                <li>4. Confirm amount and enter your PIN</li>
              </ol>
            </div>
          </article>

          {/* BANK TRANSFER CARD */}
          <article className="surface-card flex flex-col overflow-hidden">
            <div className="bg-[#0F172A] p-6 text-white">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
                  <Building2 className="h-4 w-4" />
                  Local & Wire
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                  Placeholder
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold">Bank Transfer</h2>
              <p className="mt-1 text-xs text-slate-300">EFT, PesaLink, RTGS & SWIFT</p>
            </div>

            <div className="flex flex-1 flex-col space-y-3.5 p-6 text-sm">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Bank & Branch
                </p>
                <p className="font-semibold text-[#0F172A] dark:text-white">
                  {CHURCH_INFO.giving.bankName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {CHURCH_INFO.giving.bankBranch}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Account Name
                </p>
                <p className="font-semibold text-[#0F172A] dark:text-white">
                  {CHURCH_INFO.giving.bankAccountName}
                </p>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#FAF8F5] p-3.5 dark:bg-slate-800/70">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    KES Account (Demo)
                  </p>
                  <p className="font-mono text-sm font-bold text-[#0F172A] dark:text-white">
                    {CHURCH_INFO.giving.bankAccountKes}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyValue('kes', CHURCH_INFO.giving.bankAccountKes, 'KES Account Number')
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  aria-label="Copy KES account"
                >
                  {copiedKey === 'kes' ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#FAF8F5] p-3.5 dark:bg-slate-800/70">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    USD Account (Demo)
                  </p>
                  <p className="font-mono text-sm font-bold text-[#0F172A] dark:text-white">
                    {CHURCH_INFO.giving.bankAccountUsd}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyValue('usd', CHURCH_INFO.giving.bankAccountUsd, 'USD Account Number')
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  aria-label="Copy USD account"
                >
                  {copiedKey === 'usd' ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                SWIFT Code (Demo): <strong className="font-mono">{CHURCH_INFO.giving.swiftCode}</strong>
              </p>
            </div>
          </article>

          {/* INTERNATIONAL CARD / STRIPE PREVIEW */}
          <article className="surface-card flex flex-col overflow-hidden border-amber-500/40">
            <div className="bg-gradient-to-br from-[#D97706] to-[#B45309] p-6 text-white">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-100">
                  <CreditCard className="h-4 w-4" />
                  Diaspora & Global
                </span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                  Simulated
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold">Card / Stripe</h2>
              <p className="mt-1 text-xs text-amber-100">Visa, Mastercard, Apple Pay (Preview)</p>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Test the interactive online checkout experience for diaspora members and visiting
                guests giving from abroad. Supports one-time or recurring pledges.
              </p>
              <div className="mt-5 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#D97706]" />
                  Encrypted receipt workflow preview
                </p>
                <p className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-[#D97706]" />
                  Choose Tithe, Offering, Missions, or Building
                </p>
              </div>
              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutDone(false);
                    setCheckoutOpen(true);
                  }}
                  className="btn-primary w-full"
                >
                  <CreditCard className="h-4 w-4" />
                  Open Demo Giving Modal
                </button>
                <p className="mt-2 text-center text-[11px] text-slate-500 dark:text-slate-400">
                  Demo Proposal — No real payment
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Impact Summary */}
        <div className="mt-12 grid gap-4 rounded-3xl bg-[#F2EDE4]/80 p-6 sm:grid-cols-3 sm:p-8 dark:bg-slate-900/60">
          {[
            { stat: '250+', label: 'Families reached monthly via Kawangware outreach (mock stat)' },
            { stat: '40+', label: 'Students mentored & supported with school kits (mock stat)' },
            { stat: '100%', label: 'Transparent annual stewardship reporting to elders' },
          ].map((item) => (
            <div key={item.stat} className="text-center">
              <p className="text-3xl font-extrabold text-[#D97706] sm:text-4xl">{item.stat}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Local Demo Records */}
        {givingRecords.length > 0 && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
              Simulated Demo Giving Activity (Stored in Browser)
            </h3>
            <div className="mt-3 space-y-2">
              {givingRecords.map((rec) => (
                <div
                  key={rec.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAF8F5] px-4 py-2.5 text-xs dark:bg-slate-800/70"
                >
                  <span className="font-semibold text-[#0F172A] dark:text-white">
                    {rec.donorName} · {rec.fund} ({rec.frequency})
                  </span>
                  <span className="font-bold text-[#B45309] dark:text-amber-400">
                    {rec.currency} {rec.amount.toLocaleString()} (Demo)
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Simulated Checkout Modal */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Simulated Giving Checkout"
        >
          <div
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm animate-fade-in"
            onClick={() => setCheckoutOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg animate-slide-up overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0F172A]">
            <div className="flex items-start justify-between gap-3 bg-[#0F172A] px-6 py-4 text-white">
              <div>
                <span className="inline-block rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Demo Proposal — No Real Payment
                </span>
                <h2 className="mt-1 text-lg font-bold">Simulated Online Giving</h2>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close checkout"
                className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {checkoutDone ? (
                <div className="space-y-4 py-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] dark:text-white">
                    Demo Gift Simulated!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Recorded <strong>{currency} {amount.toLocaleString()}</strong> ({frequency}) for{' '}
                    <strong>{fund}</strong>. No card was charged and no payment occurred.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(false)}
                    className="btn-primary"
                  >
                    Return to Giving Page
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {(['One-Time', 'Monthly'] as const).map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => setFrequency(freq)}
                        className={`min-h-[42px] rounded-xl border text-xs font-semibold transition-all ${
                          frequency === freq
                            ? 'border-[#D97706] bg-amber-500/15 text-[#B45309] dark:text-amber-300'
                            : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {freq}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={currency}
                      onChange={(e) => {
                        const c = e.target.value as 'KES' | 'USD';
                        setCurrency(c);
                        setAmount(c === 'KES' ? 2000 : 25);
                      }}
                      className="input-field !w-28"
                    >
                      <option value="KES">KES</option>
                      <option value="USD">USD</option>
                    </select>
                    <input
                      type="number"
                      min={1}
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="input-field flex-1 font-bold"
                    />
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {presets.map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAmount(val)}
                        className={`min-h-[38px] rounded-lg border text-xs font-semibold ${
                          amount === val
                            ? 'border-[#D97706] bg-[#D97706] text-white'
                            : 'border-slate-200 text-slate-700 hover:border-amber-400 dark:border-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {val.toLocaleString()}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Designated Fund
                    </label>
                    <select
                      value={fund}
                      onChange={(e) => setFund(e.target.value)}
                      className="input-field"
                    >
                      {FUNDS.map((f) => (
                        <option key={f}>{f}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Full Name"
                      className="input-field"
                    />
                    <input
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="Receipt Email"
                      className="input-field"
                    />
                  </div>

                  <div className="rounded-xl border border-dashed border-amber-400/70 bg-amber-50/70 p-3 text-center text-[11px] text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                    Stripe Elements card input is intentionally disabled in this proposal preview.
                    Clicking below only records a local demo entry.
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Simulate {currency} {amount.toLocaleString()} {frequency} Gift
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

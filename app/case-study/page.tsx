import { CheckCircle2 } from 'lucide-react';

export default function CaseStudy() {
  return (
    <div className="max-w-3xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <header className="space-y-4">
        <div className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-medium text-teal-800">
          Design Assignment
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight">
          Pace: Personal Finance for Young Professionals
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          A simpler, less intimidating way to understand money habits without spreadsheets or guilt.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-900 border-b border-slate-200 pb-2">
          1. Problem Framing
        </h2>
        <div className="prose prose-slate max-w-none">
          <p>
            <strong>Target User:</strong> First-job professionals (Gen Z / young Millennials) managing a salary for the first time.
          </p>
          <p>
            <strong>The Problem:</strong> Traditional finance apps are built like accounting software. They show red numbers, complex charts, and focus heavily on strict budgeting. This causes anxiety. Young professionals don't want to be accountants; they just want to know: <em>"Am I okay?"</em> and <em>"Can I buy this without feeling guilty?"</em>
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-900 border-b border-slate-200 pb-2">
          2. Information Architecture
        </h2>
        <div className="prose prose-slate max-w-none">
          <p>The app is structured to prioritize immediate peace of mind over granular data:</p>
          <ul className="space-y-2 list-none pl-0">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-teal-500 mt-0.5 shrink-0" />
              <span><strong>Overview (Home):</strong> The very first thing the user sees is "Safe to spend this week." It abstracts away fixed costs (rent, bills) and gives them a single, actionable number.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-teal-500 mt-0.5 shrink-0" />
              <span><strong>Activity:</strong> A chronological list of transactions, but with a twist—focusing on the emotional value of the purchase rather than just the category.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-teal-500 mt-0.5 shrink-0" />
              <span><strong>Goals:</strong> Visual, emoji-driven buckets for saving.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-900 border-b border-slate-200 pb-2">
          3. Unique Feature: The "Vibe Check"
        </h2>
        <div className="prose prose-slate max-w-none">
          <p>
            Instead of forcing users to categorize a coffee as "Food & Dining", Pace asks them to tag it with a <strong>Vibe</strong>: <em>Worth it</em>, <em>Necessity</em>, or <em>Regret</em>.
          </p>
          <p>
            <strong>Why?</strong> Financial health is behavioral. If a user spends $200 on a concert and tags it "Worth it," the app shouldn't make them feel bad. But if they spend $50 on Ubers and tag it "Regret," that's an actionable insight. The weekly "Vibe Check" flow turns budgeting into a mindful reflection exercise rather than a math problem.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-slate-900 border-b border-slate-200 pb-2">
          4. Visual Design & UX Reasoning
        </h2>
        <div className="prose prose-slate max-w-none">
          <ul className="space-y-4 list-none pl-0">
            <li>
              <strong>Typography:</strong> Using <em>Playfair Display</em> (serif) for headings gives the app an editorial, lifestyle feel, moving away from the sterile, technical look of traditional banking apps. <em>Inter</em> is used for data legibility.
            </li>
            <li>
              <strong>Color Palette:</strong> Avoided the traditional "Stock Market Red/Green". Instead, used calming teals, indigos, and soft off-whites to reduce financial anxiety.
            </li>
            <li>
              <strong>"Safe to Spend" Metric:</strong> By calculating (Income - Fixed Expenses - Savings Goals) / 4 weeks, the app gives the user a weekly allowance. This reduces cognitive load. They don't need to check 15 budget categories; they just check one number.
            </li>
            <li>
              <strong>Frictionless Interactions:</strong> The Vibe Check flow is designed like a story or a dating app—one card at a time, big tap targets, completed in seconds.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { SectionLabel } from '../components/ui'
import {
  CLOUD_RUNTIME,
  LAUNCH_URL,
  ONBOARDING_FAQ,
  ONBOARDING_STEPS,
  ROUTING_MODES,
  ROUTING_AUTHORITY,
  RUNTIME_SCOPE,
} from '../data/cloudRuntime'
import { POSTURE } from '../data/publicStatus'
import CommercialNotice from '../components/CommercialNotice'
import { ENTERPRISE_CONTACT_URL, GUEST_PREVIEW_URL, SANDBOX_SIGNUP_URL } from '../data/evaluationOffer'

/**
 * /get-started — the client onboarding path (W-12).
 *
 * A prospective client should be able to read this page and know what FEUS is,
 * how they sign in, how their tenant is onboarded, how connections and
 * environments are declared, how agent permissions and human approvals are set,
 * how model selection works, and where audit and spend records live — without
 * installing anything.
 */
export default function GetStartedPage() {
  return (
    <div className="bg-navy-950 min-h-screen">
      <SEO
        title="Get started with FEUS"
        description="The onboarding path for a new FEUS client: what FEUS is, how you sign in with Microsoft Entra ID, how a tenant is provisioned, how connections and environments are declared, how agent permissions and approvals are set, and where audit and spend records live."
      />

      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <SectionLabel>Client onboarding</SectionLabel>
          <h1 className="section-heading text-4xl sm:text-5xl mt-4">
            Getting started with FEUS
          </h1>
          <p className="mt-6 text-gray-300 leading-relaxed">
            FEUS.ai is a governed assistant for database and data operations. Every
            request it handles is classified, checked against the Platform
            Constitution, and recorded. Each request routes only to a model that is
            eligible for the request and environment, and any proposed tool action
            passes its own governed checks. When FEUS refuses, it names the rule
            that refused and what would have to change.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            You do not need an editor, an agent framework, or a local install. The
            cloud runtime is a browser surface. Existing customer access remains
            organization-scoped. A new evaluator can instead open the private
            synthetic sandbox with verified Microsoft sign-in, without a staff
            invitation; that route cannot reach customer or production targets.
            For a customer-specific controlled evaluation, ask for a{' '}
            <Link to="/demo" className="text-feus-200 underline underline-offset-2">
              guided live demonstration
            </Link>{' '}
            instead.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Demonstrations use sample data and an agreed budget, led by a FEUS engineer; an offline walkthrough is also available. Adoption then sets up your own identities, targets and permissions.
          </p>
          <p className="mt-4 text-gray-200 leading-relaxed">
            {POSTURE.engagementModel}
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            {CLOUD_RUNTIME.availabilitySummary}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href={GUEST_PREVIEW_URL} className="btn-primary">Explore as a guest</a>
            <a href={SANDBOX_SIGNUP_URL} className="btn-secondary">Start my free 14-day evaluation</a>
            <Link to="/journey" className="btn-secondary">Evaluation journey</Link>
            <Link to={ENTERPRISE_CONTACT_URL} className="btn-secondary">
              Evaluate FEUS for my organization
            </Link>
            <Link to="/demo" className="btn-secondary">
              See a demonstration first
            </Link>
            <a
              href={LAUNCH_URL}
              className="btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sign in (already onboarded)
            </a>
          </div>
          <CommercialNotice />
          <p className="mt-4 text-gray-300">Review the <Link to="/readiness" className="underline">customer-specific readiness pack</Link> and <Link to="/trial" className="underline">how the trial works</Link>.</p>

          <details className="mt-8 rounded-lg border border-white/10 bg-white/[0.03] p-5">
            <summary className="cursor-pointer text-sm font-bold text-feus-200">
              Service details
            </summary>
            <p className="mt-3 text-sm text-gray-300 leading-relaxed">{CLOUD_RUNTIME.qualification}</p>
          </details>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <SectionLabel>Your first 15 minutes</SectionLabel>
          <h2 className="text-2xl font-bold text-white mt-4">Start with Guest Preview, then keep your work in a private evaluation</h2>
          <ol className="mt-6 space-y-4 text-gray-300">
            <li className="glass-card rounded-2xl p-6"><strong className="text-white">1 · Explore as a guest.</strong> Ask a DataOps question without registration. Guest Preview uses genuine AI responses, approved public knowledge and sanitized examples, with no customer connections, tools, approvals or evidence claims.</li>
            <li className="glass-card rounded-2xl p-6"><strong className="text-white">2 · Start an authenticated evaluation.</strong> Select Start my free 14-day evaluation, acknowledge the synthetic-only terms and complete Microsoft authentication. Eligible guest context can be carried through a one-time, short-lived handoff with explicit consent.</li>
            <li className="glass-card rounded-2xl p-6"><strong className="text-white">3 · Verify the workspace.</strong> FEUS should create or resume one private organization, show its synthetic-only evaluation target, and display the readiness/start time and 14-day expiry. A retry must not reset that expiry.</li>
            <li className="glass-card rounded-2xl p-6"><strong className="text-white">4 · Start with Hello FEUS.</strong> Ask what the current workspace can do, which agents are available, and which targets are permitted. Confirm the human requester and execution identity separately.</li>
            <li className="glass-card rounded-2xl p-6"><strong className="text-white">5 · Use synthetic data.</strong> Ask for 3 Customers and 5 related Orders with seed 42. Verify the exact row counts, foreign keys and downloadable output.</li>
            <li className="glass-card rounded-2xl p-6"><strong className="text-white">6 · Review a reversible plan.</strong> Ask FEUS to plan one approved reversible setting change in the private evaluation without executing. Verify target, baseline, impact, rollback and plan hash.</li>
            <li className="glass-card rounded-2xl p-6"><strong className="text-white">7 · Return.</strong> Sign out, sign in again and verify the same organization, conversation evidence and original expiry.</li>
          </ol>
          <p className="mt-5 text-sm text-gray-400">The sandbox never connects to SQL1-FEG or a customer production system. Production, non-synthetic targets and destructive operations are outside this route.</p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">Choose the right adoption path</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="glass-card rounded-2xl p-6">
              <p className="text-xs font-bold text-feus-300 uppercase tracking-wider">Hosted browser</p>
              <h3 className="mt-3 text-lg font-bold text-white">Sandbox and guided enterprise use</h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">Use Microsoft sign-in, the private workbench, policy-approved agents, durable conversations, audit/approval evidence and the synthetic target. Customer targets are qualified separately during onboarding.</p>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <p className="text-xs font-bold text-feus-300 uppercase tracking-wider">Expert / VS Code / MCP</p>
              <h3 className="mt-3 text-lg font-bold text-white">Customer-environment operation</h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">Use the supported private distribution when FEUS must run from your workstation or runner. Your operator qualifies identity, target, TLS, connectivity, relay and least-privilege permissions before any governed SQL.</p>
            </div>
          </div>
          <div className="mt-6 glass-card rounded-2xl p-6">
            <h3 className="text-base font-bold text-white">Commercial sequence</h3>
            <p className="mt-3 text-sm text-gray-400 leading-relaxed">Scope and success criteria → customer readiness → identity and target qualification → onboarding → administrator trial activation → evidence/value review → package selection → explicit proposal and billing authorization → support, audit, renewal and rollback handoff.</p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-2">The onboarding path</h2>
          <p className="text-sm text-gray-400 mb-6 leading-relaxed">
            Nine steps, with the owner of each one named. FEUS does not ask for
            access before the scope of the evaluation is agreed.
          </p>
          <ol className="space-y-4">
            {ONBOARDING_STEPS.map((step) => (
              <li key={step.number} className="glass-card rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-sm font-bold text-feus-300">{step.number}</span>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                    {step.owner}
                  </span>
                </div>
                <p className="mt-3 text-sm text-gray-400 leading-relaxed">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">How FEUS Auto chooses a model</h2>
          <p className="text-gray-300 leading-relaxed">{ROUTING_AUTHORITY.statement}</p>
          <p className="mt-3 text-gray-300 leading-relaxed">{ROUTING_AUTHORITY.modeRule}</p>
          <div className="glass-card mt-6 rounded-2xl p-6">
            <dl className="space-y-3">
              {ROUTING_MODES.map((mode) => (
                <div key={mode.id} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt className="text-sm font-bold text-white">
                    {mode.label}
                    {mode.isDefault && (
                      <span className="ml-2 text-xs font-semibold text-feus-300">default</span>
                    )}
                  </dt>
                  <dd className="text-sm text-gray-400 leading-relaxed">{mode.summary}</dd>
                </div>
              ))}
            </dl>
          </div>
          <details className="mt-4 rounded-lg border border-white/10 p-5 text-sm text-gray-400">
            <summary className="cursor-pointer font-bold text-feus-200">Model governance details</summary>
            <p className="mt-3 leading-relaxed">
              {ROUTING_AUTHORITY.modelQualification} {ROUTING_AUTHORITY.foundryRouterNote}
            </p>
          </details>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">Audit and spend</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-base font-bold text-white">Audit</h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                Each turn appends a routing record to a hash-linked chain held in
                durable Azure Table Storage, keyed by tenant. The runtime shows a
                correlation identifier for every turn, and the chain can be read
                back by that identifier. Refusals are recorded exactly like
                successful turns.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-base font-bold text-white">Spend</h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                Tokens in, tokens out, and an estimated cost are recorded per turn
                and accumulated in a per-tenant ledger. Cost basis is labelled
                estimated because it is derived from published unit rates rather
                than an invoice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">Availability and controls</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {RUNTIME_SCOPE.map((group) => (
              <div key={group.heading} className="glass-card rounded-2xl p-6">
                <h3 className="text-base font-bold text-white">{group.heading}</h3>
                <ul className="mt-3 space-y-2 list-disc list-inside text-sm text-gray-400 leading-relaxed">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">Questions clients ask first</h2>
          <div className="space-y-3">
            {ONBOARDING_FAQ.map((item) => (
              <details key={item.q} className="glass-card rounded-2xl p-6">
                <summary className="cursor-pointer text-base font-bold text-white">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm text-gray-400 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white">Ready when you are</h2>
          <p className="mt-3 text-gray-300 leading-relaxed">
            Open the runtime if your access is already granted, or start the
            scoping conversation and we will take it from step one.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={SANDBOX_SIGNUP_URL}
              className="btn-primary"
            >
              Start my free 14-day evaluation
            </a>
            <a
              href={LAUNCH_URL}
              className="btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sign in
            </a>
            <Link to="/cloud-runtime" className="btn-secondary">
              What the runtime does
            </Link>
            <Link to="/trust" className="btn-secondary">
              Trust Center
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

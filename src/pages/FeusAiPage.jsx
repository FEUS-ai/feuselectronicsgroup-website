import { Link } from 'react-router-dom'
import { ArrowRight, CircleDollarSign, FileCheck2, ShieldCheck, UserRoundCheck } from 'lucide-react'
import SEO from '../components/SEO'
import AnimatedSection from '../components/AnimatedSection'
import WorkflowVisual from '../components/WorkflowVisual'
import { SectionLabel, CTAButton, GlowDivider } from '../components/ui'
import { POSTURE, PRODUCT_FAMILIES } from '../data/publicStatus'
import { CLOUD_RUNTIME, LAUNCH_URL } from '../data/cloudRuntime'
import { ENTERPRISE_CONTACT_URL, GUEST_PREVIEW_URL, SANDBOX_SIGNUP_URL } from '../data/evaluationOffer'

const operatingPrinciples = [
  {
    icon: UserRoundCheck,
    title: 'Human authority',
    description: 'People set intent, choose the target, and remain involved when risk or change requires a decision.',
  },
  {
    icon: ShieldCheck,
    title: 'Bounded execution',
    description: 'Identity, policy, data safeguards, and capability scope constrain what a workflow may do.',
  },
  {
    icon: FileCheck2,
    title: 'Evidence by design',
    description: 'Requests, decisions, and permitted outcomes are structured for review and operational accountability.',
  },
  {
    icon: CircleDollarSign,
    title: 'Cost-aware operation',
    description: 'Architecture and workflow choices can account for resource use, efficiency, and sustainable operating value.',
  },
]

/**
 * /feus-ai — primary FEUS.ai product page.
 *
 * Leads with business outcome, governed automation, platform capabilities,
 * and an adoption CTA. Capability status lives in the Trust Center (/trust,
 * /status) and is linked from here.
 */
export default function FeusAiPage() {
  return (
    <div className="bg-navy-950 min-h-screen">
      <SEO
        title="FEUS.ai Platform"
        description="FEUS.ai is a governed AI operations platform running in production on Microsoft Azure: policy-aware model routing, approvals, audit evidence and governed database operations."
      />

      <section className="relative flex min-h-[680px] items-center overflow-hidden bg-ink px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">
        <img
          src="/brand/feus-hero-system.webp"
          alt=""
          width="1600"
          height="1040"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[66%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/25" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            <SectionLabel>{POSTURE.headline}</SectionLabel>
            <h1 className="mt-5 font-display text-5xl font-bold text-white sm:text-6xl">FEUS.ai</h1>
            <p className="mt-3 text-sm font-semibold text-feus-200">A product of FEUS Electronics Group</p>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-200">
              Turn operational intent into controlled action across AI, data, assurance, and automation.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-300">
              FEUS.ai coordinates agents, tools, policies, approvals, and evidence behind a unified operator experience. {POSTURE.architectureStatement}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={GUEST_PREVIEW_URL} className="btn-primary">Explore as a guest</a>
              <a href={SANDBOX_SIGNUP_URL} className="btn-secondary">Start my free 14-day evaluation</a>
              <Link to={ENTERPRISE_CONTACT_URL} className="btn-secondary">Evaluate FEUS for my organization</Link>
              <CTAButton to="/journey" variant="secondary">Evaluation journey</CTAButton>
              <CTAButton to="/demo" variant="secondary">Request a demonstration</CTAButton>
              <CTAButton to="/get-started" variant="secondary">See the adoption path</CTAButton>
              <CTAButton to="/agents" variant="secondary">Explore the agent portfolio</CTAButton>
            </div>
            <p className="mt-4 max-w-2xl text-sm text-slate-300">
              {CLOUD_RUNTIME.environmentLabel}. Guest Preview provides genuine, limited AI conversations using approved public knowledge and sanitized examples. The authenticated evaluation uses Microsoft Entra ID, sample data and an agreed budget. Neither route grants customer access; enterprise onboarding adds separately qualified private workspaces and governed operations.
            </p>
            <p className="mt-4 text-sm text-slate-400">
              Already onboarded?{' '}
              <a
                href={LAUNCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-feus-200 underline underline-offset-2"
              >
                Sign in
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>{' '}
              &mdash; requires an account your organisation has granted.
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-400">
              {POSTURE.availabilityQualifier}{' '}
              <Link to="/status" className="font-semibold text-feus-200 underline underline-offset-2">Capability status</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section-light py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionLabel tone="light">Choose your first step</SectionLabel>
          <h2 className="section-heading mt-5 text-ink">The right experience for what you need now.</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="surface-card p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-feus-800">Guest Preview</p>
              <h3 className="mt-3 text-xl font-bold text-ink">Ask now, without registration</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">Five genuine AI responses per session, contextual follow-ups, representative DataOps scenarios and clear limits. No tool execution or customer access.</p>
              <a href={GUEST_PREVIEW_URL} className="btn-primary mt-6 inline-flex">Explore as a guest</a>
            </article>
            <article className="surface-card p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-feus-800">Free 14-Day Evaluation</p>
              <h3 className="mt-3 text-xl font-bold text-ink">Try governed work privately</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">An authenticated private synthetic evaluation workspace with persistent conversations, human approval, execution evidence and applicable usage limits.</p>
              <a href={SANDBOX_SIGNUP_URL} className="btn-secondary mt-6 inline-flex">Start my free 14-day evaluation</a>
            </article>
            <article className="surface-card p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-feus-800">Enterprise Adoption</p>
              <h3 className="mt-3 text-xl font-bold text-ink">Qualify your own environment</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">Customer-specific onboarding, approved connectivity, identity and policy integration, governed operations and the existing commercial process.</p>
              <Link to={ENTERPRISE_CONTACT_URL} className="btn-secondary mt-6 inline-flex">Evaluate FEUS for my organization</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
            <AnimatedSection>
              <SectionLabel tone="light">Operating model</SectionLabel>
              <h2 className="section-heading mt-5 text-ink">From SQL Server health assessment to accountable change.</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                FEUS.ai is designed to help data teams assess a workload, draft a bounded change, hold the right human decision, and connect the result to evidence without implying that inference is execution.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <CTAButton to="/architecture" variant="dark">Explore architecture</CTAButton>
                <CTAButton to="/trust" variant="outline">Visit the Trust Center</CTAButton>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <WorkflowVisual />
            </AnimatedSection>
          </div>

          <div className="mt-14 grid gap-7 border-t border-slate-200 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {operatingPrinciples.map(({ icon: Icon, title, description }, index) => (
              <AnimatedSection key={title} delay={index * 60}>
                <Icon className="h-6 w-6 text-feus-700" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-ink py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <SectionLabel>How it runs</SectionLabel>
          <h2 className="mt-5 text-3xl font-bold text-white">In production, with governance intact</h2>
          <p className="mt-6 text-slate-300 leading-relaxed">
            {POSTURE.validationStatement} {CLOUD_RUNTIME.summary}
          </p>
          <p className="mt-4 text-slate-300 leading-relaxed">
            For database work, the GovernedExecutionGateway runs seven gates in order — readiness, audit, environment and identity, policy, PII inspection, approval, and execution — and FEUS uses it in its own SQL Server provisioning work. {POSTURE.lifecycleStatement}
          </p>
        </div>
      </section>

      <section className="section-mist py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionLabel tone="light">Capability portfolio</SectionLabel>
          <h2 className="text-3xl font-bold text-ink mt-4 mb-4">
            Mature core and controlled expansion
          </h2>
          <p className="text-slate-600 max-w-3xl mb-10">
            Each family has its own published status, so you can see exactly what
            is available today and what is offered in preview through an engagement.
          </p>
          <div className="mb-10">
            <CTAButton to="/agents" variant="outline">Agent and integration portfolio</CTAButton>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {PRODUCT_FAMILIES.map((fam) => (
              <Link
                key={fam.name}
                to={fam.route}
                className="surface-card block p-6 group"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold text-ink">{fam.name}</h3>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-feus-700 flex-shrink-0 mt-1" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs font-bold uppercase text-feus-800">
                  {fam.statusLine}
                </p>
                <p className="mt-3 text-slate-600 text-sm leading-relaxed">{fam.description}</p>
                <p className="mt-3 text-xs text-slate-500">See the capability status and scope.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GlowDivider />

      <section className="section-light py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <SectionLabel tone="light">Adoption</SectionLabel>
          <h2 className="text-3xl font-bold text-ink mt-4">
            Evaluate FEUS.ai for your environment
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Enterprise adoption is scoped by capability, target environment, identity
            model, and governance requirements. Our team will map your estate to the
            capabilities that fit it today and the previews worth exploring together.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CTAButton to="/demo" variant="dark">Request a demonstration</CTAButton>
            <CTAButton to="/get-started" variant="outline">See the adoption path</CTAButton>
            <CTAButton to="/architecture" variant="outline">Architecture</CTAButton>
          </div>
          <p className="mt-8 text-sm text-slate-600">
            How FEUS.ai governs requests, protects data and handles security reports
            is published in the{' '}
            <Link to="/trust" className="font-semibold text-feus-800 underline underline-offset-2">Trust Center</Link>,
            with per-capability detail on the{' '}
            <Link to="/status" className="font-semibold text-feus-800 underline underline-offset-2">status page</Link>{' '}
            and answers in the{' '}
            <Link to="/faq" className="font-semibold text-feus-800 underline underline-offset-2">platform FAQ</Link>.
          </p>
        </div>
      </section>
    </div>
  )
}

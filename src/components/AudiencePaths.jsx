import { Link } from 'react-router-dom'
import { ArrowRight, MessageSquareText, FlaskConical, Building2 } from 'lucide-react'
import { ENTERPRISE_CONTACT_URL, GUEST_PREVIEW_URL, SANDBOX_SIGNUP_URL } from '../data/evaluationOffer'

/**
 * AudiencePaths — the three things a visitor can actually do, kept apart.
 *
 * Before this existed the site put "Launch FEUS" first on almost every page.
 * That is the right call for the small number of people whose organisation has
 * already granted them access, and a dead end for everyone else: the runtime is
 * behind Microsoft Entra sign-in, so a first-time visitor who clicks it lands on
 * a sign-in screen for a tenant they are not in, with nothing explaining why.
 *
 * Seeing the product, adopting the product, and using the product are three
 * different jobs with three different audiences. This component names all three
 * and says out loud what each one requires, so nobody has to discover the
 * access requirement by hitting a wall.
 */
export default function AudiencePaths({ className = '' }) {
  return (
    <div className={className}>
      <div className="grid gap-4 md:grid-cols-3">
        <PathCard
          icon={MessageSquareText}
          eyebrow="No registration"
          title="Guest Preview"
          body="Ask genuine DataOps questions and continue in context using approved public knowledge and sanitized examples. No tools, customer infrastructure or evidence access."
          action={<a href={GUEST_PREVIEW_URL} className="btn-primary inline-flex items-center justify-center gap-2 w-full">Explore as a guest<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>}
          note={<span>Five genuine responses per guest session. <Link className="underline" to="/demo">Prefer a guided demonstration?</Link></span>}
        />
        <PathCard
          icon={FlaskConical}
          eyebrow="Authenticated · 14 days"
          title="Private evaluation"
          body="A private synthetic evaluation workspace with persistent conversations, governed workflows, human approval and execution evidence. The clock starts only when the workspace is usable."
          action={<a href={SANDBOX_SIGNUP_URL} className="btn-secondary inline-flex items-center justify-center gap-2 w-full">Start free 14-day evaluation<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>}
          note={<span>Synthetic data only; no production or customer target. <Link className="underline" to="/get-started">Review the evaluation onboarding path.</Link></span>}
        />
        <PathCard
          icon={Building2}
          eyebrow="Customer-specific"
          title="Enterprise adoption"
          body="Qualify identity, approved targets, policy, connectivity and governance for your organization through the existing readiness and commercial process."
          action={<Link to={ENTERPRISE_CONTACT_URL} className="btn-secondary inline-flex items-center justify-center gap-2 w-full">Evaluate my organization<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
          note={<span>Customer infrastructure is never selected by Guest Preview. Sign-in will not create one. <Link className="underline" to="/get-started">Start the adoption path.</Link></span>}
        />
      </div>
    </div>
  )
}

function PathCard({ icon: Icon, eyebrow, title, body, action, note }) {
  return (
    <div className="glass-card flex flex-col rounded-2xl p-6">
      <Icon className="h-6 w-6 text-accent-300" aria-hidden="true" />
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
        {eyebrow}
      </p>
      <h3 className="mt-2 text-xl font-bold text-white">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{body}</p>
      <div className="mt-6">{action}</div>
      <p className="mt-3 text-xs leading-relaxed text-slate-500">{note}</p>
    </div>
  )
}

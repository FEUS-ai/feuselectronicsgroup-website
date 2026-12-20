import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import CommercialNotice from '../components/CommercialNotice'
import EvaluationChoices from '../components/EvaluationChoices'
import { ENTERPRISE_CONTACT_URL, GUEST_PREVIEW_URL, SANDBOX_SIGNUP_URL } from '../data/evaluationOffer'

export default function TrialPage() {
  return <div className="commercial-page">
    <SEO title="FEUS.ai evaluation routes" description="Explore as a guest, start a free 14-day synthetic evaluation, or begin a guided enterprise evaluation. No automatic billing or conversion." />
    <header><p className="commercial-eyebrow">Evaluate with evidence</p><h1>Three experiences. Clear boundaries at every step.</h1>
      <p>Guest Preview is immediate and infrastructure-free. Start a private synthetic 14-day evaluation when you want governed workflows and evidence. Choose enterprise adoption for customer-specific connectivity, identity and policy integration.</p>
      <EvaluationChoices sandboxPrimary />
    </header>
    <CommercialNotice />
    <section><h2>What starts the clock</h2><ol className="commercial-list">
      <li><strong>Guest Preview:</strong> no account and no trial clock. Five genuine AI responses per session, approved public knowledge and sanitized examples only.</li>
      <li><strong>Free 14-day evaluation:</strong> the backend starts 14 days only after the verified evaluator's private synthetic workspace is usable. Refresh and retries do not reset it.</li>
      <li><strong>Enterprise evaluation:</strong> the customer administrator activates the approved scope after readiness acceptance and onboarding. Start and expiry come from that authorized command, not this website.</li>
      <li><strong>Paid service:</strong> both routes require an explicit package selection, signed proposal and billing authorization. No evaluation path creates an invoice, quote, subscription or charge.</li>
    </ol><p><strong>No hidden start event. No auto-billing.</strong> SQL1-FEG and customer production targets are outside the free sandbox.</p></section>
    <section><h2>During the evaluation</h2><p>Work within the approved scope and effective privileges. Record results, reviewer effort and spend against the agreed baseline. Scope changes are reviewed, and access can be paused or revoked at any time.</p></section>
    <section><h2>Prerequisites and public limits</h2><div className="commercial-grid">
      <article className="commercial-card"><h3>Identity and ownership</h3><p>Use a business identity your organization controls. Name the evaluator, customer administrator and approval owner for any guided customer evaluation.</p></article>
      <article className="commercial-card"><h3>Data boundary</h3><p>Guest Preview uses approved public knowledge and sanitized examples. The private evaluation is synthetic-only. Never submit credentials or customer records through a public form.</p></article>
      <article className="commercial-card"><h3>Usage controls</h3><p>Guest Preview is limited to five genuine responses per session and ten requests per day. The synthetic evaluation is bounded by the configured workspace, token and estimated-cost controls.</p></article>
      <article className="commercial-card"><h3>Support and conversion</h3><p>Follow-up and support hours are proposal-specific. An evaluation expires without creating a paid entitlement; conversion requires explicit package selection and billing consent.</p></article>
    </div></section>
    <section><h2>Day 12–14: decide deliberately</h2><p>Review value and readiness together on Call 4. Convert only after an approved commercial proposal, explicit customer consent and the governed lifecycle decision. Extension requires review and approval; it is not a browser entitlement. If you stop or the trial expires, follow the agreed offboarding and retained-records plan.</p><p>Value is measured against your own baseline; no ROI figure or service level is promised in advance.</p></section>
    <section><h2>Continue on the right route</h2><p>Use Guest Preview to understand FEUS immediately, the private evaluation for a governed synthetic workflow, and the assisted intake for customer targets and controlled activation.</p><div className="commercial-actions"><a href={GUEST_PREVIEW_URL} className="btn-primary">Explore as a guest</a><a href={SANDBOX_SIGNUP_URL} className="btn-secondary">Start my free 14-day evaluation</a><Link to={ENTERPRISE_CONTACT_URL} className="btn-secondary">Evaluate FEUS for my organization</Link><Link to="/pricing">View plans and pricing</Link></div></section>
  </div>
}

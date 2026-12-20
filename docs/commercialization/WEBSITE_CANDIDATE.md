# Commercialization website candidate

Candidate implementation only. No commit, push, deployment, operator enablement, customer approval, billing or live provider test is performed by this website change.

## 2027 commercial launch candidate (2026-12-19)

This branch reconciles the public buyer journey against the 2026-12-19 repository
and public-surface baseline. It does not deploy or grant production authority.

### Checked source and public baseline

| Area | Baseline | Observation / limitation |
|---|---|---|
| Website repository | `1dcc4eda69ac49eaf3b3d96269a862a7b0e524bb` on `main` at branch creation | The exact commit serving Vercel is not exposed by the public page, so the rendered behavior is observed evidence rather than an inferred source-to-production mapping. |
| Distribution repository | `0c0496546f6d9f8d3cc8a29f239c963f5c4838ea` on `main` | Canonical authority for product and capability truth. No database, customer, permission or infrastructure operation was performed. |
| Shared collateral repository | `ca1248aa35e40ab0fc3da63415c6e10f9ce4ed2f` on `main` | Shared pricing documents marked superseded remain historical only. |
| Public website | `https://www.feuselectronicsgroup.com/`, `/pricing`, `/journey`, `/status` | Rendered navigation and CTA destinations were checked on 2026-12-19. The checked production page showed the approved price cards and no response-time or uptime commitment. |
| Public app | `https://app.feuselectronicsgroup.com/` | Guest Preview was opened and a public slow-SQL Server question returned advisory guidance with four session responses and nine daily requests remaining. This proves public inference only, not a database connection, tool call, customer access, approval or governed executor. |
| Dated product projection | `src/data/product-status.public.json` | Remains a pinned canonical observation, not a live monitor or authority for a new release. Customer browser acceptance, customer SQL and authenticated preview behavior remain separate checks. |

The requested **FEUS.ai Business Model and Revenue Strategy 2027** document was
not present in the inspected distribution, shared-collateral or website
repositories. Internal financial forecasts and any unapproved 2027 prices are
therefore not published. The canonical commercial source is distribution
`docs/commercialization/PACKAGES_AND_ECONOMICS.md`, effective 2026-10-08:
Starter $2,500/month, Professional $7,500/month, Enterprise custom, from
$15,000 implementation, included model usage and list-price-plus-20% overage
terms. The earlier shared pricing files are explicitly superseded and may not
override that source. Support hours, report cadence, final taxes, currency
terms, model-rate verification and metering evidence remain proposal-specific.

### Buyer and evidence changes in this branch

- The homepage and FEUS.ai page lead with SQL Server operations and clearly
  separate read-only OracleOps preview and RequestOps/ITSM preview from the
  governed SQL path.
- The journey includes one labelled synthetic walkthrough: health assessment,
  proposed change, denied approval branch and correlated sample reference. No
  database or provider call is made by the walkthrough.
- A labelled synthetic value report shows the agreed-input formula using
  baseline minutes, assisted minutes, loaded rate and incremental fees. It is
  not a customer result, forecast or guarantee.
- Enterprise evaluation and package CTAs enter the guarded contact route.
  Guest Preview and the synthetic sandbox retain their existing external
  destinations, and direct email remains available.
- The FEUS-specific contact form captures only business contact details,
  intended workflow, environment type and consent. It rejects credentials and
  customer records by policy, retains the honeypot and shared rate protection,
  sends no inquiry content to rate control, and carries fixed non-sensitive
  `website` / `2027-commercial-launch` attribution.
- Provider submission and acknowledgement use stable idempotency keys so a
  browser retry for the same submission does not intentionally send a duplicate.
  Existing opaque workflow-handoff replay behavior remains in place.
- Pricing cards no longer promise support or report terms that were not in the
  approved public price book. Support, retention, report inputs, response
  expectations and exclusions are signed-proposal terms. No automatic billing,
  account creation, paid activation or runtime entitlement follows a form.
- `/status` includes a dated public-observation card and explicitly says that
  the observation confirms inference only. `/readiness` and `/trial` link
  prerequisites, identity, data-handling and package limits to the trust and
  status surfaces.

### Acceptance and remaining decisions

Local acceptance covers public rendering, pricing and CTA consistency, contract
checks, contact validation and safe provider/rate fixtures, 390px layout, keyboard
operation and the production build. The authenticated private evaluation,
authenticated organization workflow, live Resend inbox and acknowledgement,
live Redis rate service, actual provider pricing/meter records, legal approval of
the privacy draft, and exact currently deployed revision still require the
operator's action-specific acceptance.

There is no release authorization in this work. Deployment must follow the
existing reviewed-PR process. Before merge, the owner must confirm the 2027
support/report commitments, verify the current provider price and usage meter,
and complete live contact and authenticated evaluation checks. Private audit
records, raw prompts, customer data and internal release identifiers must not
be copied into the site.

Validation recorded for this candidate: `npm test` passed 42 tests, including the
production-truth pin, public-claims gate, contact fixtures and five new 2027
commercial checks. `npm run build` passed with Vite. The documentation-impact
check passed for `public_experience`, and the remote canonical product-truth hash
comparison passed. Local Playwright checks covered `/`, `/packages`, `/journey`,
`/contact?type=adoption#contact-form` and `/status` at 390×844 with no horizontal
overflow; keyboard activation selected the Govern stage and the contact form
rendered required workflow and environment selects.

Rollback is website-only: if a preview is rejected, close the feature branch
without merge. If the reviewed PR is merged and Vercel serves it, revert the
website PR and redeploy the previously serving `main`; do not alter runtime,
customer targets, billing, permissions or infrastructure to roll back website
copy.

## Unified experience and evaluation routes (2026-12-10 candidate)

The public product and campaign surfaces now distinguish:

- **Explore as a guest** — no registration and genuine, limited AI
  conversations using approved public FEUS knowledge and sanitized examples.
  Guest Preview has no customer connection, tools, approval cards, audit
  records or execution authority. It uses an opaque short-lived session,
  a separate bounded visitor-abuse identifier, server-side response and cost
  limits, and no prompt text in conversion analytics.
- **Start my free 14-day evaluation** — verified external Microsoft sign-in, one private
  synthetic-only UUID workspace, 14 days from backend-confirmed workspace
  readiness, and one reviewable reversible workflow. It does not target SQL1-FEG
  or customer production systems. A guest may carry public context into this
  route only through explicit consent and a short-lived, one-time cookie-bound
  handoff.
- **Evaluate FEUS for my organization** — the existing assisted readiness and onboarding
  route; the CTA opens a prefilled email draft to
  `info@feuselectronicsgroup.com`. Its 14-day controlled evaluation starts only
  after readiness acceptance, onboarding and administrator activation. The
  mail draft itself is not approval, a delivery receipt, or a billing action.

The existing customer **Sign in** route remains available. External sandbox
enrollment does not inherit the FEUS `default` tenant or assigned customer
membership. The earlier single-tenant statement below is historical evidence
for the guided-customer rollout and is superseded for this separate sandbox
identity path; customer tenant assignment controls remain unchanged.

`/get-started` is the public step-by-step guide. It now starts with Guest
Preview, then the private evaluation, hosted-versus-Expert boundary, repeatable
evidence checks and commercial sequence without exposing target internals.

The draft privacy and trust pages explicitly disclose the guest cookies,
60-minute guest-state retention, five-response and daily request limits,
privacy-safe aggregate telemetry, and the separate inference-only boundary.

`feus-platform/commercial-offers.yaml` in the distribution repository is the
commercial source. The website vendors its public JSON, pins the normalized
contract digest, and checks route labels, start events, duration, paid-conversion
boundary and canonical destinations in CI. The consented post-workflow handoff
uses an opaque expiring token; the URL carries no personal data, prompt, SQL or
customer configuration. A completed provider receipt is replayed instead of
sending the inquiry twice.

## Journey and scope

`/journey` leads with an intro and four approximate conversations: 20–30 minute intro, 30–60 minute fit/discovery, 60–90 minute readiness/onboarding, and value review around trial day 12–14. `/trial`, `/readiness` and `/packages` explain the customer-specific pack, negotiated entitlements, activation approvals, execution-anchored 14-day evaluation, explicit conversion consent, extension review and offboarding. No clock before onboarding or automatic billing. Hosted and Expert readiness are separate; ordinary users do not need Git. The website does not create or approve runtime packs.

The existing owner-promoted hosted runtime is now separately reconciled from the
new commercialization candidate. `product-status.public.json` is copied from the
distribution's existing generated projection and pinned to candidate source in CI.
Current runtime revision/digest/date and eleven-deployment catalog derive from it.
Historical release evidence remains unchanged except explicit supersession labels.
Catalog eligibility remains tenant/environment/privacy/capability/budget-specific;
existing live hosting does not approve the new journey or qualify a customer.

The distribution repository is private and this website repository is public.
The pinned-source comparison therefore runs in distribution CI
(`website-truth.yml`), which reads this repository's pin and copy anonymously and
compares them with its own Git objects; no cross-repository credential exists.
Website CI keeps the local pin/hash integrity check. Operators can still run
`node scripts/check-production-truth.mjs --remote` with an authenticated `gh`
session; tokens are never read or printed. Neither check is a production release.

Main's earlier artwork/release-history integration has now been merged into
this feature branch without rewriting either accepted candidate history or
main. The real conflict was September checkpoint/EmailJS wording versus the
new canonical observation and guarded server transport; corrected semantics,
historic evidence, shared artwork and crawler previews are all retained.
Cloud inference validation is surface-scoped and never enables an unbound
Hello FEUS executor. The pinned observation remains dated evidence, not an
authorization, live monitoring feed or fresh model invocation result.

The authenticated backend interface is `GET /api/v1/customer/journey` and `POST /api/v1/customer/journey/commands` with `{action,payload,expected_revision,idempotency_key}`. A configured human owner uses separate `/api/v1/customer/owner/journey` and `/api/v1/customer/owner/journey/commands` for readiness review and notification delivery. All require bearer identity, stable `X-Session-ID` and explicit `X-FEUS-Organization`; there is no anonymous activation path. `/readiness` links only to the existing workbench root (`LAUNCH_URL`) and names **Workspace & account**, not an invented deep-link route. The public website sends no lifecycle commands. Payload/decision contracts are owned by distribution `docs/commercialization/TRIAL_WORKFLOW.md`.

Interactive stories are original user-controlled walkthroughs/simulations. No database or model calls, auto-play, production outcomes, invented ROI, customer references, certifications or prices. Native keyboard buttons, live-region stage updates, touch-sized controls and reduced-motion styling are included.

## Official architecture asset

Only the approved user-supplied `FEUS.ai architecture diagram.jpg` was copied from shared branding to `public/brand/feus-ai-architecture-reference.jpg`; the source remains unchanged. `/architecture` retains historical diagrams and adds executive, technical and security context, accessible text and a component-by-component available/limited/roadmap table. The graphic does not attest every depicted component or execution arrow.

## Lead delivery operational gate

FEUS/contact leads no longer use EmailJS. The browser reads `GET /api/contact` and posts to the existing server-side Resend endpoint only when available. Default state is unavailable. Separate legacy property inquiries retain their existing provider; no durable CRM is claimed.

Required operator attestations: `CONTACT_DELIVERY_ENABLED=true`, `CONTACT_PRIVACY_ENABLED=true`, `CONTACT_ABUSE_CONTROLS_ENABLED=true`. Required server-only configuration: `RESEND_API_KEY`, `CONTACT_EMAIL_TO`, `CONTACT_EMAIL_FROM`, `CONTACT_SITE_ORIGIN`, `CONTACT_RATE_LIMIT_URL`, `CONTACT_RATE_LIMIT_TOKEN`, `CONTACT_RATE_LIMIT_SALT`. Never put secrets in `VITE_*`. The rate endpoint must implement authenticated Redis REST atomic EVAL; process-local counters are deliberately not used.

The operator must verify sender/domain authorization, notification and acknowledgement acceptance/inbox results, bounce/error handling, provider/DPA/privacy notice and retention/deletion/access practices, trusted client-address routing and shared rate-counter behavior before enabling. Privacy approval is an operator decision, not inferred by this draft or automated tests. Counters contain salted IP hashes and expire after 600 seconds; inquiry content is not sent to the rate service. Limits are five inquiries per client and 100 globally per 600-second window. Missing client identity, counter failure, invalid input, honeypot or consent failure refuses delivery. Vercel uses its platform-provided `x-vercel-forwarded-for` only when `VERCEL=1`; another deployment must supply a trusted socket address or an explicitly reviewed adapter. Untrusted `x-forwarded-for` is not used.

Client timeouts/malformed responses remain visible with delivery-unknown warnings. Provider rejection is an error, never a success; acknowledgement failure does not erase accepted notification. Acceptance is not proof of inbox delivery, booking, account creation or trial activation. Input remains available for retry; direct `mailto:info@feuselectronicsgroup.com` fallback is retained. Static hosting without `/api/contact` cannot deliver and defaults unavailable.

## Scheduling and privacy

Only existing `VITE_CALENDLY_URL`/`BOOKING_URL` configuration is used, HTTPS and Calendly event-path validated. No invented URL. Unconfigured scheduling requests an intro through contact and explicitly says an appointment is not yet booked. Failed/loading widgets retain a native event link; no guaranteed response deadline. The Calendly privacy banner is not suppressed. Candidate privacy copy describes server provider, shared abuse service, legacy property inquiries and scheduling; live deployment and legal approval are not asserted.

## Documentation/release gate hook

Before release, the parent gate should require this document and link its reviewed website source revision to:

1. Current candidate capability reconciliation, model ratification and dated existing-runtime evidence, with new-candidate acceptance separate.
2. Backend lifecycle contract and customer-pack/activation/conversion acceptance evidence for the actual revision.
3. Website `npm test` and `npm run build` outputs, plus mobile/browser and reduced-motion acceptance.
4. Delivery/privacy/abuse-control operator acceptance and scheduler verification, or explicit unavailable-mode acceptance.
5. Published price book (owner directed 2026-10-08): `/packages` and `/pricing` render `src/data/platformPricing.js` through `src/components/PriceBook.jsx` — Starter $2,500/month, Professional $7,500/month, Enterprise custom; Economy/Balanced/Premium/Frontier model usage classes with included allowances and metered overage (Microsoft Foundry list price + 20%); add-ons and service packages. It mirrors the distribution price book in `docs/commercialization/PACKAGES_AND_ECONOMICS.md`. No SLA, uptime, unlimited or self-service purchase claims; invoiced, no automatic billing.

Website tests use local provider/rate stubs; they prove behavior, not operational configuration, inbox receipt, privacy approval or live deployment. Historical assertions are retained; directly coupled EmailJS/no-endpoint expectations were replaced by stronger server transport/guard assertions.

Local browser fallback verification used installed Edge with a fresh private profile and loopback CDP, not an existing user browser or any newly installed tool. Against the built preview at `127.0.0.1:5188`, `/journey`, `/trial`, `/readiness`, `/packages`, `/contact?type=intro` and `/architecture` had no document overflow at 1440px or 390px. Native Tab/Enter selected walkthrough stages, advanced execution and reset to the hosted story; native intro activation selected the correct inquiry. Unconfigured delivery stayed visibly unavailable with a disabled send and email fallback, and scheduling explicitly remained not booked. Reduced-motion emulation produced no animation and zero transition duration. Eighteen checks passed with no runtime exceptions or non-GET requests. External network requests were blocked; live Calendly, email, authentication and backend lifecycle behavior remain unverified. The launched browser was closed and its profile removed; screenshots/report remain private under `.git`, not tracked public assets.

The parent-added `.github/documentation-policy.json` defines `public_experience` changes and requires this document; `.github/documentation-impact.json` declares its update. `.github/workflows/documentation-impact.yml` executes vendored `scripts/check_documentation_impact.py` against the actual diff and review evidence on PRs, and the diff on branch pushes. Its canonical source is `senatorAde/FEUS-Enterprise-Distribution:scripts/check_documentation_impact.py`; the parent-supplied current source/vendor SHA-256 is `e0f2d9a80a03500a6268c4473bacee54d5594955c28c9961eb93aa564eca01c2`, computed over committed UTF-8 LF content (the earlier `748818a9…` value hashed Windows CRLF working-tree bytes and was not reproducible on Linux CI). This gate version also reports both sides of renames, so moving a scoped file out of scope still requires review. Human review for a no-impact declaration requires GitHub author association OWNER, MEMBER or COLLABORATOR; outsider approvals are not accepted. Re-verify equality after any gate edit; this declaration is not approval or a bypass of change-specific evidence.

## Post-release re-pin (2026-10-08)

The projection is re-pinned to distribution main `b24684119934329ec90984f1349ad3145bf8f379`, which records the owner-approved release `ca-feus-runtime--rc-0877cd5-chp` (digest `sha256:3397d06c2663ddf2b0bee855c895081017ae1f1bd5619cc30fb3d7ee5c8f0e14`) serving 100% with single rollback `rc-d057b81-chn`. Current revision, digest and date on public pages derive from that projection.

## Customer-facing copy standard (2026-10-08)

Public pages present the current product scope confidently and concisely. FEUS.ai is described as a governed cloud service running in production on Microsoft Azure (Container Apps, East US 2) with Microsoft Entra ID sign-in, a Microsoft Foundry model catalog, policy-aware routing, human-in-the-loop approvals, budgets and audit evidence, plus the guided journey from intro call to paid package.

- Internal release evidence (revisions, image digests, signing runs, acceptance counts, environment profiles, assessment history and release decisions) lives in the distribution repository's production-truth record, not on public pages. The website still binds to the pinned canonical projection: `scripts/validate-public-claims.mjs` proves that version, catalog size and runtime facts derive from `product-status.public.json`, but revision and digest values are no longer rendered. This supersedes the "derive on public pages" wording in the re-pin section above.
- Real limitations that matter to a buyer are stated briefly as product scope, never as audit doubt: Oracle and ITSM connectors are in preview through scoped engagements; the hosted runtime does not execute customer SQL (governed SQL Server operations run through the Expert / VS Code path); automatic billing and additional data engines are roadmap; model access is approved per tenant and per environment; costs are estimates; no availability or response-time service level is published.
- Overclaim prohibitions are retained and extended in the claims gate: no certification or compliance claims, testimonials, case studies, customer counts, unlimited, SLA/uptime or response-time guarantees, invented savings or ROI metrics, self-service purchase or automatic billing, and preview items never presented as generally available. The gate also rejects internal audit vocabulary (for example NO-GO, TST, candidate, unverified, historical checkpoint, synthetic acceptance counts, owner-ratified, digests and commit SHAs) on public source, and a rendered-page regression test enforces the same list.
- Legal-status statements on the privacy notice and terms of use are owner/legal decisions and are unchanged.

## Production re-pin (2026-10-08)

The projection is re-pinned to distribution main `3dcd0fba9a9b041374fb13b1c4a560787a821188`, recording the production service `rc-f3dc0b7-chq` with `FEUS_ENVIRONMENT=PROD` as the service default and a single rollback revision. Public copy describes the hosted runtime as the production service.

The projection is re-pinned to distribution main `3f27eb2fc0e03ad7af67c037c095e106df1d9e11`, recording the production service `rc-802c35c-chr` (runtime access release: requests processed rather than refused, all agents and tools available in every environment, eleven models for the internal tenant) with a single rollback revision.

## Layout fixes (2026-10-08)

The desktop header groups the adoption path and evaluation journey under a **Get started** menu and shows the full bar from 1440 px, so no label wraps and the wordmark keeps a 32 px gap; narrower screens use the menu button with every destination listed. Single-column page grids use `grid-cols-1` so long content wraps instead of overflowing on phones (previously `/sqlops`, `/requestops` and `/integrations`). A rendered sweep of all public routes at 1440 px and 390 px shows no overflow, off-screen elements, broken images or page errors.

The projection is re-pinned to distribution main `61c76b9a5c5d64f68f75c80654b1f8a15a6908d3`, recording the production service `rc-b7d3c7c-cht` (conversation archive and delete, Last month grouping and reliable info tips) with a single rollback revision.

## Onboarding copy aligned with verified identity model (2026-10-09)

An independent onboarding audit (distribution `docs/FEUS_DOCUMENTATION_AUDIT.md`, conflicts C1, C5, C6) compared the adoption path with the deployed service. The hosted runtime's Microsoft Entra app registration is single-tenant and accepts tokens only from the FEUS directory, so `/get-started` step 02 now states that customer users are invited as Entra B2B guest users and sign in with their own organisation account (it previously said the client consents to the application in its own directory). Step 04 now states that customer systems are registered by reference and qualified separately, and that the hosted workbench does not connect to them. `/readiness` and `/journey` describe the Expert route as running from a FEUS-provided distribution checkout instead of a Git-free installed product. README product-truth authority and deploy steps now match the pinned projection and the pull-request flow. No claim status, pricing or projection pin changed.

The projection is re-pinned to distribution main `c4cd38d7492ca573f85dc303a4bcf76dff8fa8b0`, recording the production service `rc-76122da-chu` (tenant-isolation fix for deterministic runtime facts, verified-subject profile matching and the hosted Hello FEUS readiness report) with rollback `rc-b7d3c7c-cht`.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PLATFORM_PLANS, PRICING_NOTES, USAGE_TERMS } from '../src/data/platformPricing.js'
import { CAPABILITY_LIFECYCLE } from '../src/data/publicStatus.js'
import { USE_CASE_STORIES } from '../src/data/commercialJourney.js'
import { PUBLIC_OBSERVATION, SYNTHETIC_VALUE_REPORT } from '../src/data/launchEvidence.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = path => readFileSync(join(root, path), 'utf8')
const EVALUATION_OFFER = JSON.parse(read('src/data/evaluationOffer.json'))

test('2027 public pricing stays bound to the approved commercial terms', () => {
  const [starter, professional, enterprise] = PLATFORM_PLANS
  assert.deepEqual([starter.price, starter.includedUsage], ['$2,500', '$150 of model usage / month'])
  assert.deepEqual([professional.price, professional.includedUsage], ['$7,500', '$750 of model usage / month'])
  assert.match(starter.features.join(' '), /Up to 3 users/)
  assert.match(starter.features.join(' '), /1 database environment/)
  assert.match(professional.features.join(' '), /Up to 15 users/)
  assert.match(professional.features.join(' '), /Up to 5 database environments/)
  assert.equal(enterprise.price, 'Custom')
  assert.match(USAGE_TERMS.join(' '), /Microsoft Foundry list price.*20% governance and routing fee/)
  assert.match(PRICING_NOTES.join(' '), /Prices are in USD, exclusive of taxes/)
  assert.match(PRICING_NOTES.join(' '), /No automatic billing/)
  assert.doesNotMatch(PLATFORM_PLANS.flatMap(plan => plan.features).join(' '), /Email support|Priority support|Quarterly business review|Annual security review/)
})

test('evaluation CTAs preserve external preview routes and use the qualified contact flow', () => {
  assert.equal(EVALUATION_OFFER.offers.guest_preview.infrastructure_access, false)
  assert.equal(EVALUATION_OFFER.offers.free_sandbox.duration_days, 14)
  assert.equal(EVALUATION_OFFER.offers.free_sandbox.automatic_billing, false)
  assert.equal(EVALUATION_OFFER.offers.enterprise_evaluation.automatic_billing, false)
  assert.match(read('src/data/evaluationOffer.js'), /ENTERPRISE_CONTACT_URL = '\/contact\?type=adoption#contact-form'/)
  for (const path of [
    'src/pages/HomePage.jsx',
    'src/pages/FeusAiPage.jsx',
    'src/pages/GetStartedPage.jsx',
    'src/pages/TrialPage.jsx',
    'src/pages/ReadinessPage.jsx',
    'src/components/EvaluationChoices.jsx',
    'src/components/Navbar.jsx',
  ]) {
    const source = read(path)
    assert.doesNotMatch(source, /ENTERPRISE_INTAKE_URL/)
    assert.match(source, /ENTERPRISE_CONTACT_URL/)
  }
  assert.match(read('src/components/EvaluationChoices.jsx'), /GUEST_PREVIEW_URL/)
  assert.match(read('src/components/EvaluationChoices.jsx'), /SANDBOX_SIGNUP_URL/)
})

test('capability copy remains scoped by verified maturity', () => {
  const sql = CAPABILITY_LIFECYCLE.find(row => /SQL Server governed operational workflows/.test(row.capability))
  const oracle = CAPABILITY_LIFECYCLE.find(row => /Oracle Operations Agent/.test(row.capability))
  const requestOps = CAPABILITY_LIFECYCLE.find(row => /Service Request Agent/.test(row.capability))
  assert.equal(sql.publicStatus, 'CONTROLLED_ENTERPRISE_ADOPTION')
  assert.match(sql.restrictions, /Expert \/ VS Code/)
  assert.equal(oracle.publicStatus, 'CONTROLLED_PREVIEW')
  assert.match(oracle.restrictions, /read-only observation only/)
  assert.equal(requestOps.publicStatus, 'CONTROLLED_PREVIEW')
  assert.match(requestOps.restrictions, /rather than touching a database directly/)
})

test('the synthetic walkthrough and value report are explicit examples', () => {
  const sqlStory = USE_CASE_STORIES.find(story => story.id === 'sql')
  assert.match(sqlStory.steps.join(' '), /approval is denied/i)
  assert.match(sqlStory.steps.join(' '), /EXAMPLE-SQL-HEALTH-001/)
  assert.match(sqlStory.steps.join(' '), /no database operation runs/i)
  assert.match(sqlStory.output.flat().join(' '), /illustrative only/)
  assert.equal(SYNTHETIC_VALUE_REPORT.estimateUsd, 160)
  assert.match(SYNTHETIC_VALUE_REPORT.method, /\$160 estimated opportunity/)
})

test('the public observation distinguishes inference from connected operation', () => {
  assert.equal(PUBLIC_OBSERVATION.observedAt, '19 December 2026')
  assert.match(PUBLIC_OBSERVATION.result, /advisory guidance/)
  assert.match(PUBLIC_OBSERVATION.boundary, /public inference path only/)
  assert.match(PUBLIC_OBSERVATION.boundary, /not demonstrate.*governed executor/i)
  assert.ok(PUBLIC_OBSERVATION.limitations.length >= 3)
})

import { SYNTHETIC_VALUE_REPORT } from '../data/launchEvidence'

export default function SyntheticValueReport() {
  return (
    <section className="commercial-value-report" aria-labelledby="synthetic-value-title">
      <div>
        <p className="commercial-eyebrow">Synthetic value report</p>
        <h2 id="synthetic-value-title">Measured inputs, labelled result</h2>
        <p>
          This is an illustrative calculation, not a customer result, forecast or guarantee.
          A real report uses customer-agreed baselines, observed task time, a dated loaded rate
          and incremental FEUS fees.
        </p>
      </div>
      <dl className="commercial-value-grid">
        <div><dt>Scope</dt><dd>{SYNTHETIC_VALUE_REPORT.scope}</dd></div>
        <div><dt>Baseline</dt><dd>{SYNTHETIC_VALUE_REPORT.baselineMinutes} minutes per task</dd></div>
        <div><dt>Assisted time</dt><dd>{SYNTHETIC_VALUE_REPORT.assistedMinutes} minutes per task</dd></div>
        <div><dt>Tasks measured</dt><dd>{SYNTHETIC_VALUE_REPORT.taskCount}</dd></div>
        <div><dt>Loaded rate</dt><dd>${SYNTHETIC_VALUE_REPORT.loadedRateUsd} USD/hour</dd></div>
        <div><dt>Incremental fees</dt><dd>${SYNTHETIC_VALUE_REPORT.incrementalFeesUsd} USD</dd></div>
      </dl>
      <div className="commercial-value-result" role="note">
        <span>Estimate</span>
        <strong>${SYNTHETIC_VALUE_REPORT.estimateUsd} USD</strong>
        <code>{SYNTHETIC_VALUE_REPORT.method}</code>
      </div>
      <p className="commercial-small">
        Assumptions: the inputs are customer-provided in a real engagement, the observed
        duration is repeatable, and the incremental fees are complete. Missing or negative
        inputs remain unknown or negative rather than becoming an invented benefit.
      </p>
    </section>
  )
}

import "./Difficulties.css";

function Difficulties() {
  return (
    <section className="section" id="difficulties">
      <div className="section__inner">
        <hr
          className="divider"
          style={{ margin: "0 0 var(--sp-16) 0", maxWidth: "100%" }}
        />
        <div className="section__number">07</div>
        <h2 className="section__heading">Difficulties & Learnings</h2>

        <p className="prose">
          Building this wasn't straightforward. Every stage of the pipeline came
          with its own set of surprises. Here's what I've gathered after months
          of iteration:
        </p>

        <ol className="num-list">
          <li>
            <strong>Context windows are finite.</strong> You can't shove an
            entire compliance document into an LLM context window — even large
            models choke on 200-page PDF structures. Pre-processing and chunking
            remain essential, but the <em>how</em> matters enormously.
          </li>
          <li>
            <strong>Schema enforcement is safety.</strong> Without strict JSON
            output parsing, the LLM would return markdown, free-text reasoning,
            or hallucinated field names. LangChain's{" "}
            <code>JsonOutputParser</code> is the only way to prevent
            "hallucinated keys" from breaking the downstream pipeline.
          </li>
          <li>
            <strong>Quality control must be automated.</strong> A single LLM
            pass produces unreliable results. The Judge LLM (a second evaluation
            loop) dramatically improves confidence scoring and flags edge cases.
            Without it, low-quality mappings look identical to high-quality
            ones.
          </li>
          <li>
            <strong>The human loop is vital.</strong> No matter how good the LLM
            reasoning gets, that final 10–15% requires a domain expert. The tool
            is a multiplier, not a replacement. Human review of flagged items
            builds trust and catches edge cases the judge might miss.
          </li>
          <li>
            <strong>API rate limits are real constraints.</strong> PageIndex API
            rate limits mean I can only extract one framework at a time. CIS v8
            took priority because it had the cleanest structure. NIST and ISO
            extractions are queued but limited by API throughput.
          </li>
          <li>
            <strong>Prompt engineering is iterative.</strong> The 16-rule system
            prompt went through dozens of revisions. Early versions either
            over-matched (everything was FULL) or under-matched (everything was
            NONE). Finding the right balance required studying real compliance
            analyst decisions. The Judge LLM required its own round of tuning to
            calibrate confidence thresholds.
          </li>
          <li>
            <strong>Auditability is a feature, not an afterthought.</strong>{" "}
            Once you add human review, you must track every decision, who made
            it, when, and why. This audit trail is essential for compliance
            frameworks and builds stakeholder confidence.
          </li>
        </ol>

        <div className="callout">
          "The biggest lessons: separate concerns ruthlessly, automate quality
          control with a second LLM pass, trust the human to validate edge
          cases, and make everything auditable."
        </div>
      </div>
    </section>
  );
}

export default Difficulties;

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
            <strong>Context management matters: </strong>Large compliance
            documents must be structured and chunked effectively; model context
            limits make naive ingestion impractical.
          </li>
          <li>
            <strong>Strict schema enforcement is critical: </strong>
            Constraining outputs to validated JSON prevents inconsistent
            structures and ensures pipeline reliability. Without strict JSON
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
        </ol>

        <div className="callout">
          "strong separation of concerns, structured outputs, layered
          evaluation, and human oversight are essential — but ultimately, it all
          comes down to <strong>GIGO (Garbage In, Garbage Out).</strong>"
        </div>
      </div>
    </section>
  );
}

export default Difficulties;

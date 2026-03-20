import "./TheRedesign.css";

const comparison = [
  {
    metric: "Control structure preservation",
    traditional: "❌ Often broken",
    vectorless: "✅ Fully preserved",
  },
  {
    metric: "Parent-child relationships",
    traditional: "❌ Lost across chunks",
    vectorless: "✅ Maintained",
  },
  {
    metric: "Tabular data accuracy",
    traditional: "❌ Fragmented",
    vectorless: "✅ Intact",
  },
  {
    metric: "Setup complexity",
    traditional: "High (vector DB + embeddings)",
    vectorless: "Low (API key only)",
  },
  {
    metric: "Quality Control / Confidence Scoring",
    traditional: "❌ None",
    vectorless: "✅ Judge LLM + Human Review",
  },
];

function TheRedesign() {
  return (
    <section className="section" id="approach">
      <div className="section__inner">
        <hr
          className="divider"
          style={{ margin: "0 0 var(--sp-16) 0", maxWidth: "100%" }}
        />
        <div className="section__number">04</div>
        <h2 className="section__heading">The Redesign</h2>

        <p className="prose">
          The new approach uses <strong>Vectorless RAG</strong> for extraction,
          <strong> LLM reasoning</strong> for mapping, and a{" "}
          <strong>multi-stage quality control pipeline</strong> with automatic
          confidence scoring and human oversight. Instead of chunking documents
          and embedding them, I use{" "}
          <a
            href="https://pageindex.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            PageIndex
          </a>{" "}
          to index PDFs page-by-page, preserving every table, hierarchy, and
          structural relationship.
        </p>

        <ul className="the-redesign__improvements">
          <li>
            <strong>Vectorless RAG</strong> pulls relevant context per control
            using page-aware retrieval — no vector database needed.
          </li>
          <li>
            <strong>One-by-one mapping</strong> so the LLM has focused context
            and can reason about each control pair individually.
          </li>
          <li>
            <strong>Intent-based classification</strong> using LLM reasoning to
            evaluate true security coverage, not keyword similarity.
          </li>
          <li>
            <strong>Judge LLM</strong> automatically scores each mapping for
            confidence and semantic correctness, flagging uncertain results for
            review.
          </li>
          <li>
            <strong>Human-in-the-Loop Review</strong> allows domain experts to
            validate and approve flagged mappings before final output, creating
            an audit trail.
          </li>
        </ul>

        <table className="clean-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Traditional RAG</th>
              <th>Vectorless RAG + Judge</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr key={row.metric}>
                <td>{row.metric}</td>
                <td>{row.traditional}</td>
                <td>{row.vectorless}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="prose">
          The pipeline is now a clean <strong>six-stage process</strong>:{" "}
          <strong>Extract</strong> (Vectorless RAG from PDFs),{" "}
          <strong>Map</strong> (LLM evaluates each control pair),{" "}
          <strong>Judge</strong> (automatic confidence scoring),{" "}
          <strong>Review</strong> (human validation of flagged items),{" "}
          <strong>Finalize</strong> (build approved results), and{" "}
          <strong>Audit</strong> (track all decisions). Each stage is
          independent, resumable, and fully auditable.
        </p>
      </div>
    </section>
  );
}

export default TheRedesign;

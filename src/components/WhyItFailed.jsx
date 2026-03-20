import "./WhyItFailed.css";

function WhyItFailed() {
  return (
    <section className="section" id="why-it-failed">
      <div className="section__inner">
        <hr
          className="divider"
          style={{ margin: "0 0 var(--sp-16) 0", maxWidth: "100%" }}
        />
        <div className="section__number">03</div>
        <h2 className="section__heading">Why It Failed</h2>

        <p className="prose">
          The v1.0 pipeline looked reasonable on paper. In practice, it had
          fundamental problems that no amount of prompt tuning would fix.
        </p>

        <div className="callout">
          "The simpler pipeline matched controls based on wording similarity
          instead of actual security relevance. Two controls could share 80% of
          the same keywords and mean completely different things. And with no
          quality scoring, there was no way to distinguish high-confidence
          mappings from questionable ones."
        </div>

        <p className="prose">
          Traditional RAG pipelines <strong>destroy document structure</strong>{" "}
          during chunking. Compliance PDFs are highly structured — tables,
          hierarchical control IDs, parent-child relationships between controls
          and safeguards. When you chunk a PDF into 512-token fragments, all of
          that structure is lost.
        </p>

        <ul className="why-it-failed__modes">
          <li>
            <strong>Tabular data fragmented</strong> — control IDs, safeguard
            descriptions, and hierarchical structures got split across chunks.
          </li>
          <li>
            <strong>Context loss</strong> — a safeguard description separated
            from its parent control loses critical meaning.
          </li>
          <li>
            <strong>Embedding drift</strong> — security terminology is dense and
            nuanced; generic embeddings failed to distinguish semantically
            different controls.
          </li>
          <li>
            <strong>End-to-end LLM mistake</strong> — asking the LLM to handle
            extraction, classification, and mapping in one pass produced
            unreliable, non-reproducible results.
          </li>
          <li>
            <strong>No quality control</strong> — there was no way to flag
            low-confidence mappings or distinguish certain mappings from
            questionable ones. Every result was treated equally.
          </li>
        </ul>

        <p className="prose">
          The core insights were clear: I needed to{" "}
          <strong>separate extraction from mapping</strong>, use a fundamentally
          different approach to retrieving document context, and most
          importantly,
          <strong> add a quality control mechanism</strong> to score confidence
          and flag uncertain mappings for human review.
        </p>
      </div>
    </section>
  );
}

export default WhyItFailed;

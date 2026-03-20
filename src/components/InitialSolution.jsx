import "./InitialSolution.css";

const steps = [
  "Data Ingestion",
  "OCR & Parsing",
  "Control Extraction",
  "LLM Reasoning",
  "Output",
];

function InitialSolution() {
  return (
    <section className="section" id="initial-solution">
      <div className="section__inner">
        <hr
          className="divider"
          style={{ margin: "0 0 var(--sp-16) 0", maxWidth: "100%" }}
        />
        <div className="section__number">02</div>
        <h2 className="section__heading">Initial Solution (v1.0)</h2>

        <p className="prose">
          My first attempt used a simpler RAG pipeline. The idea was
          straightforward: ingest compliance PDFs, extract text via OCR, chunk
          the content, generate vector embeddings, store them in a vector
          database, and use similarity search to find matching controls.
        </p>

        <div className="initial-solution__pipeline">
          {steps.map((step, i) => (
            <span key={step} style={{ display: "contents" }}>
              <div className="initial-solution__step">{step}</div>
              {i < steps.length - 1 && (
                <span className="initial-solution__arrow">→</span>
              )}
            </span>
          ))}
        </div>

        <p className="prose">
          The pipeline would parse PDFs, extract controls using OCR, pre-process
          the text, then ask an LLM to map internal controls against external
          requirements. In theory, it should work. Vector embeddings capture
          semantic meaning, and similarity search finds the closest matches.
        </p>

        <p className="prose">
          I also made two critical architectural mistakes: First, I tried to get
          the LLM to handle extraction, classification, and mapping all in one
          shot — that didn't work out. Second, and more importantly, I had
          <strong> no quality control</strong> mechanism. Every mapping was
          treated equally, with no confidence scoring or validation. A
          low-quality mapping looked identical to a high-confidence one.
        </p>
      </div>
    </section>
  );
}

export default InitialSolution;

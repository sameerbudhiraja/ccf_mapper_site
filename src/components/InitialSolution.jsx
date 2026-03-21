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
          I used a simpler RAG pipeline for my first try. The plan was simple: take compliance PDFs, use OCR to get the text, break it up into chunks, make vector embeddings, put them in a vector database, and use similarity search to find controls that match.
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
          The pipeline would read PDFs, use OCR to find controls, clean up the text, and then use an LLM to match internal controls to external requirements. It should work in theory. Vector embeddings hold semantic meaning, and similarity search finds the best matches.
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

import { Link } from "react-router-dom";
import "./WhatsWorking.css";
import AM01MiniViz from "./AM01MiniViz";

function WhatsWorking() {
  return (
    <section className="section" id="progress">
      <div className="section__inner">
        <hr
          className="divider"
          style={{ margin: "0 0 var(--sp-16) 0", maxWidth: "100%" }}
        />
        <div className="section__number">06</div>
        <h2 className="section__heading">What's Working Now</h2>

        <p className="prose">
          The full pipeline runs end-to-end. I've successfully extracted
          controls from
          <strong> CIS Controls v8</strong> using PageIndex's Vectorless RAG,
          and the system processes each internal control through the complete
          workflow: mapping → quality control via Judge LLM → human review (when
          needed) → final output.
        </p>

        <p className="prose">
          The mapping engine is built with <strong>LangChain</strong> using an
          LCEL chain (
          <code>ChatPromptTemplate → ChatOllama → JsonOutputParser</code>) and a
          carefully engineered <strong>16-rule system prompt</strong> that
          instructs the LLM to reason like a security architect performing
          framework crosswalks.
        </p>

        <p className="prose">
          The <strong>Judge LLM</strong> is a second-pass evaluation stage that
          scores each mapping for semantic correctness and confidence. It
          evaluates whether the mapping truly captures the security intent,
          flags likely errors, and estimates confidence levels (High / Medium /
          Low). This enables automatic approval of high-confidence results and
          flagging of uncertain ones for human review.
        </p>

        <AM01MiniViz />

        <div style={{ textAlign: "center" }}>
          <Link to="/mapping" className="blog-hero__mapping-link">
            Open mapping visualization
          </Link>
        </div>

        <div className="note-box">
          Current status: CIS Controls v8 is the only framework fully validated
          end-to-end at this stage. This is a deliberate consequence of resource
          constraints — the PageIndex API operates under a limited quota that
          restricts concurrent extractions to one framework at a time, and
          smaller locally-run LLMs introduce significant latency at scale. Both
          constraints are addressable: higher API quotas or a distributed
          extraction strategy would enable parallel processing of NIST 800-53,
          ISO 27001, PCI DSS, and others without any architectural changes. The
          mapper, judge, and human review pipeline are production-ready and
          framework-agnostic by design — CIS simply ran first.
        </div>

        <div className="results-performance">
          <div className="results-performance__heading">
            Results / Performance
          </div>

          <p className="prose">
            <strong>Reported quality</strong> (after judge step on 50 controls)
          </p>

          <ul className="results-performance__list">
            <li>
              <strong>62% exact match</strong>
            </li>
            <li>
              <strong>88% acceptable coverage</strong>
            </li>
          </ul>

          <p className="prose" style={{ marginTop: "1.5rem" }}>
            <strong>What these metrics mean</strong>
          </p>

          <ul className="results-performance__explanations">
            <li>
              <strong>Exact match (62%)</strong>: For 62% of controls, the
              automated result aligns exactly with expected mapping outcomes.
            </li>
            <li>
              <strong>Acceptable coverage (88%)</strong>: For 88% of controls,
              the output is either exact or practically acceptable with
              minimal/no correction.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default WhatsWorking;

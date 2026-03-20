import "./WhatsWorking.css";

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

        <div className="img-frame">
          <img
            src="/assets/terminal_project_running.png"
            alt="CCF Mapper pipeline running in terminal"
            loading="lazy"
          />
          <div className="img-frame__caption">
            Pipeline execution — processing 120 internal controls through
            mapping + judge + review
          </div>
        </div>

        <div className="code-block">
          <div className="code-block__header">
            AM-01.json — sample mapping result (post-judge)
          </div>
          <pre className="code-block__body">
            {`{
  `}
            <span className="key">"internal_control_id"</span>
            {`: `}
            <span className="str">"AM-01"</span>
            {`,
  `}
            <span className="key">"internal_control_name"</span>
            {`: `}
            <span className="str">"Inventory Management"</span>
            {`,
  `}
            <span className="key">"total_mapped"</span>
            {`: `}
            <span className="num">3</span>
            {`,
  `}
            <span className="key">"mappings"</span>
            {`: [
    {
      `}
            <span className="key">"safeguard_id"</span>
            {`: `}
            <span className="str">"1.1"</span>
            {`,
      `}
            <span className="key">"mapping"</span>
            {`: `}
            <span className="full">"FULL"</span>
            {`,
      `}
            <span className="key">"reason"</span>
            {`: `}
            <span className="str">
              "Both controls require maintaining an accurate inventory of
              information systems."
            </span>
            {`,
      `}
            <span className="key">"judge_verdict"</span>
            {`: `}
            <span className="str">"APPROVED"</span>
            {`,
      `}
            <span className="key">"confidence"</span>
            {`: `}
            <span className="num">0.92</span>
            {`
    },
    {
      `}
            <span className="key">"safeguard_id"</span>
            {`: `}
            <span className="str">"1.2"</span>
            {`,
      `}
            <span className="key">"mapping"</span>
            {`: `}
            <span className="partial">"PARTIAL"</span>
            {`,
      `}
            <span className="key">"reason"</span>
            {`: `}
            <span className="str">
              "CCF control is broader; safeguard specifically addresses
              unauthorized assets."
            </span>
            {`,
      `}
            <span className="key">"judge_verdict"</span>
            {`: `}
            <span className="str">"FLAGGED"</span>
            {`,
      `}
            <span className="key">"confidence"</span>
            {`: `}
            <span className="num">0.68</span>
            {`
    }
  ]
}`}
          </pre>
        </div>

        <div className="note-box">
          <strong>Current status:</strong> CIS Controls v8 is the only framework
          with extracted controls. PageIndex API rate limits mean one framework
          at a time — but the architecture is ready for NIST, ISO, PCI DSS, and
          more as extraction runs complete. The judge + human review components
          are production-ready and can handle any external framework.
        </div>

        <div className="img-frame">
          <img
            src="/assets/example_result_after_mapping.png"
            alt="Example mapping result in interface"
            loading="lazy"
          />
          <div className="img-frame__caption">
            Mapping result — control AM-01 mapped against CIS v8 safeguards
          </div>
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

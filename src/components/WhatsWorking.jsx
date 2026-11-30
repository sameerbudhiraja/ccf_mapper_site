import { Link } from "react-router-dom";
import "./WhatsWorking.css";
import AM01MiniViz from "./AM01MiniViz";
import { BENCHMARKS, formatPercent } from "../data/benchmarks";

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
          The entire pipeline is end-to-end. I have been able to chase controls
          out of
          <strong> CIS Controls v8</strong> with the Vectorless RAG of
          PageIndex, and the system has implemented the entire workflow of
          mapping, through quality control in the form of Judge LLM, to human
          review (where necessary) and the end product.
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
          The <strong>Judge LLM</strong> is a second-pass assessment phase,
          which marks every mapping as semantically correct or incorrect and
          confident or not. It also determines the degree to which the mapping
          is correcting the security intent, points to potential errors, and
          approximates the confidence levels (High / Medium / Low). It will
          allow automatic approval of high-confidence results and marking out of
          uncertain ones to be reviewed by a human being.
        </p>

        <AM01MiniViz />

        <div style={{ textAlign: "center" }}>
          <Link to="/mapping" className="blog-hero__mapping-link">
            Open mapping visualization
          </Link>
        </div>

        <div className="note-box">
          Current status: Right now, CIS Controls v8 is the only framework
          that’s been fully validated end-to-end. This is mainly because of
          limited resources at the moment, so CIS was picked as the starting
          point. I’m currently thinking through an architecture that uses
          smaller, efficient LLMs working together to handle this process at
          scale. The idea is to make the pipeline lighter and more scalable
          without needing major changes. Other models such as NIST 800-53, ISO
          27001, PCI DSS, etc. can also be mapped rather intuitively with a some
          twist and adjustment.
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
              <span>Micro precision</span>
              <strong>{formatPercent(BENCHMARKS.microPrecision)}</strong>
            </li>
            <li>
              <span>Micro recall</span>
              <strong>{formatPercent(BENCHMARKS.microRecall)}</strong>
            </li>
            <li>
              <span>Micro F1</span>
              <strong>{formatPercent(BENCHMARKS.microF1)}</strong>
            </li>
            <li>
              <span>Macro precision</span>
              <strong>{formatPercent(BENCHMARKS.macroPrecision)}</strong>
            </li>
            <li>
              <span>Macro recall</span>
              <strong>{formatPercent(BENCHMARKS.macroRecall)}</strong>
            </li>
            <li>
              <span>Macro F1</span>
              <strong>{formatPercent(BENCHMARKS.macroF1)}</strong>
            </li>
            <li>
              <span>Exact match</span>
              <strong>{formatPercent(BENCHMARKS.exactMatch)}</strong>
            </li>
            <li>
              <span>Acceptable coverage</span>
              <strong>{formatPercent(BENCHMARKS.acceptableCoverage)}</strong>
            </li>
          </ul>

          <p className="prose" style={{ marginTop: "1.5rem" }}>
            <strong>What these metrics mean</strong>
          </p>

          <ul className="results-performance__explanations">
            <li>
              <strong>Micro precision / recall / F1:</strong> Aggregate scores
              across every control-safeguard pair, so each individual mapping
              decision counts equally.
            </li>
            <li>
              <strong>Macro precision / recall / F1:</strong> Per-control
              averages, so each control counts equally regardless of how many
              safeguards it maps to.
            </li>
            <li>
              <strong>
                Exact match ({formatPercent(BENCHMARKS.exactMatch)}):
              </strong>{" "}
              For {formatPercent(BENCHMARKS.exactMatch)} of controls, the
              automated result aligns exactly with expected mapping outcomes.
            </li>
            <li>
              <strong>
                Acceptable coverage ({formatPercent(BENCHMARKS.acceptableCoverage)}):
              </strong>{" "}
              For {formatPercent(BENCHMARKS.acceptableCoverage)} of controls,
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

import "./TheProblem.css";

const frameworks = [
  "ISO 27001",
  "NIST SP 800-53",
  "PCI DSS",
  "GDPR",
  "HIPAA",
  "CIS v8",
];

function TheProblem() {
  return (
    <section className="section" id="problem">
      <div className="section__inner">
        <div className="section__number">01</div>
        <h2 className="section__heading">The Problem</h2>

        <p className="prose">
          A <strong>Common Controls Framework (CCF)</strong> is a single set of internal security controls that were created by combining the requirements of several compliance frameworks into one. Companies often have to follow more than one set of rules at the same time:
        </p>

        <div className="the-problem__pills">
          {frameworks.map((f) => (
            <span className="pill" key={f}>
              {f}
            </span>
          ))}
        </div>

        <p className="prose">
          A lot of these overlap. So, instead of having a separate set of controls for each framework, you make a CCF where one internal control can "cover" a number of external requirements.
        </p>

        <div className="stat-callout">
          <div className="img-frame">
            <img
              src="/assets/ccf-adobe-illustration.webp"
              alt="Diagram showing Adobe's CCF condensing thousands of compliance requirements into a smaller unified control set"
              loading="lazy"
            />
            <div className="img-frame__caption">
              Adobe's Common Controls Framework (CCF) — consolidating 20+
              frameworks into 315 controls
            </div>
          </div>
          <div className="stat-callout__number">4,300+ → 315</div>
          <div className="stat-callout__label">
            Adobe's open-source CCF consolidated 4,300+ requirements across 20+
            frameworks into around 315 internal controls.
          </div>
        </div>

        <p className="prose">
          The whole point of the <strong>CCF Mapper</strong> is to automate
          alignment between external framework requirements and internal
          organization controls. The system reads both sets and decides which
          internal controls satisfy which external requirements.
        </p>

        <p className="prose">But doing this manually is a nightmare:</p>

        <ul className="the-problem__pain-list">
          <li>
            <strong>Super time-consuming</strong> — compliance teams read and
            compare hundreds or thousands of control statements across
            frameworks, for every new engagement.
          </li>
          <li>
            <strong>Error-prone and inconsistent</strong> — different analysts
            map controls differently. Subjective interpretations lead to gaps
            and audit findings.
          </li>
          <li>
            <strong>Painful to maintain</strong> — when frameworks update, every
            existing mapping has to be reviewed from scratch.
          </li>
          <li>
            <strong>Similarity ≠ relevance</strong> — traditional vector-based
            approaches match on wording similarity, not security intent. Legal
            and compliance language is nuanced.
          </li>
        </ul>
      </div>
    </section>
  );
}

export default TheProblem;

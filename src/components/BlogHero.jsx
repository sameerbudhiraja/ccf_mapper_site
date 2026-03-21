import "./BlogHero.css";
import { Link } from "react-router-dom";

function BlogHero() {
  return (
    <section className="blog-hero" id="top">
      <div className="blog-hero__inner">
        <div className="blog-hero__meta">March 2026 · 12 min read</div>

        <h1 className="blog-hero__title">
          Build: Common Control Framework Mapper -
          <br />
          Automation
        </h1>

        <h2 className="blog-hero__subtitle">
          Mapping Compliance Controls Shouldn’t Be Manual.
        </h2>

        <p className="blog-hero__intro">
          An end-to-end system that automates security control mapping using
          Vectorless RAG, LLM reasoning, automatic confidence scoring, and
          human-in-the-loop review — built for auditability from day one.
        </p>

        <div className="blog-hero__actions">
          <Link to="/mapping" className="blog-hero__mapping-link">
            Open mapping visualization
          </Link>
          <a href="#problem" className="blog-hero__cta">
            Start reading
          </a>
        </div>
      </div>
    </section>
  );
}

export default BlogHero;

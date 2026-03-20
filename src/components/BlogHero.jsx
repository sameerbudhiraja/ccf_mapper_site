import "./BlogHero.css";
import { Link } from "react-router-dom";

function BlogHero() {
  return (
    <section className="blog-hero" id="top">
      <div className="blog-hero__inner">
        <div className="blog-hero__meta">March 2026 · 12 min read</div>

        <h1 className="blog-hero__title">
          Building a Trustworthy
          <br />
          AI-Powered Compliance Mapper —
          <br />
          From Scratch
        </h1>

        <p className="blog-hero__intro">
          "How I built an end-to-end system to automate security control mapping
          with AI-powered quality control and human oversight. Using Vectorless
          RAG, LLM reasoning, automatic confidence scoring, and
          human-in-the-loop review to create a robust, auditable solution."
        </p>

        <Link to="/mapping" className="blog-hero__mapping-link">
          Open mapping visualization
        </Link>
        <a href="#problem" className="blog-hero__cta">
          Start reading
        </a>
      </div>
    </section>
  );
}

export default BlogHero;

import "./BlogFooter.css";

function BlogFooter() {
  return (
    <footer className="blog-footer">
      <div className="blog-footer__inner">
        <div className="blog-footer__brand">CCF Mapper Devlog</div>
        <div className="blog-footer__links">
          <a
            href="https://github.com/sameerbudhiraja/ccf_mapper"
            className="blog-footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a href="#top" className="blog-footer__link">
            Back to top ↑
          </a>
        </div>
      </div>
      <div className="blog-footer__copy">
        © {new Date().getFullYear()} CCF Mapper. Built with Vectorless RAG, LLM
        Reasoning, and AI-Powered Quality Control.
      </div>
    </footer>
  );
}

export default BlogFooter;

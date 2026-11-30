import { Link } from "react-router-dom";
import "./BlogHeader.css";

function BlogHeader({ linkPrefix = "", brandHref = "#" }) {
  return (
    <header className="blog-header">
      <div className="blog-header__inner">
        <div className="blog-header__brand">
          <a href={brandHref} className="blog-header__name">
            CCF Mapper
          </a>
          <span className="blog-header__tag">devlog</span>
        </div>
        <nav className="blog-header__nav">
          <a href={`${linkPrefix}#problem`} className="blog-header__link">
            Problem
          </a>
          <a href={`${linkPrefix}#approach`} className="blog-header__link">
            Approach
          </a>
          <a href={`${linkPrefix}#architecture`} className="blog-header__link">
            Architecture
          </a>
          <a href={`${linkPrefix}#progress`} className="blog-header__link">
            Progress
          </a>
          <Link to="/mapping" className="blog-header__link">
            Visualization
          </Link>
          <a
            href={`https://github.com/sameerbudhiraja/ccf_mapper`}
            className="blog-header__link"
          >
            Github
          </a>
        </nav>
      </div>
    </header>
  );
}

export default BlogHeader;

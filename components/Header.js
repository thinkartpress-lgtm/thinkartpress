export default function Header({ page }) {
  function active(url) {
    return url === (page === "index" ? "/#home" : "/" + page)
      ? { className: "current", "aria-current": "page" }
      : {};
  }
  return (
    <header className="site-header">
      <div className="masthead wrap">
        <a className="brand" href="/#home" aria-label="Think Art Press home">
          <img
            src="/assets/images/think-art-press-logo.jpg"
            alt=""
            width="600"
            height="600"
          />
          <span>
            THINK ART PRESS<sup>™</sup>
          </span>
        </a>
        <p className="tagline">International Art &amp; Wellness Journal</p>
        <div className="header-actions">
          <button
            className="search-toggle"
            type="button"
            aria-label="Search the journal"
            data-open="search"
          >
            <span aria-hidden="true"></span>
          </button>
          <a className="button accent" href="#newsletter">
            Subscribe
          </a>
        </div>
      </div>
      <nav className="navigation" aria-label="Main navigation">
        <div className="nav-inner wrap">
          <button
            className="menu-toggle"
            type="button"
            aria-expanded="false"
            aria-controls="main-links"
          >
            Menu
          </button>
          <ul id="main-links">
            <li>
              <a {...active("/#home")} href="/#home">
                Home
              </a>
            </li>
            <li>
              <a {...active("/artists")} href="/artists">
                Artists
              </a>
            </li>
            <li>
              <a {...active("/monthly-blog")} href="/monthly-blog">
                Monthly Blog
              </a>
            </li>
            <li>
              <a {...active("/competition")} href="/competition">
                Competition
              </a>
            </li>
            <li>
              <details>
                <summary
                  className={
                    ["spirituality", "karma-canvas"].includes(page)
                      ? "current"
                      : undefined
                  }
                >
                  Spirituality
                </summary>
                <div>
                  <a
                    {...active("/spirituality")}
                    href="/spirituality"
                    data-topic="Spirituality"
                    data-copy="Mindful art and creative reflection"
                  >
                    Explore Spirituality
                  </a>
                  <a {...active("/karma-canvas")} href="/karma-canvas">
                    Karma Canvas
                  </a>
                </div>
              </details>
            </li>
            <li>
              <a
                {...active("/tutorial-hub")}
                href="/tutorial-hub"
                data-topic="Tutorial Hub"
                data-copy="Step-by-step drawing, watercolor and sculpture tutorials"
              >
                Tutorial Hub
              </a>
            </li>
            <li>
              <a href="#about">About Us</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

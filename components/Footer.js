export default function Footer() {
  return (
    <>
      <footer className="footer" id="about">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <a
              className="brand"
              href="/#home"
              aria-label="Think Art Press home"
            >
              <img
                src="/assets/images/think-art-press-logo.jpg"
                alt=""
                width="600"
                height="600"
                loading="lazy"
              />
              <span>
                THINK ART PRESS<sup>™</sup>
              </span>
            </a>
            <p>Art • Creativity • Wellness • Humanity</p>
          </div>
          <nav aria-label="Quick links">
            <h2>Quick Links</h2>
            <a href="/#home">Home</a>
            <a href="/artists">Artists</a>
            <a href="/#youth-artists">Young Creators</a>
            <a href="/#workshops">Workshops</a>
          </nav>
          <nav aria-label="Explore">
            <h2>Explore</h2>
            <a
              href="/competition"
              data-topic="Competition"
              data-copy="Sample youth art award winners and categories"
            >
              Competition
            </a>
            <a
              href="/monthly-blog"
              data-topic="Monthly Blog"
              data-copy="News, ideas, and discoveries"
            >
              Monthly Blog
            </a>
            <a
              href="/karma-canvas"
              data-topic="Karma Canvas"
              data-copy="Wellness PDF"
            >
              Karma Canvas
            </a>
          </nav>
          <nav aria-label="About">
            <h2>About</h2>
            <button type="button" data-open="about">
              About Us
            </button>
            <button type="button" data-open="vision">
              Our Vision &amp; Mission
            </button>
            <button type="button" data-open="editorial">
              Editorial Team
            </button>
          </nav>
          <section
            className="newsletter"
            id="newsletter"
            aria-labelledby="newsletter-title"
          >
            <h2 id="newsletter-title">Stay Inspired</h2>
            <p>
              Get updates on new stories, artists, workshops and exclusive
              features.
            </p>
            <form id="newsletter-form">
              <label className="sr-only" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                required
              />
              <button type="submit" className="accent">
                Subscribe
              </button>
            </form>
            <p id="newsletter-status" role="status" hidden></p>
          </section>
        </div>
      </footer>
      <dialog id="site-dialog" aria-labelledby="dialog-title">
        <form method="dialog">
          <button className="close" aria-label="Close">
            ×
          </button>
        </form>
        <h2 id="dialog-title"></h2>
        <p id="dialog-copy"></p>
        <div id="search-panel" hidden>
          <label htmlFor="site-search">Search topics</label>
          <input
            id="site-search"
            type="search"
            placeholder="Try ‘Karma Canvas’"
          />
          <ul id="search-results"></ul>
        </div>
      </dialog>
    </>
  );
}

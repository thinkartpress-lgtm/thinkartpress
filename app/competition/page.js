import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Interactions from "../../components/Interactions";
export const metadata = {
  title: "Competition | Think Art Press",
  description:
    "Explore fictional youth award winners by art category in this Think Art Press competition preview.",
};
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page="competition" />
      <main id="main">
        <section
          className="artist-directory"
          aria-labelledby="competition-title"
        >
          <header className="directory-heading">
            <div className="wrap">
              <h1 id="competition-title">Competition</h1>
              <div
                className="artist-filters"
                role="group"
                aria-label="Filter competitions by category"
                data-filters=""
                hidden
              >
                <button type="button" data-filter="all" aria-pressed="true">
                  All Competitions
                </button>
                <button type="button" data-filter="canvas" aria-pressed="false">
                  Canvas
                </button>
                <button
                  type="button"
                  data-filter="illustration"
                  aria-pressed="false"
                >
                  Illustration
                </button>
                <button type="button" data-filter="comics" aria-pressed="false">
                  Comics
                </button>
                <button
                  type="button"
                  data-filter="sculpture"
                  aria-pressed="false"
                >
                  Sculpture
                </button>
                <button
                  type="button"
                  data-filter="digital"
                  aria-pressed="false"
                >
                  Digital Art
                </button>
                <button
                  type="button"
                  data-filter="miniatures"
                  aria-pressed="false"
                >
                  Miniatures
                </button>
              </div>
            </div>
          </header>
          <div className="wrap directory-content">
            <p className="directory-note">
              Sample Think Art Press Youth Awards. Winners, entries, and awards
              are fictional. Images are illustrative.
            </p>
            <p className="sr-only" role="status" data-filter-status=""></p>
            <div className="artist-grid">
              <article className="artist-profile" data-category="canvas">
                <img
                  src="/assets/images/professional-artists.jpg"
                  alt="A painter working on a mountain landscape"
                  width="800"
                  height="800"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <h2>Anaya Rao</h2>
                  <p>India · Age 11</p>
                  <p className="artist-skill">Young Painter Award</p>
                  <p className="artist-artwork">
                    <cite>Monsoon Hills</cite>
                  </p>
                  <p>
                    A three-colour landscape that uses misty layers to draw the
                    eye into the hills.
                  </p>
                </div>
              </article>
              <article className="artist-profile" data-category="illustration">
                <img
                  src="/assets/images/childrens-book.jpg"
                  alt="A child reading beside a fox in a forest illustration"
                  width="800"
                  height="800"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <h2>Hana Mori</h2>
                  <p>Japan · Age 10</p>
                  <p className="artist-skill">Storybook Illustration Award</p>
                  <p className="artist-artwork">
                    <cite>The Fox’s Library</cite>
                  </p>
                  <p>
                    A forest scene where the characters’ expressions tell the
                    story before a single word is read.
                  </p>
                </div>
              </article>
              <article className="artist-profile" data-category="comics">
                <img
                  src="/assets/images/artist-comic.jpg"
                  alt="Black-and-white comic artwork of a masked adventurer"
                  width="800"
                  height="800"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <h2>Mateo Costa</h2>
                  <p>Brazil · Age 13</p>
                  <p className="artist-skill">Visual Storytelling Award</p>
                  <p className="artist-artwork">
                    <cite>The Missing Sketchbook</cite>
                  </p>
                  <p>
                    A wordless comic that uses close-ups and a final-panel
                    reveal to pace the story.
                  </p>
                </div>
              </article>
              <article className="artist-profile" data-category="sculpture">
                <img
                  src="/assets/images/sculpture.jpg"
                  alt="A sculptor working beside a large clay portrait"
                  width="800"
                  height="800"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <h2>Zuri Wanjiku</h2>
                  <p>Kenya · Age 12</p>
                  <p className="artist-skill">Young Sculptor Award</p>
                  <p className="artist-artwork">
                    <cite>A Quiet Moment</cite>
                  </p>
                  <p>
                    A clay portrait that uses a tilted head and soft planes to
                    capture a thoughtful expression.
                  </p>
                </div>
              </article>
              <article className="artist-profile" data-category="digital">
                <img
                  src="/assets/images/artist-concept.jpg"
                  alt="A floating observatory surrounded by clouds"
                  width="800"
                  height="800"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <h2>Layla Nasser</h2>
                  <p>Egypt · Age 14</p>
                  <p className="artist-skill">Digital Worldbuilding Award</p>
                  <p className="artist-artwork">
                    <cite>The Sky Observatory</cite>
                  </p>
                  <p>
                    An imagined floating observatory whose light and scale make
                    the world feel explorable.
                  </p>
                </div>
              </article>
              <article className="artist-profile" data-category="miniatures">
                <img
                  src="/assets/images/artist-miniature.jpg"
                  alt="A detailed miniature artist studio"
                  width="800"
                  height="800"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <h2>Noah Tremblay</h2>
                  <p>Canada · Age 9</p>
                  <p className="artist-skill">Miniature Craft Award</p>
                  <p className="artist-artwork">
                    <cite>A Studio the Size of a Shoebox</cite>
                  </p>
                  <p>
                    A tiny workspace with hand-built tools, a miniature easel,
                    and details that suggest who works there.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <Interactions />
    </>
  );
}

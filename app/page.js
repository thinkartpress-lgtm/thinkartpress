import Header from "../components/Header";
import Footer from "../components/Footer";
import Interactions from "../components/Interactions";
export const metadata = {
  title: "Think Art Press | International Art & Wellness Journal",
  description:
    "Think Art Press is an international art and wellness journal for artists, young creators and curious readers.",
};
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page="index" />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-content">
            <h1 id="hero-title">
              Where <em>Creativity</em> Finds Its Voice.
            </h1>
            <p>A global platform for artists and young creators</p>
            <div className="hero-actions">
              <a className="button accent" href="/artists">
                Explore Artists
              </a>
              <a className="button light-outline" href="#youth-artists">
                Discover Young Talent
              </a>
            </div>
          </div>
        </section>
        <section
          className="showcase section-padding"
          id="showcase"
          aria-labelledby="showcase-title"
        >
          <div className="wrap">
            <div className="section-intro">
              <h2 id="showcase-title">Showcase of Creative Worlds</h2>
              <p>
                Explore diverse art forms, ideas and creations from professional
                artists and emerging young talent.
              </p>
            </div>
            <div className="creative-grid">
              <a
                className="card creative-card"
                id="professional-artists"
                href="/artists"
                data-topic="Professional Artists"
                data-copy="Fine Art • Canvas • Portfolio"
              >
                <img
                  src="/assets/images/professional-artists.jpg"
                  alt=""
                  loading="lazy"
                />
                <span className="card-text">
                  <strong>Professional Artists</strong>
                  <span>Fine Art • Canvas • Portfolio</span>
                </span>
              </a>
              <a
                className="card creative-card"
                id="youth-artists"
                href="#youth-artists"
                data-topic="Youth Artists"
                data-copy="New Voices • Fresh Ideas • Global Talent"
              >
                <img
                  src="/assets/images/youth-artists.jpg"
                  alt=""
                  loading="lazy"
                />
                <span className="card-text">
                  <strong>Youth Artists</strong>
                  <span>New Voices • Fresh Ideas • Global Talent</span>
                </span>
              </a>
              <a
                className="card creative-card"
                id="childrens-book"
                href="#childrens-book"
                data-topic="Children’s Book"
                data-copy="Stories • Illustration • Publishing"
              >
                <img
                  src="/assets/images/childrens-book.jpg"
                  alt=""
                  loading="lazy"
                />
                <span className="card-text">
                  <strong>Children’s Book</strong>
                  <span>Stories • Illustration • Publishing</span>
                </span>
              </a>
              <a
                className="card creative-card"
                id="sculpture"
                href="#sculpture"
                data-topic="Sculpture &amp; Concept"
                data-copy="3D Art • Installations • Creative Concepts"
              >
                <img src="/assets/images/sculpture.jpg" alt="" loading="lazy" />
                <span className="card-text">
                  <strong>Sculpture &amp; Concept</strong>
                  <span>3D Art • Installations • Creative Concepts</span>
                </span>
              </a>
              <a
                className="card creative-card"
                id="culinary-art"
                href="#culinary-art"
                data-topic="Food &amp; Culinary Art"
                data-copy="Delicious Creations • Recipes • Food Stories"
              >
                <img
                  src="/assets/images/culinary-art.jpg"
                  alt=""
                  loading="lazy"
                />
                <span className="card-text">
                  <strong>Food &amp; Culinary Art</strong>
                  <span>Delicious Creations • Recipes • Food Stories</span>
                </span>
              </a>
              <a
                className="card creative-card"
                id="toys"
                href="#toys"
                data-topic="Toys &amp; Creativity"
                data-copy="Handmade • Educational • Design Innovation"
              >
                <img src="/assets/images/toys.jpg" alt="" loading="lazy" />
                <span className="card-text">
                  <strong>Toys &amp; Creativity</strong>
                  <span>Handmade • Educational • Design Innovation</span>
                </span>
              </a>
            </div>
          </div>
        </section>
        <section className="feature-grid wrap" aria-label="Get involved">
          <article className="feature workshops" id="workshops">
            <div>
              <h2>Upcoming Workshops</h2>
              <p>
                Join hands-on workshops in art, wellness, storytelling,
                illustration and more.
              </p>
              <button
                className="button feature-button"
                type="button"
                data-open="schedule"
              >
                View Schedule
              </button>
            </div>
          </article>
          <article className="feature submissions" id="submit">
            <div>
              <h2>Submit Your Art</h2>
              <p>
                Be part of Think Art Press. Showcase your art, story or creative
                project to a global audience.
              </p>
              <button
                className="button feature-button"
                type="button"
                data-open="submission"
              >
                Submit Now
              </button>
            </div>
          </article>
        </section>
      </main>
      <Footer />

      <Interactions />
    </>
  );
}

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Interactions from "../../components/Interactions";
export const metadata = {
  title: "Artists | Think Art Press",
  description:
    "Explore artists by skill at Think Art Press, from canvas painting to miniature art.",
};
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page="artists" />
      <main id="main">
        <section
          className="artist-directory"
          id="inspiration"
          aria-labelledby="artists-title"
        >
          <header className="directory-heading">
            <div className="wrap">
              <h1 id="artists-title">Get Inspired</h1>
              <div
                className="artist-filters"
                role="group"
                aria-label="Filter artists by skill"
                data-filters=""
                hidden
              >
                <button type="button" data-filter="all" aria-pressed="true">
                  All Artists
                </button>
                <button type="button" data-filter="canvas" aria-pressed="false">
                  Canvas Artist
                </button>
                <button
                  type="button"
                  data-filter="abstract"
                  aria-pressed="false"
                >
                  Abstract Artist
                </button>
                <button
                  type="button"
                  data-filter="concept"
                  aria-pressed="false"
                >
                  Concept Artist
                </button>
                <button
                  type="button"
                  data-filter="photography"
                  aria-pressed="false"
                >
                  Photography Artist
                </button>
                <button type="button" data-filter="toons" aria-pressed="false">
                  Toons Artist
                </button>
                <button
                  type="button"
                  data-filter="sculpture"
                  aria-pressed="false"
                >
                  Sculpture Artist
                </button>
                <button type="button" data-filter="plush" aria-pressed="false">
                  Plush Artist
                </button>
                <button
                  type="button"
                  data-filter="handicraft"
                  aria-pressed="false"
                >
                  Handicraft Artist
                </button>
                <button
                  type="button"
                  data-filter="jewellery"
                  aria-pressed="false"
                >
                  Jewellery Artist
                </button>
                <button
                  type="button"
                  data-filter="miniature"
                  aria-pressed="false"
                >
                  Miniature Artist
                </button>
              </div>
            </div>
          </header>
          <div className="wrap directory-content">
            <p className="sr-only" role="status" data-filter-status=""></p>
            <p className="directory-note" data-filter-empty="" hidden>
              No artist profiles in this category yet.
            </p>
            <div className="artist-grid">
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
                id="canvas-artist-portfolio"
              >
                <a
                  href="https://www.youtube.com/shorts/cLNcqXjcBk0"
                  aria-label="Watch Tammy Wampler’s Short on YouTube"
                >
                  <img
                    src="/assets/images/canvas-portfolio-youtube.jpg"
                    alt="YouTube thumbnail showing an illustrated portrait and the name Tammy Wampler"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Tammy Wampler</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/shorts/cLNcqXjcBk0"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
              >
                <a
                  href="https://www.youtube.com/shorts/49_6aDVFI5o"
                  aria-label="Watch Lea Barozzi’s Short on YouTube"
                >
                  <img
                    src="https://i.ytimg.com/vi/49_6aDVFI5o/hqdefault.jpg"
                    alt="Thumbnail for Lea Barozzi’s YouTube Short"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Lea Barozzi</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/shorts/49_6aDVFI5o"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
                id="marta-portfolio"
              >
                <a
                  href="https://www.youtube.com/shorts/XyOJuQcuRoc"
                  aria-label="Watch Marta’s Short on YouTube"
                >
                  <img
                    src="/assets/images/marta-youtube.jpg"
                    alt="Marta’s YouTube thumbnail showing a painted portrait surrounded by koi"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Marta</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/shorts/XyOJuQcuRoc"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
                id="helena-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=oAPyxHYbhYI&amp;list=PLAJY-v1BOn0c&amp;index=3&amp;sttick=0"
                  aria-label="Watch Helena’s video on YouTube"
                >
                  <img
                    src="/assets/images/helena-youtube.jpg"
                    alt="Thumbnail for Helena’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Helena</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=oAPyxHYbhYI&amp;list=PLAJY-v1BOn0c&amp;index=3&amp;sttick=0"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
                id="ingrid-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=lt8olH1UyNU&amp;list=PLAJY-v1BOn0c"
                  aria-label="Watch Ingrid’s video on YouTube"
                >
                  <img
                    src="/assets/images/ingrid-youtube.jpg"
                    alt="Thumbnail for Ingrid’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Ingrid</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=lt8olH1UyNU&amp;list=PLAJY-v1BOn0c"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
                id="mary-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=k8eFUFJAOSs&amp;list=PLAJY-v1BOn0c"
                  aria-label="Watch Mary’s video on YouTube"
                >
                  <img
                    src="/assets/images/mary-youtube.jpg"
                    alt="Thumbnail for Mary’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Mary</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=k8eFUFJAOSs&amp;list=PLAJY-v1BOn0c"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
                id="kaori-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=grqHzRAEI_M&amp;list=PLAJY-v1BOn0c&amp;index=3"
                  aria-label="Watch Kaori’s video on YouTube"
                >
                  <img
                    src="/assets/images/kaori-youtube.jpg"
                    alt="Thumbnail for Kaori’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Kaori</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=grqHzRAEI_M&amp;list=PLAJY-v1BOn0c&amp;index=3"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
                id="caia-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=Igawcn3BDgQ&amp;list=PLAJY-v1BOn0c&amp;index=5"
                  aria-label="Watch Caia’s video on YouTube"
                >
                  <img
                    src="/assets/images/caia-youtube.jpg"
                    alt="Thumbnail for Caia’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Caia</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=Igawcn3BDgQ&amp;list=PLAJY-v1BOn0c&amp;index=5"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
                id="luisa-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=YXF9Yy6rdzE&amp;list=PLAJY-v1BOn0c"
                  aria-label="Watch Luisa’s video on YouTube"
                >
                  <img
                    src="/assets/images/canvas-YXF9Yy6rdzE.jpg"
                    alt="Thumbnail for Luisa’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Luisa</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=YXF9Yy6rdzE&amp;list=PLAJY-v1BOn0c"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
                id="ninon-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=5wHTbqhlQ5o&amp;list=PLAJY-v1BOn0c"
                  aria-label="Watch Ninon’s video on YouTube"
                >
                  <img
                    src="/assets/images/canvas-5wHTbqhlQ5o.jpg"
                    alt="Thumbnail for Ninon’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Ninon</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=5wHTbqhlQ5o&amp;list=PLAJY-v1BOn0c"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="canvas"
                id="pearl-robison-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=OeFJiPyqM6M&amp;list=PLAJY-v1BOn0c"
                  aria-label="Watch Pearl Robison’s video on YouTube"
                >
                  <img
                    src="/assets/images/canvas-OeFJiPyqM6M.jpg"
                    alt="Thumbnail for Pearl Robison’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Pearl Robison</h2>
                  <p className="artist-skill">Canvas Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=OeFJiPyqM6M&amp;list=PLAJY-v1BOn0c"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="christina-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=kbJ_3C8BgBU&amp;list=PLZbHs0rxbZ00"
                  aria-label="Watch Christina’s video on YouTube"
                >
                  <img
                    src="/assets/images/christina-youtube.jpg"
                    alt="Thumbnail for Christina’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Christina</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=kbJ_3C8BgBU&amp;list=PLZbHs0rxbZ00"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="jesper-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=FWubwEW43Fo&amp;list=PLZbHs0rxbZ00&amp;index=2"
                  aria-label="Watch Jesper’s video on YouTube"
                >
                  <img
                    src="/assets/images/jesper-youtube.jpg"
                    alt="Thumbnail for Jesper’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Jesper</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=FWubwEW43Fo&amp;list=PLZbHs0rxbZ00&amp;index=2"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
              >
                <a
                  href="https://www.youtube.com/shorts/cJ02iH3BCN0"
                  aria-label="Watch Sam Misra’s Short on YouTube"
                >
                  <img
                    src="https://i.ytimg.com/vi/cJ02iH3BCN0/hqdefault.jpg"
                    alt="Thumbnail for Sam Misra’s YouTube Short"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Sam Misra</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/shorts/cJ02iH3BCN0"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="teveo-fanzine-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=y1eSo2K3X2I&amp;list=PLZbHs0rxbZ00&amp;index=4"
                  aria-label="Watch TeVeo Fanzine’s video on YouTube"
                >
                  <img
                    src="https://i.ytimg.com/vi/y1eSo2K3X2I/hqdefault.jpg"
                    alt="Thumbnail for TeVeo Fanzine’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>TeVeo Fanzine</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=y1eSo2K3X2I&amp;list=PLZbHs0rxbZ00&amp;index=4"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="nick-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=WzQDLZamIpU&amp;list=PLZbHs0rxbZ00&amp;index=4"
                  aria-label="Watch Nick’s video on YouTube"
                >
                  <img
                    src="/assets/images/nick-youtube.jpg"
                    alt="Thumbnail for Nick’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Nick</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=WzQDLZamIpU&amp;list=PLZbHs0rxbZ00&amp;index=4"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="bryan-magnaye-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=a5c6Tnor-8Q&amp;list=PLZbHs0rxbZ00&amp;index=5"
                  aria-label="Watch Bryan Magnaye’s video on YouTube"
                >
                  <img
                    src="/assets/images/bryan-magnaye-youtube.jpg"
                    alt="Thumbnail for Bryan Magnaye’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Bryan Magnaye</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=a5c6Tnor-8Q&amp;list=PLZbHs0rxbZ00&amp;index=5"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="rhubarbes-concept-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=61zXXip9dBI&amp;list=PLZbHs0rxbZ00"
                  aria-label="Watch Rhubarbes’s video on YouTube"
                >
                  <img
                    src="/assets/images/concept-61zXXip9dBI.jpg"
                    alt="Thumbnail for Rhubarbes’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Rhubarbes</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=61zXXip9dBI&amp;list=PLZbHs0rxbZ00"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="duong-concept-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=jBlOWhT634w&amp;list=PLZbHs0rxbZ00"
                  aria-label="Watch Duong’s video on YouTube"
                >
                  <img
                    src="/assets/images/concept-jBlOWhT634w.jpg"
                    alt="Thumbnail for Duong’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Duong</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=jBlOWhT634w&amp;list=PLZbHs0rxbZ00"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="andreia-concept-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=Bh7wX7sCuB4&amp;list=PLZbHs0rxbZ00"
                  aria-label="Watch Andreia’s video on YouTube"
                >
                  <img
                    src="/assets/images/concept-Bh7wX7sCuB4.jpg"
                    alt="Thumbnail for Andreia’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Andreia</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=Bh7wX7sCuB4&amp;list=PLZbHs0rxbZ00"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="hiro-usuda-concept-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=FmzoWdnPzxs&amp;list=PLZbHs0rxbZ00"
                  aria-label="Watch Hiro Usuda’s video on YouTube"
                >
                  <img
                    src="/assets/images/concept-FmzoWdnPzxs.jpg"
                    alt="Thumbnail for Hiro Usuda’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Hiro Usuda</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=FmzoWdnPzxs&amp;list=PLZbHs0rxbZ00"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="jeremy-wilson-concept-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=YZFST347XJY&amp;list=PLZbHs0rxbZ00"
                  aria-label="Watch Jeremy Wilson’s video on YouTube"
                >
                  <img
                    src="/assets/images/concept-YZFST347XJY.jpg"
                    alt="Thumbnail for Jeremy Wilson’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Jeremy Wilson</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=YZFST347XJY&amp;list=PLZbHs0rxbZ00"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="stephane-lefort-concept-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=VxF45Ht09vk&amp;list=PLZbHs0rxbZ00"
                  aria-label="Watch Stéphane Lefort’s video on YouTube"
                >
                  <img
                    src="/assets/images/concept-VxF45Ht09vk.jpg"
                    alt="Thumbnail for Stéphane Lefort’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Stéphane Lefort</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=VxF45Ht09vk&amp;list=PLZbHs0rxbZ00"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="concept"
                id="ekaterina-concept-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=P5THlw7kGfw&amp;list=PLZbHs0rxbZ00"
                  aria-label="Watch Ekaterina’s video on YouTube"
                >
                  <img
                    src="/assets/images/concept-P5THlw7kGfw.jpg"
                    alt="Thumbnail for Ekaterina’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Ekaterina</h2>
                  <p className="artist-skill">Concept Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=P5THlw7kGfw&amp;list=PLZbHs0rxbZ00"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="photography"
                id="david-photography-portfolio"
                data-artist-video="ro3Ynct0BIk"
              >
                <button
                  type="button"
                  className="artist-video-thumbnail"
                  data-play-video=""
                  aria-label="Play David’s photography video"
                >
                  <img
                    src="/assets/images/david-photography-youtube.jpg"
                    alt="Thumbnail for David’s photography video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </button>
                <div className="artist-profile-content">
                  <h2>David</h2>
                  <p className="artist-skill">Photography Artist</p>
                  <button
                    type="button"
                    className="artist-work"
                    data-play-video=""
                  >
                    Play Video
                  </button>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="photography"
                id="jesper-photography-portfolio"
                data-artist-video="o115qCDxu34"
              >
                <button
                  type="button"
                  className="artist-video-thumbnail"
                  data-play-video=""
                  aria-label="Play Jesper’s photography video"
                >
                  <img
                    src="/assets/images/jesper-photography-youtube.jpg"
                    alt="Thumbnail for Jesper’s photography video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </button>
                <div className="artist-profile-content">
                  <h2>Jesper</h2>
                  <p className="artist-skill">Photography Artist</p>
                  <button
                    type="button"
                    className="artist-work"
                    data-play-video=""
                  >
                    Play Video
                  </button>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="plush"
                id="simona-plush-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=XKmx04QKZC4&amp;list=PLIgmw173Rd2c"
                  aria-label="Watch Simona’s plush art video on YouTube"
                >
                  <img
                    src="/assets/images/plush-XKmx04QKZC4.jpg"
                    alt="Thumbnail for Simona’s plush art video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Simona</h2>
                  <p className="artist-skill">Plush Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=XKmx04QKZC4&amp;list=PLIgmw173Rd2c"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="plush"
                id="zhanna-plush-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=45-tR1p3mKU&amp;list=PLIgmw173Rd2c"
                  aria-label="Watch Zhanna’s plush art video on YouTube"
                >
                  <img
                    src="/assets/images/plush-45-tR1p3mKU.jpg"
                    alt="Thumbnail for Zhanna’s plush art video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Zhanna</h2>
                  <p className="artist-skill">Plush Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=45-tR1p3mKU&amp;list=PLIgmw173Rd2c"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="plush"
                id="bakanova-plush-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=_3ymFfRkY0A&amp;list=PLIgmw173Rd2c"
                  aria-label="Watch Bakanova’s plush art video on YouTube"
                >
                  <img
                    src="/assets/images/plush-_3ymFfRkY0A.jpg"
                    alt="Thumbnail for Bakanova’s plush art video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Bakanova</h2>
                  <p className="artist-skill">Plush Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=_3ymFfRkY0A&amp;list=PLIgmw173Rd2c"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="toons"
                id="laura-toons-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=ykuWVDaBQzc&amp;list=PLSdrWCmUIxDY"
                  aria-label="Watch Laura’s video on YouTube"
                >
                  <img
                    src="/assets/images/toons-ykuWVDaBQzc.jpg"
                    alt="Thumbnail for Laura’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Laura</h2>
                  <p className="artist-skill">Toons Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=ykuWVDaBQzc&amp;list=PLSdrWCmUIxDY"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="toons"
                id="friday-punk-art-toons-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=XAJQimF-i10&amp;list=PLSdrWCmUIxDY"
                  aria-label="Watch Friday Punk Art’s video on YouTube"
                >
                  <img
                    src="/assets/images/toons-XAJQimF-i10.jpg"
                    alt="Thumbnail for Friday Punk Art’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Friday Punk Art</h2>
                  <p className="artist-skill">Toons Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=XAJQimF-i10&amp;list=PLSdrWCmUIxDY"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="toons"
                id="anita-toons-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=C644hb96HXs&amp;list=PLSdrWCmUIxDY"
                  aria-label="Watch Anita’s video on YouTube"
                >
                  <img
                    src="/assets/images/toons-C644hb96HXs.jpg"
                    alt="Thumbnail for Anita’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Anita</h2>
                  <p className="artist-skill">Toons Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=C644hb96HXs&amp;list=PLSdrWCmUIxDY"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="toons"
                id="simona-candini-toons-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=EUuSZ1uII9U&amp;list=PLSdrWCmUIxDY"
                  aria-label="Watch Simona Candini’s video on YouTube"
                >
                  <img
                    src="/assets/images/toons-EUuSZ1uII9U.jpg"
                    alt="Thumbnail for Simona Candini’s YouTube video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Simona Candini</h2>
                  <p className="artist-skill">Toons Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=EUuSZ1uII9U&amp;list=PLSdrWCmUIxDY"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="sculpture"
                id="kim-sculpture-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=M0sl9tEMbDs&amp;list=PLFBpcYRUbdxA"
                  aria-label="Watch Kim’s sculpture video on YouTube"
                >
                  <img
                    src="/assets/images/sculpture-M0sl9tEMbDs.jpg"
                    alt="Thumbnail for Kim’s sculpture video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Kim</h2>
                  <p className="artist-skill">Sculpture Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=M0sl9tEMbDs&amp;list=PLFBpcYRUbdxA"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="sculpture"
                id="kyonam-sculpture-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=EsDVig_uOjI&amp;list=PLFBpcYRUbdxA"
                  aria-label="Watch Kyonam’s sculpture video on YouTube"
                >
                  <img
                    src="/assets/images/sculpture-EsDVig_uOjI.jpg"
                    alt="Thumbnail for Kyonam’s sculpture video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Kyonam</h2>
                  <p className="artist-skill">Sculpture Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=EsDVig_uOjI&amp;list=PLFBpcYRUbdxA"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="sculpture"
                id="anna-sculpture-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=8M1zpOQkz-I&amp;list=PLFBpcYRUbdxA"
                  aria-label="Watch Anna’s sculpture video on YouTube"
                >
                  <img
                    src="/assets/images/sculpture-8M1zpOQkz-I.jpg"
                    alt="Thumbnail for Anna’s sculpture video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Anna</h2>
                  <p className="artist-skill">Sculpture Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=8M1zpOQkz-I&amp;list=PLFBpcYRUbdxA"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="sculpture"
                id="legio-sculpture-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=SFYUTXUgssU&amp;list=PLFBpcYRUbdxA"
                  aria-label="Watch Legio’s sculpture video on YouTube"
                >
                  <img
                    src="/assets/images/sculpture-SFYUTXUgssU.jpg"
                    alt="Thumbnail for Legio’s sculpture video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Legio</h2>
                  <p className="artist-skill">Sculpture Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=SFYUTXUgssU&amp;list=PLFBpcYRUbdxA"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="sculpture"
                id="debbie-sculpture-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=I4IYgqiiV-0&amp;list=PLFBpcYRUbdxA"
                  aria-label="Watch Debbie’s sculpture video on YouTube"
                >
                  <img
                    src="/assets/images/sculpture-I4IYgqiiV-0.jpg"
                    alt="Thumbnail for Debbie’s sculpture video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Debbie</h2>
                  <p className="artist-skill">Sculpture Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=I4IYgqiiV-0&amp;list=PLFBpcYRUbdxA"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                className="artist-profile artist-profile-compact"
                data-category="sculpture"
                id="luis-corujo-sculpture-portfolio"
              >
                <a
                  href="https://www.youtube.com/watch?v=sp6bGRnzLqk&amp;list=PLFBpcYRUbdxA"
                  aria-label="Watch Luis Corujo’s sculpture video on YouTube"
                >
                  <img
                    src="/assets/images/sculpture-sp6bGRnzLqk.jpg"
                    alt="Thumbnail for Luis Corujo’s sculpture video"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                </a>
                <div className="artist-profile-content">
                  <h2>Luis Corujo</h2>
                  <p className="artist-skill">Sculpture Artist</p>
                  <a
                    className="artist-work"
                    href="https://www.youtube.com/watch?v=sp6bGRnzLqk&amp;list=PLFBpcYRUbdxA"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
              <article
                hidden
                data-category-only=""
                className="artist-profile"
                data-category="toy"
              >
                <img
                  src="/assets/images/collection-toy.jpg"
                  alt="Small terracotta toy from India"
                  width="800"
                  height="800"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <h2>Unidentified maker, India</h2>
                  <p className="artist-skill">Toy Design</p>
                  <p className="artist-artwork">
                    <cite>Terracotta toy</cite>, ca. 1st century BCE
                  </p>
                  <p>
                    The Met records this small terracotta object as a toy from
                    India. It measures just 6.4 centimetres at its largest
                    dimension.
                  </p>
                  <a
                    className="artist-work"
                    href="https://www.metmuseum.org/art/collection/search/38367"
                    aria-label="View Terracotta toy at The Met"
                  >
                    View Work
                  </a>
                </div>
              </article>
              <article
                hidden
                data-category-only=""
                className="artist-profile"
                data-category="figure"
              >
                <img
                  src="/assets/images/collection-degas.jpg"
                  alt="Three Dancers Preparing for Class by Edgar Degas"
                  width="800"
                  height="800"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <h2>Edgar Degas</h2>
                  <p className="artist-skill">Figure Studies</p>
                  <p className="artist-artwork">
                    <cite>Three Dancers Preparing for Class</cite>, after 1878
                  </p>
                  <p>
                    Degas studied dancers in rehearsal and reused individual
                    figure studies to build larger pastel compositions.
                  </p>
                  <a
                    className="artist-work"
                    href="https://www.metmuseum.org/art/collection/search/436163"
                    aria-label="View Three Dancers Preparing for Class at The Met"
                  >
                    View Work
                  </a>
                </div>
              </article>
              <article
                hidden
                data-category-only=""
                className="artist-profile"
                data-category="miniature"
              >
                <img
                  src="/assets/images/collection-hilliard.jpg"
                  alt="Portrait of a Woman by Nicholas Hilliard"
                  width="800"
                  height="800"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <h2>Nicholas Hilliard</h2>
                  <p className="artist-skill">Miniature Artist</p>
                  <p className="artist-artwork">
                    <cite>Portrait of a Woman</cite>, ca. 1590
                  </p>
                  <p>
                    The English miniaturist trained as a goldsmith. This
                    portrait on vellum is only 27 millimetres high.
                  </p>
                  <a
                    className="artist-work"
                    href="https://www.metmuseum.org/art/collection/search/436651"
                    aria-label="View Portrait of a Woman at The Met"
                  >
                    View Work
                  </a>
                </div>
              </article>
            </div>
            <div className="artists-actions">
              <a className="artist-work" href="/#submit">
                Submit Your Art
              </a>
              <a className="artist-work" href="/#showcase">
                Explore Creative Worlds
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <dialog id="artist-video-dialog" aria-labelledby="artist-video-title">
        <form method="dialog">
          <button className="close" aria-label="Close video">
            ×
          </button>
        </form>
        <h2 id="artist-video-title"></h2>
        <div id="artist-video-player"></div>
        <p id="artist-video-local-note" hidden>
          Run <strong>start-preview.cmd</strong> in the site folder, then{" "}
          <a
            className="artist-work"
            id="artist-video-preview-link"
            href="http://127.0.0.1:8765/artists.html"
          >
            open the web preview
          </a>{" "}
          to play the video.
        </p>
      </dialog>

      <Interactions />
    </>
  );
}

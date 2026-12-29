import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Interactions from "../../components/Interactions";
export const metadata = {
  title: "Monthly Blog | Think Art Press",
  description: "Read monthly ideas and discoveries from Think Art Press.",
};
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page="monthly-blog" />
      <main id="main">
        <section
          className="artist-directory blog-directory"
          aria-labelledby="blog-title"
        >
          <header className="directory-heading">
            <div className="wrap">
              <h1 id="blog-title">Monthly Blog</h1>
              <div
                className="artist-filters"
                role="group"
                aria-label="Filter blog posts by topic"
                data-filters=""
                hidden
              >
                <button type="button" data-filter="all" aria-pressed="true">
                  All
                </button>
                <button
                  type="button"
                  data-filter="art-news"
                  aria-pressed="false"
                >
                  Art News
                </button>
                <button
                  type="button"
                  data-filter="gaming-news"
                  aria-pressed="false"
                >
                  Gaming News
                </button>
                <button
                  type="button"
                  data-filter="art-as-therapy"
                  aria-pressed="false"
                >
                  Art as Therapy
                </button>
                <button
                  type="button"
                  data-filter="new-launches"
                  aria-pressed="false"
                >
                  New Launches
                </button>
                <button
                  type="button"
                  data-filter="art-projects"
                  aria-pressed="false"
                >
                  Art Projects
                </button>
                <button
                  type="button"
                  data-filter="technology"
                  aria-pressed="false"
                >
                  Technology
                </button>
                <button
                  type="button"
                  data-filter="current-affairs"
                  data-edition-title="World Politics"
                  aria-pressed="false"
                >
                  Current Affairs
                </button>
                <button type="button" data-filter="people" aria-pressed="false">
                  Who Is the Reason?
                </button>
                <button
                  type="button"
                  data-filter="inventions"
                  aria-pressed="false"
                >
                  Inventions
                </button>
                <button
                  type="button"
                  data-filter="universe"
                  aria-pressed="false"
                >
                  The Universe
                </button>
                <button type="button" data-filter="health" aria-pressed="false">
                  Health &amp; Fitness
                </button>
              </div>
            </div>
          </header>
          <div className="wrap directory-content">
            <h2 className="blog-heading">News, ideas, and discoveries</h2>
            <header className="news-masthead" hidden>
              <p>Think Art Press · Monthly Blog</p>
              <h2></h2>
              <time dateTime="2026-11-22">Sunday, 22 November 2026</time>
            </header>
            <p className="sr-only" role="status" data-filter-status=""></p>
            <div className="artist-grid">
              <article
                className="artist-profile blog-card editorial-card"
                data-category="new-launches art-news"
                id="the-broad-exhibition"
              >
                <figure className="editorial-photo">
                  <img
                    src="/assets/images/news-the-broad.jpg"
                    alt="The Broad’s exhibition artwork, with turquoise lettering over a black-and-white crowd scene"
                    width="1400"
                    height="805"
                    loading="lazy"
                  />
                  <figcaption>
                    Exhibition graphic from The Broad, featuring artwork by
                    Robert Longo
                  </figcaption>
                </figure>
                <div className="artist-profile-content">
                  <p className="artist-skill">
                    New Launches ·{" "}
                    <time dateTime="2026-11-21">21 November 2026</time>
                  </p>
                  <h3>The Broad opens a show about media and memory</h3>
                  <p>
                    The Los Angeles museum brings together six decades of work
                    in <cite>Has the myth been shattered</cite>.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only"> The Broad exhibition</span>
                    </summary>
                    <p>
                      The free exhibition opened on 21 November and runs through
                      4 April 2027. It includes works by Guadalupe Rosales and
                      Hank Willis Thomas alongside artists including Barbara
                      Kruger and Glenn Ligon. Many of the pieces respond to
                      print media and the stories it tells about history and
                      belonging.
                    </p>
                    <p>
                      <a
                        className="artist-skill"
                        href="https://www.thebroad.org/art/collection-exhibitions/has-myth-been-shattered"
                      >
                        Read The Broad’s exhibition guide
                      </a>
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card editorial-card"
                data-category="new-launches gaming-news"
                id="gta-vi-launch"
              >
                <figure className="editorial-photo">
                  <img
                    src="/assets/images/news-gta-vi-poster.jpg"
                    alt="Official Grand Theft Auto VI poster with the game logo surrounded by illustrated characters and Vice City scenes"
                    width="1600"
                    height="900"
                    loading="lazy"
                  />
                  <figcaption>
                    Official cover-art poster · Rockstar Games
                  </figcaption>
                </figure>
                <div className="artist-profile-content">
                  <p className="artist-skill">
                    New Launches ·{" "}
                    <time dateTime="2026-11-19">19 November 2026</time>
                  </p>
                  <h3>Grand Theft Auto VI launches on consoles</h3>
                  <p>
                    Rockstar released the game worldwide for PlayStation 5 and
                    Xbox Series X|S.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        Grand Theft Auto VI launch
                      </span>
                    </summary>
                    <p>
                      Rockstar’s launch page collects trailers and extended
                      footage of its fictional setting. The game contains mature
                      content, and the publisher lists content descriptors with
                      the release information.
                    </p>
                    <p>
                      <a
                        className="artist-skill"
                        href="https://www.rockstargames.com/VI/out-now"
                      >
                        Read Rockstar’s launch announcement
                      </a>{" "}
                      ·{" "}
                      <a
                        className="artist-skill"
                        href="https://www.rockstargames.com/VI/media/artwork-wallpapers"
                      >
                        View the official cover art
                      </a>
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card editorial-card"
                data-category="art-news"
                id="art-news-feature"
              >
                <figure className="editorial-photo">
                  <img
                    src="/assets/images/news-dakar.jpg"
                    alt="A textured view of the ground in Ismaïl Bahri’s Study (Marée du Sine)"
                    width="1400"
                    height="787"
                    loading="lazy"
                  />
                  <figcaption>
                    Still from <cite>Study (Marée du Sine)</cite>, 2026 · Ismaïl
                    Bahri
                  </figcaption>
                </figure>
                <div className="artist-profile-content">
                  <p className="artist-skill">
                    Art News ·{" "}
                    <time dateTime="2026-11-22">22 November 2026</time>
                  </p>
                  <h3>Dakar Biennale opens with a focus on fragility</h3>
                  <p>
                    A contemporary art exhibition in Senegal asks how
                    vulnerability can become a source of strength.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        Dakar Biennale opens with a focus on fragility
                      </span>
                    </summary>
                    <p>
                      The Biennale of Contemporary African Art opened in Dakar
                      on 20 November. Artistic director Morad Montazami chose
                      “(Anti)fragility” as the theme. Alongside the main
                      exhibition, the programme includes a section dedicated to
                      children, the Associated Press reports.
                    </p>
                    <p>
                      For your sketchbook, choose a material that tears or folds
                      easily. Make a small sculpture that uses that quality as
                      part of its design.
                    </p>
                    <p>
                      <a
                        className="artist-skill"
                        href="https://apnews.com/article/0138f4d0655fdd8e8efee6b849936b89"
                      >
                        Read the Associated Press report and see photos from
                        Dakar
                      </a>{" "}
                      ·{" "}
                      <a
                        className="artist-skill"
                        href="https://ismailbahri.com/news/dakar-biennale"
                      >
                        See the featured artwork on Ismaïl Bahri’s site
                      </a>
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card editorial-card"
                data-category="gaming-news"
                id="gaming-news-feature"
              >
                <figure className="editorial-photo">
                  <img
                    src="/assets/images/news-game-awards.jpg"
                    alt="A black-and-white screenshot from MOUSE: P.I. For Hire"
                    width="1400"
                    height="788"
                    loading="lazy"
                  />
                  <figcaption>
                    <cite>MOUSE: P.I. For Hire</cite>, a Best Art Direction
                    nominee · Nintendo’s game gallery
                  </figcaption>
                </figure>
                <div className="artist-profile-content">
                  <p className="artist-skill">
                    Gaming News ·{" "}
                    <time dateTime="2026-11-22">22 November 2026</time>
                  </p>
                  <h3>The Game Awards put art direction in the spotlight</h3>
                  <p>
                    The 2026 nominations give gamers a reason to look closely at
                    how game worlds are designed.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        The Game Awards put art direction in the spotlight
                      </span>
                    </summary>
                    <p>
                      The Game Awards will stream live on 10 December from Los
                      Angeles. Nintendo’s roundup lists{" "}
                      <cite>MOUSE: P.I. For Hire</cite> among the Best Art
                      Direction nominees.
                    </p>
                    <p>
                      Try a screenshot study while you play: sketch the biggest
                      shapes in one scene, then mark where the lighting guides
                      your eye. See whether you can tell where the game wants
                      you to go from the sketch alone.
                    </p>
                    <p>
                      <a
                        className="artist-skill"
                        href="https://www.nintendo.com/us/whatsnew/congrats-to-the-game-awards-2026-nominees/"
                      >
                        Read Nintendo’s nominations roundup
                      </a>{" "}
                      ·{" "}
                      <a
                        className="artist-skill"
                        href="https://thegameawards.com/faq"
                      >
                        Official event details
                      </a>
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card editorial-card"
                data-category="art-as-therapy"
                id="art-as-therapy-feature"
              >
                <figure className="editorial-photo">
                  <img
                    src="/assets/images/news-aata-full.jpg"
                    alt="Rooted and Rising, the American Art Therapy Association’s 57th Annual Conference graphic"
                    width="1354"
                    height="802"
                    loading="lazy"
                  />
                  <figcaption>
                    Official conference graphic · American Art Therapy
                    Association
                  </figcaption>
                </figure>
                <div className="artist-profile-content">
                  <p className="artist-skill">
                    Art as Therapy ·{" "}
                    <time dateTime="2026-11-22">22 November 2026</time>
                  </p>
                  <h3>Art therapists bring art-making and reflection online</h3>
                  <p>
                    The American Art Therapy Association’s November conference
                    covered ways practitioners use creative work in professional
                    settings.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        Art therapists bring art-making and reflection online
                      </span>
                    </summary>
                    <p>
                      The association’s virtual conference ran on 14–15
                      November. Its programme included a workshop that combined
                      guided discussion with making a small piece of art and
                      sharing reflections.
                    </p>
                    <p>
                      For a personal creative break, try making a five-minute
                      collage from scrap paper and give it a title. This
                      exercise is for creative reflection. Art therapy is a
                      professional practice led by a qualified therapist.
                    </p>
                    <p>
                      <a
                        className="artist-skill"
                        href="https://arttherapy.org/aata2026-virtual-conference-sessions/"
                      >
                        Read the AATA conference programme
                      </a>
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="news-report news-lead"
                data-category="current-affairs"
                id="politics-asia-pacific"
              >
                <p className="news-beat">Asia-Pacific · Trade</p>
                <h3>APEC leaders issue Shenzhen declaration</h3>
                <p>
                  Leaders from Asia-Pacific economies met in Shenzhen on 18–19
                  November. Their declaration sets out shared priorities for
                  trade, connectivity, and innovation.
                </p>
                <p>
                  APEC brings economies together to agree on common priorities.
                  The declaration sets a direction for cooperation, and later
                  decisions will show how members put it into practice.
                </p>
                <a href="https://www.apec.org/meeting-papers/leaders-declarations/2026/2026-apec-leaders-declaration">
                  APEC leaders’ declaration
                </a>
              </article>
              <article
                className="news-report"
                data-category="current-affairs"
                id="politics-climate-diplomacy"
              >
                <p className="news-beat">Türkiye · Climate diplomacy</p>
                <h3>Climate talks in Antalya run past their deadline</h3>
                <p>
                  COP31 negotiations continued past the planned 20 November
                  close. On 22 November, the Associated Press reported that the
                  latest draft omitted an explicit reference to fossil fuels.
                </p>
                <p>
                  A draft sets out proposed wording. The final decision depends
                  on what governments formally adopt.
                </p>
                <a href="https://apnews.com/article/f6e36c4caf13ec6fed57c9f077cbd067">
                  Associated Press reporting
                </a>
              </article>
              <article
                className="news-report"
                data-category="current-affairs"
                id="politics-europe"
              >
                <p className="news-beat">Europe · Diplomacy</p>
                <h3>EU and UK leaders meet in Brussels</h3>
                <p>
                  The European Union and United Kingdom held their second summit
                  in Brussels on 20 November. In a joint statement, leaders
                  reaffirmed their commitment to work together on European
                  security.
                </p>
                <a href="https://data.consilium.europa.eu/doc/document/ST-16174-2026-INIT/en/pdf">
                  EU–UK joint statement (PDF)
                </a>
              </article>
              <article
                className="news-report"
                data-category="current-affairs"
                id="politics-africa"
              >
                <p className="news-beat">Africa · Elections</p>
                <h3>African Union observers report on Cabo Verde’s election</h3>
                <p>
                  An African Union mission observed Cabo Verde’s 15 November
                  presidential election across all nine inhabited islands. Its
                  preliminary statement covers voting and counting as well as
                  the period before polling day.
                </p>
                <a href="https://peaceau.org/en/article/preliminary-statement-african-union-election-observation-mission-to-the-15-november-2026-presidential-election-in-the-republic-of-cabo-verde-praia-15-november-2026">
                  African Union preliminary statement
                </a>
              </article>
              <article
                className="news-report"
                data-category="current-affairs"
                id="politics-americas"
              >
                <p className="news-beat">Americas · Elections</p>
                <h3>Haiti’s election council reviews candidates</h3>
                <p>
                  Registration closed for presidential and parliamentary
                  candidates. Haiti’s provisional electoral council is reviewing
                  the applications and expects to publish its final list in
                  January, the Associated Press reported.
                </p>
                <a href="https://apnews.com/article/7fab49c6993714b99f496d0241d4180e">
                  Associated Press reporting
                </a>
              </article>
              <article
                className="artist-profile blog-card"
                data-category="current-affairs"
                id="world-childrens-day-2026"
              >
                <img
                  src="/assets/images/hero-options/young-artists.jpg"
                  alt="A child and a teen holding their artwork in a studio"
                  width="2172"
                  height="724"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <p className="artist-skill">
                    Current Affairs ·{" "}
                    <time dateTime="2026-11-22">22 November 2026</time>
                  </p>
                  <h3>
                    World Children’s Day: Draw a place where every child belongs
                  </h3>
                  <p>
                    Turn UNICEF’s 2026 theme into a drawing, a poster, or a
                    collaborative mural.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only"> World Children’s Day</span>
                    </summary>
                    <p>
                      World Children’s Day on 20 November marks the adoption of
                      the Convention on the Rights of the Child. UNICEF’s 2026
                      theme, “My day, my rights, my future,” invites us to
                      listen to children. Start with one question: what would
                      you change about a place you use every day so more
                      children feel welcome there?
                    </p>
                    <p>
                      <strong>Children:</strong> Draw a park, library, or
                      playground where everyone can join in. Circle one feature
                      you added and tell someone why you put it there.
                    </p>
                    <p>
                      <strong>Teens:</strong> Pick a real barrier in a public
                      space, such as a sign that’s hard to read. Draw a
                      before-and-after poster showing one practical change. Ask
                      a peer what your design misses.
                    </p>
                    <p>
                      <strong>Artists:</strong> Invite young collaborators to
                      sketch their own ideas on paper tiles for a temporary
                      mural. Let them choose the title and which tiles to share.
                      Ask each participant and their parent or guardian before
                      posting identifiable photos online.
                    </p>
                    <p>
                      <a
                        className="artist-skill"
                        href="https://www.unicef.org/parenting/world-childrens-day-toolkit"
                      >
                        Read UNICEF’s World Children’s Day toolkit
                      </a>
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card"
                data-category="art-projects"
                id="shape-safari"
              >
                <img
                  src="/assets/images/childrens-book.jpg"
                  alt="An illustrated child and fox in a forest"
                  width="1536"
                  height="1024"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <p className="artist-skill">Art Projects · Children</p>
                  <h3>Go on a shape safari</h3>
                  <p>
                    Find three shapes around you and turn them into an animal
                    from your imagination.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only"> Go on a shape safari</span>
                    </summary>
                    <p>
                      Grab paper and crayons. Look around for a circle, a
                      triangle, and a shape that’s harder to name. Draw them big
                      enough to build on. A circle could become a body, a
                      triangle could become a beak, and a squiggle could become
                      a tail.
                    </p>
                    <p>
                      Give your animal a home and one unusual talent. Then swap
                      drawings with a friend and see if they can spot the three
                      shapes you started with.
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card"
                data-category="art-projects"
                id="four-panel-comic"
              >
                <img
                  src="/assets/images/artist-comic.jpg"
                  alt="Black-and-white comic art of a masked adventurer"
                  width="627"
                  height="627"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <p className="artist-skill">Art Projects · Teens</p>
                  <h3>Draw a four-panel comic without words</h3>
                  <p>
                    Turn an ordinary moment into a tiny comic with a surprise
                    ending.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        Draw a four-panel comic without words
                      </span>
                    </summary>
                    <p>
                      Pick an ordinary problem, such as a missing sketchbook. In
                      panel one, show where it belongs. In panel two, show the
                      moment someone notices it is gone. In panel three, zoom in
                      on a clue. Use the last panel for the reveal.
                    </p>
                    <p>
                      Ask someone to read it without an explanation. If they
                      miss the clue, try moving it, drawing it larger, or
                      leaving more space around it.
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card"
                data-category="art-projects"
                id="portfolio-edit"
              >
                <img
                  src="/assets/images/hero-options/studio-portrait.jpg"
                  alt="An artist holding a finished abstract canvas in her studio"
                  width="2172"
                  height="724"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <p className="artist-skill">Art Projects · Artists</p>
                  <h3>Edit a five-piece portfolio</h3>
                  <p>
                    Build a focused set of work and write captions that tell
                    viewers what they’re seeing.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        Edit a five-piece portfolio
                      </span>
                    </summary>
                    <p>
                      Lay out ten pieces from the same period or project. Pick
                      five that share a question, subject, or technique. Start
                      with the piece that makes that connection clearest, then
                      arrange the rest so each adds something different.
                    </p>
                    <p>
                      Photograph each work in even light and write down its
                      title, medium, dimensions, and year. Add one sentence
                      about a choice you made in the work. Before sending the
                      portfolio, check that each image and caption are easy to
                      read on a phone.
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card"
                data-category="universe"
                id="blog-universe"
              >
                <img
                  src="/assets/images/blog-universe.jpg"
                  alt="A rust-red rocky landscape beneath a hazy sky"
                  width="619"
                  height="410"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <p className="artist-skill">The Universe</p>
                  <h3>What might Mars smell like?</h3>
                  <p>
                    A rust-coloured landscape is a starting point for imagining
                    another world.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        What might Mars smell like?
                      </span>
                    </summary>
                    <p>
                      If you were illustrating a visit to Mars, what clues could
                      you give a reader beyond colour? Start with three
                      possibilities: a dry, dusty texture, the scrape of boots
                      on stone, and the imagined scent of a jar of old coins.
                    </p>
                    <p>
                      The coin comparison is a creative prompt. For a second
                      sketch, remove the red and see how much of the setting you
                      can still communicate through shapes, texture, and light.
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card"
                data-category="technology"
                id="blog-technology"
              >
                <img
                  src="/assets/images/blog-technology.jpg"
                  alt="Powered wheelchair in an engineering studio"
                  width="619"
                  height="410"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <p className="artist-skill">Technology</p>
                  <h3>Designing a smarter wheelchair</h3>
                  <p>
                    A design exercise in giving riders more control over how
                    they get around.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        Designing a smarter wheelchair
                      </span>
                    </summary>
                    <p>
                      Imagine a chair that can help with a tight doorway when
                      the rider asks. Start with three questions: how does the
                      rider ask for help, how do they know what the chair is
                      doing, and how do they stop it?
                    </p>
                    <p>
                      Draw a simple control panel and ask a wheelchair user what
                      you missed before refining the idea. A paper prototype
                      gives people something concrete to react to before any
                      engineering begins.
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card"
                data-category="current-affairs"
                id="blog-current-affairs"
              >
                <img
                  src="/assets/images/blog-current-affairs.jpg"
                  alt="Paper boats floating on calm water"
                  width="619"
                  height="410"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <p className="artist-skill">Current Affairs</p>
                  <h3>Explaining peace talks with paper boats</h3>
                  <p>
                    A visual storytelling exercise for making a complicated
                    headline easier to discuss.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        Explaining peace talks with paper boats
                      </span>
                    </summary>
                    <p>
                      Fold two paper boats and set them apart on a sheet of blue
                      paper. Label what each party wants in your example. Add a
                      third marker where their interests overlap.
                    </p>
                    <p>
                      Draw arrows for proposed steps and leave a blank space for
                      unanswered questions. If you apply this exercise to a real
                      news story, check who is involved and distinguish
                      proposals from agreements.
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card"
                data-category="inventions"
                id="blog-inventions"
              >
                <img
                  src="/assets/images/blog-inventions.jpg"
                  alt="Potted plant beside a simple drip-watering setup"
                  width="619"
                  height="410"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <p className="artist-skill">Inventions</p>
                  <h3>A backpack that waters my plants</h3>
                  <p>
                    Sketch a portable watering kit from objects you already
                    have.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        A backpack that waters my plants
                      </span>
                    </summary>
                    <p>
                      Start with a small bottle and draw how water could travel
                      from it to a plant. Sketch one way to control the flow and
                      another to keep the bottle upright.
                    </p>
                    <p>
                      Try the idea on a table first. Measure how much water
                      comes out over a few minutes and mark what you would
                      change before making a wearable version.
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card"
                data-category="health"
                id="blog-health"
              >
                <img
                  src="/assets/images/blog-health.jpg"
                  alt="Water bottle and paintbrushes on an artist’s workbench"
                  width="619"
                  height="410"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <p className="artist-skill">Health &amp; Fitness</p>
                  <h3>Make room for a studio break</h3>
                  <p>
                    Give a long creative session a rhythm you can return to.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        Make room for a studio break
                      </span>
                    </summary>
                    <p>
                      Before you start, choose a natural stopping point: the end
                      of a sketch, a drying layer, or a finished panel. Leave
                      your water within reach and use that pause to walk around
                      or look away from your work.
                    </p>
                    <p>
                      On your next session, try a different stopping point and
                      see which rhythm makes it easiest to pick up where you
                      left off.
                    </p>
                  </details>
                </div>
              </article>
              <article
                className="artist-profile blog-card"
                data-category="people"
                id="blog-people"
              >
                <img
                  src="/assets/images/blog-people.jpg"
                  alt="Metal movable type beside an ink roller at a printing press"
                  width="619"
                  height="410"
                  loading="lazy"
                />
                <div className="artist-profile-content">
                  <p className="artist-skill">Who Is the Reason?</p>
                  <h3>Who helps a page reach its readers?</h3>
                  <p>
                    Follow a printed page back through the people who make it
                    possible.
                  </p>
                  <details className="blog-story">
                    <summary>
                      Read article
                      <span className="sr-only">
                        {" "}
                        Who helps a page reach its readers?
                      </span>
                    </summary>
                    <p>
                      Pick a printed page you like and find its credits. The
                      illustrator may be easy to spot, but look for the editor,
                      designer, printer, or other collaborators who helped bring
                      it together.
                    </p>
                    <p>
                      Choose one role and imagine the decisions that person
                      made. Write a sentence about how their work shaped what
                      you see.
                    </p>
                  </details>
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

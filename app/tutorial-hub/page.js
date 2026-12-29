import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Interactions from "../../components/Interactions";
export const metadata = {
  title: "Tutorial Hub | Think Art Press",
  description:
    "Learn sketching, watercolor and clay sculpture with step-by-step art tutorials from Think Art Press.",
};
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page="tutorial-hub" />
      <main id="main">
        <section
          className="tutorial-hub section-padding"
          aria-labelledby="tutorial-title"
        >
          <div className="wrap">
            <header className="section-intro">
              <h1 id="tutorial-title">Tutorial Hub</h1>
              <p>
                Learn by making. Pick a project and follow the steps at your own
                pace.
              </p>
            </header>
            <div className="tutorial-grid">
              <article className="tutorial">
                <img
                  src="/assets/images/hero-options/artwork-closeup.jpg"
                  alt=""
                />
                <div className="tutorial-body">
                  <h2>Sketch a simple still life</h2>
                  <p>
                    Practice proportions and shading with an object from home.
                  </p>
                  <details>
                    <summary>View sketching steps</summary>
                    <p>
                      <strong>Materials</strong> · Pencil, paper, eraser and a
                      cup or piece of fruit
                    </p>
                    <ol>
                      <li>
                        Put the object on a table near a window or lamp so one
                        side is brighter.
                      </li>
                      <li>
                        Lightly sketch its largest shapes. Compare the height
                        and width before adding details.
                      </li>
                      <li>
                        Mark the shadows on the object and on the table. Shade
                        lightly, then build up the darkest areas in layers.
                      </li>
                    </ol>
                  </details>
                </div>
              </article>
              <article className="tutorial">
                <img src="/assets/images/watercolor.jpg" alt="" />
                <div className="tutorial-body">
                  <h2>Paint a watercolor gradient</h2>
                  <p>Blend one color from dark to light in a single wash.</p>
                  <details>
                    <summary>View watercolor steps</summary>
                    <p>
                      <strong>Materials</strong> · Watercolor paper, one paint
                      color, a brush and clean water
                    </p>
                    <ol>
                      <li>
                        Mix a small puddle of paint and water. Tilt your paper
                        slightly and paint a horizontal stripe near the top.
                      </li>
                      <li>
                        Add clean water to the mix, then paint the next stripe
                        so it touches the wet edge of the first stripe.
                      </li>
                      <li>
                        Repeat with more water each time. Lay the paper flat
                        once the gradient is finished and let it dry.
                      </li>
                    </ol>
                  </details>
                </div>
              </article>
              <article className="tutorial">
                <img src="/assets/images/sculpture.jpg" alt="" />
                <div className="tutorial-body">
                  <h2>Shape a clay pinch pot</h2>
                  <p>
                    Turn a ball of clay into a small dish for rings or
                    keepsakes.
                  </p>
                  <details>
                    <summary>View sculpture steps</summary>
                    <p>
                      <strong>Materials</strong> · Air-dry clay and a smooth
                      work surface
                    </p>
                    <ol>
                      <li>
                        Roll a ball of clay between your palms. Press your thumb
                        into the center, leaving enough clay at the bottom to
                        support the pot.
                      </li>
                      <li>
                        Rotate the clay as you pinch between your thumb and
                        fingers. Work around the pot to keep the walls even.
                      </li>
                      <li>
                        Tap the base gently onto the work surface to flatten it,
                        then let the pot dry according to the clay instructions.
                      </li>
                    </ol>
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

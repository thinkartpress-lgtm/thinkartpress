import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Interactions from "../../components/Interactions";
export const metadata = {
  title: "Karma Canvas | Think Art Press",
  description: "Read the Karma Canvas edition of Think Art Press.",
};
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page="karma-canvas" />
      <main id="main">
        <section
          className="wellness section-padding"
          id="wellness"
          aria-labelledby="wellness-title"
        >
          <div className="wrap">
            <div className="section-intro">
              <h1 id="wellness-title">Karma Canvas</h1>
              <a
                className="button outline"
                href="/assets/documents/karma-canvas.pdf"
              >
                Open PDF (36 MB)
              </a>
            </div>
            <iframe
              className="karma-reader"
              src="/assets/documents/karma-canvas.pdf"
              title="Karma Canvas PDF reader"
              loading="lazy"
            ></iframe>
            <a
              className="karma-cover"
              href="/assets/documents/karma-canvas.pdf"
              aria-label="Open the Karma Canvas PDF"
            >
              <img
                src="/assets/images/karma-canvas-cover.jpg"
                alt="Karma Canvas cover featuring the words Art is My Voice"
                width="646"
                height="860"
                loading="lazy"
              />
            </a>
          </div>
        </section>
      </main>
      <Footer />

      <Interactions />
    </>
  );
}

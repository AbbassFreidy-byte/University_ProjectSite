import campus from "../assets/campus.jpg";
import "./styles/Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <p className="hero__eyebrow">UNDERGRADUATE + GRADUATE STUDY</p>

        <div className="hero__top">
          <h1 className="hero__title">
            Study what <span>moves you.</span>
          </h1>

          <div className="hero__intro">
            <p>
              Build something in the lab, test an idea in the studio, or take
              your first class in a subject you’ve never tried.
            </p>
            <a href="#academics" className="hero__button">
              Explore degrees
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M1 9 9 1M2 1h7v7" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </a>
          </div>
        </div>

        <figure className="hero__figure">
          <img src={campus} alt="Students walking across the Meridian campus" />
          <figcaption>
            <span>THE MERIDIAN CAMPUS</span>
            <span>01 / CAMPUS VIEW</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

import "./styles/Admissions.css";

function Arrow() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M1 9 9 1M2 1h7v7" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function Admissions() {
  return (
    <section className="admissions" id="admissions">
      <div className="admissions__inner">
        <div>
          <p className="admissions__eyebrow">03 / ADMISSIONS</p>
          <h2>
            Start your <br />
            application.
          </h2>
        </div>

        <div className="admissions__side">
          <p>
            Check what you’ll need to apply and see what funding is available
            before you submit.
          </p>
          <div className="admissions__buttons">
            <a href="#apply" className="admissions__button admissions__button--solid">
              How to apply <Arrow />
            </a>
            <a href="#funding" className="admissions__button">
              Funding options <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

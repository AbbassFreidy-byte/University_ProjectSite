import { Link } from "react-router-dom";
import "./styles/Pages.css";

// Sample content: replace with real rules and dates
const pages = {
  apply: {
    title: "How to apply",
    intro: "Four steps from choosing a program to hearing back.",
    sections: [
      ["1. Choose a program", ["Compare programs and check the entry requirements for your degree level."]],
      ["2. Prepare your documents", ["A copy of your ID or passport", "Official transcripts and certificates", "A recent photo"]],
      ["3. Submit your application", ["Create an account, fill in the form and attach your documents."]],
      ["4. Wait for a decision", ["The admissions office reviews your file and contacts you by email."]],
    ],
    action: ["Create an account", "/signup"],
  },
  funding: {
    title: "Funding options",
    intro: "Ways to help cover the cost of your studies.",
    sections: [
      ["Merit scholarships", ["For applicants and students with strong grades. Renewal depends on keeping your average up."]],
      ["Financial aid", ["Support based on family circumstances. You’ll be asked for supporting documents."]],
      ["Payment plans", ["Split each semester’s tuition into smaller installments."]],
    ],
    action: ["Ask about funding", "/contact"],
  },
  undergraduate: {
    title: "Undergraduate study",
    intro: "Start a bachelor’s degree and find the subject that suits you.",
    sections: [
      ["Length", ["Usually three to four years of full-time study."]],
      ["Requirements", ["A high school certificate or equivalent", "Transcripts from your last school years"]],
      ["What to expect", ["General courses first, then more courses in your major, ending with a project or internship."]],
    ],
    action: ["Explore programs", "/programs"],
  },
  graduate: {
    title: "Graduate study",
    intro: "Go deeper with a master’s degree.",
    sections: [
      ["Length", ["Usually one to two years."]],
      ["Requirements", ["A bachelor’s degree in a related field", "Transcripts", "A short statement of purpose"]],
      ["What to expect", ["Advanced courses followed by a thesis or applied project."]],
    ],
    action: ["Explore programs", "/programs"],
  },
  transfer: {
    title: "Transfer students",
    intro: "Bring the credits you’ve already earned.",
    sections: [
      ["Which credits count", ["Passed courses that match a Meridian course may be accepted after review."]],
      ["What to send", ["Official transcripts", "Course descriptions or syllabi"]],
    ],
    action: ["Ask about your credits", "/contact"],
  },
  privacy: {
    title: "Privacy",
    intro: "How this website handles your information.",
    sections: [
      ["What we collect", ["The details you enter into our forms, such as your name and email."]],
      ["How we use it", ["To manage your account, answer questions and process your application."]],
      ["Your choices", ["You can ask to see, correct or delete your information."]],
    ],
    action: ["Contact us", "/contact"],
  },
  accessibility: {
    title: "Accessibility",
    intro: "We want everyone to be able to use this website.",
    sections: [
      ["Our goal", ["Readable text, clear contrast, keyboard access and descriptions for images."]],
      ["Report a problem", ["Tell us which page it was and what didn’t work."]],
    ],
    action: ["Report a problem", "/contact"],
  },
};

export default function InfoPage({ page }) {
  const { title, intro, sections, action } = pages[page];

  return (
    <div className="page">
      <header className="page__head">
        <div className="page__wrap">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </header>

      <div className="page__wrap">
        {sections.map(([heading, items]) => (
          <section key={heading} className="page__row">
            <h2>{heading}</h2>
            <ul className="page__list">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}
        <Link to={action[1]} className="page__button">{action[0]}</Link>
      </div>
    </div>
  );
}

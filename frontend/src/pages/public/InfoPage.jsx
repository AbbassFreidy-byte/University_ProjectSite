import { Link } from "react-router-dom";
import "./styles/Pages.css";

const pages = {
  apply: {
    title: "How to apply",
    sections: [["1. Choose a program", "Find the degree that fits you."], ["2. Prepare documents", "ID, transcripts and a photo."], ["3. Send your application", "Submit it before the deadline."]],
  },
  funding: {
    title: "Funding options",
    sections: [["Scholarships", "For students with high grades."], ["Financial aid", "Help based on your need."], ["Payment plans", "Pay tuition in parts."]],
  },
  undergraduate: {
    title: "Undergraduate",
    sections: [["Bachelor’s degrees", "Usually 3 to 4 years of study."], ["Requirements", "A high school certificate."]],
  },
  graduate: {
    title: "Graduate",
    sections: [["Advanced degrees", "Master’s programs in several fields."], ["Requirements", "A bachelor’s degree."]],
  },
  transfer: {
    title: "Transfer",
    sections: [["Your credits", "Passed courses may count here."], ["What to send", "Transcripts and course descriptions."]],
  },
  privacy: {
    title: "Privacy",
    sections: [["What we collect", "Only the details you type into our forms."], ["How we use it", "To answer you and handle your application."], ["Your choice", "You can ask us to delete your data."]],
  },
  accessibility: {
    title: "Accessibility",
    sections: [["Our goal", "A website that everyone can use."], ["Need help?", "Contact us if something is hard to use."]],
  },
};

export default function InfoPage({ page }) {
  const { title, sections } = pages[page];

  return (
    <div className="page">
      <Link to="/">Back to home</Link>
      <h1>{title}</h1>
      {sections.map(([heading, text]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
      <Link to="/contact" className="page-button">Ask us a question</Link>
    </div>
  );
}
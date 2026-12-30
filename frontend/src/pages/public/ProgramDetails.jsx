import { Link, useParams } from "react-router-dom";
import "./styles/Programs.css";

// sample text, replace with your real info
const details = {
  "computer-science": {
    name: "Computer Science",
    about: "Learn programming, databases and software design.",
    courses: ["Programming I", "Data Structures", "Databases"],
  },
  "data-science": {
    name: "Data Science",
    about: "Learn how to study data and find useful answers.",
    courses: ["Statistics", "Python", "Machine Learning"],
  },
  "civil-engineering": { name: "Civil Engineering", about: "Learn to design roads and buildings.", courses: ["Statics", "Materials"] },
  "management": { name: "Management", about: "Learn to lead teams.", courses: ["Leadership", "Marketing"] },
  "finance": { name: "Finance", about: "Learn about money.", courses: ["Accounting", "Economics"] },
  "entrepreneurship": { name: "Entrepreneurship", about: "Learn to start a business.", courses: ["Business Planning", "Innovation"] },
  "visual-communication": { name: "Visual Communication", about: "Learn to share ideas with design.", courses: ["Typography", "Graphic Design"] },
  "languages": { name: "Languages", about: "Improve how you communicate.", courses: ["Linguistics", "Translation"] },
  "media-studies": { name: "Media Studies", about: "Learn how media works.", courses: ["Journalism", "Digital Media"] },
  "biology": { name: "Biology", about: "Study living things.", courses: ["Cell Biology", "Genetics"] },
  "public-health": { name: "Public Health", about: "Help keep communities healthy.", courses: ["Epidemiology", "Health Policy"] },
  "nutrition": { name: "Nutrition", about: "Learn about food and health.", courses: ["Human Nutrition", "Food Science"] },
  "teaching": { name: "Teaching", about: "Learn to teach well.", courses: ["Teaching Methods", "Classroom Management"] },
  "psychology": { name: "Psychology", about: "Study the mind and behavior.", courses: ["Intro to Psychology", "Child Development"] },
  "social-research": { name: "Social Research", about: "Study how society works.", courses: ["Research Methods", "Statistics"] },
};

export default function ProgramDetails() {
  const { id } = useParams();
  const program = details[id];

  return (
    <div className="programs">
      <Link to="/programs" className="programs-back">Back to programs</Link>

      {program ? (
        <>
          <h1>{program.name}</h1>
          <p>{program.about}</p>
          <h2>Courses</h2>
          <ul>
            {program.courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </>
      ) : (
        <h1>Details coming soon</h1>
      )}
    </div>
  );
}
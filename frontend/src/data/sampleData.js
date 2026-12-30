// Sample student data: replace with backend data later
export const student = {
  name: "Sara Haddad", id: "20261042", major: "Computer Science",
  year: "Year 2", email: "sara.haddad@example.com",
};

export const courses = [
  { code: "CS101", name: "Programming I", teacher: "Dr. Haddad", credits: 3, progress: 70,
    next: "Lab 5: arrays", scores: { quiz: 85, assignments: 90, midterm: 82, final: 90 } },
  { code: "CS210", name: "Data Structures", teacher: "Dr. Khalil", credits: 3, progress: 45,
    next: "Assignment 3: linked lists", scores: { quiz: 72, assignments: 80, midterm: 75, final: 80 } },
  { code: "CS230", name: "Databases", teacher: "Dr. Nassar", credits: 3, progress: 90,
    next: "Project: schema design", scores: { quiz: 92, assignments: 94, midterm: 88, final: 91 } },
];

export const schedule = [
  { day: "Monday", start: "09:00", end: "10:15", code: "CS101", type: "Lecture", room: "A101" },
  { day: "Tuesday", start: "11:00", end: "12:15", code: "CS210", type: "Lecture", room: "B204" },
  { day: "Wednesday", start: "09:00", end: "10:45", code: "CS101", type: "Lab", room: "Lab 2" },
  { day: "Thursday", start: "14:00", end: "15:15", code: "CS210", type: "Lecture", room: "B204" },
  { day: "Friday", start: "10:00", end: "12:30", code: "CS230", type: "Lecture", room: "C12" },
];

export const announcements = [
  ["Library hours", "The library stays open later during exam weeks."],
  ["Course registration", "Check with your advisor before choosing next semester’s courses."],
];

export const deadlines = [
  ["CS101", "Lab 5: arrays", "Jan 8"],
  ["CS210", "Assignment 3", "Jan 12"],
  ["CS230", "Schema design", "Jan 15"],
];

export const courseName = (code) => courses.find((c) => c.code === code)?.name;

// Weights: quizzes 15%, assignments 15%, midterm 30%, final 40%
export const total = ({ quiz, assignments, midterm, final }) =>
  Math.round(quiz * 0.15 + assignments * 0.15 + midterm * 0.3 + final * 0.4);

export const grade = (score) =>
  score >= 90 ? ["A", 4] : score >= 80 ? ["B", 3] : score >= 70 ? ["C", 2] : score >= 60 ? ["D", 1] : ["F", 0];

export const gpa = (
  courses.reduce((sum, c) => sum + grade(total(c.scores))[1] * c.credits, 0) /
  courses.reduce((sum, c) => sum + c.credits, 0)
).toFixed(2);

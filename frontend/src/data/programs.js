// Sample content: Meridian is a made-up university, so edit freely
const p = (name, about, courses) => ({
  id: name.toLowerCase().replaceAll(" ", "-"),
  name,
  about,
  courses,
});

export const fields = [
  { name: "Engineering & technology", programs: [
    p("Computer Science", "Design and build software, from algorithms to full web applications.", ["Programming I", "Data Structures", "Databases", "Web Programming"]),
    p("Data Science", "Turn raw data into clear answers using statistics and code.", ["Statistics", "Python", "Data Visualization", "Machine Learning"]),
    p("Civil Engineering", "Plan and design the roads, bridges and buildings communities rely on.", ["Statics", "Materials", "Structural Analysis", "Surveying"]),
  ] },
  { name: "Business & economics", programs: [
    p("Management", "Learn how to lead teams, plan projects and run organizations.", ["Leadership", "Marketing", "Operations", "Organizational Behavior"]),
    p("Finance", "Study how people and companies invest, borrow and manage risk.", ["Accounting", "Economics", "Corporate Finance", "Investments"]),
    p("Entrepreneurship", "Take an idea from a first sketch to a working business plan.", ["Innovation", "Business Planning", "Startup Finance", "Sales"]),
  ] },
  { name: "Arts, design & humanities", programs: [
    p("Visual Communication", "Communicate ideas through type, image and motion.", ["Typography", "Graphic Design", "Photography", "Motion Design"]),
    p("Languages", "Build fluency and understand how language shapes meaning.", ["Linguistics", "Translation", "Academic Writing", "Intercultural Studies"]),
    p("Media Studies", "Examine and create the media that informs public life.", ["Journalism", "Digital Media", "Media Ethics", "Video Production"]),
  ] },
  { name: "Health & life sciences", programs: [
    p("Biology", "Explore living systems in the classroom and the lab.", ["Cell Biology", "Genetics", "Ecology", "Microbiology"]),
    p("Public Health", "Study how to prevent disease and keep communities healthy.", ["Epidemiology", "Biostatistics", "Health Policy", "Environmental Health"]),
    p("Nutrition", "Learn how food affects health across a lifetime.", ["Human Nutrition", "Food Science", "Biochemistry", "Community Nutrition"]),
  ] },
  { name: "Education & social sciences", programs: [
    p("Teaching", "Prepare to plan lessons and support every learner.", ["Teaching Methods", "Classroom Management", "Assessment", "Educational Psychology"]),
    p("Psychology", "Study the mind and behavior through research and practice.", ["Intro to Psychology", "Child Development", "Research Methods", "Cognition"]),
    p("Social Research", "Investigate how societies work using real evidence.", ["Research Methods", "Statistics", "Sociology", "Fieldwork"]),
  ] },
];

CREATE DATABASE IF NOT EXISTS university;
USE university;
CREATE TABLE IF NOT EXISTS classes (code VARCHAR(10) PRIMARY KEY, name VARCHAR(100) NOT NULL, time VARCHAR(30) NOT NULL);
CREATE TABLE IF NOT EXISTS students (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL);
CREATE TABLE IF NOT EXISTS enrollments (
  student_id INT NOT NULL,
  class_code VARCHAR(10) NOT NULL,
  grade INT NULL,
  PRIMARY KEY (student_id, class_code),
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (class_code) REFERENCES classes(code)
);
INSERT IGNORE INTO classes VALUES ('CS101','Programming I','Mon 09:00'), ('CS201','Data Structures','Tue 11:00'), ('CS305','Databases','Thu 14:00');
INSERT IGNORE INTO students VALUES (1,'Sara Haddad'), (2,'Omar Khalil'), (3,'Lina Nassar');
INSERT IGNORE INTO enrollments (student_id, class_code) VALUES (1,'CS101'),(2,'CS101'),(3,'CS101'),(1,'CS201'),(2,'CS201'),(3,'CS305');
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  role ENUM('student','instructor','admin') NOT NULL DEFAULT 'student'
);
-- Major and admission decision (also upgrades an existing users table)
ALTER TABLE users ADD COLUMN IF NOT EXISTS major VARCHAR(100) NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS status ENUM('Pending','Accepted','Rejected') NOT NULL DEFAULT 'Pending';
ALTER TABLE users ADD COLUMN IF NOT EXISTS cleared BOOLEAN NOT NULL DEFAULT FALSE;
UPDATE users SET status = 'Accepted' WHERE role = 'admin';
CREATE TABLE IF NOT EXISTS courses (code VARCHAR(10) PRIMARY KEY, name VARCHAR(100) NOT NULL, major VARCHAR(100) NOT NULL, credits INT NOT NULL);
CREATE TABLE IF NOT EXISTS grades (
  student_id INT NOT NULL, course_code VARCHAR(10) NOT NULL,
  exam ENUM('Quiz','Assignment','Midterm','Final') NOT NULL, score INT NOT NULL,
  PRIMARY KEY (student_id, course_code, exam),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_code) REFERENCES courses(code)
);
INSERT IGNORE INTO courses VALUES
('CS101','Programming I','Computer Science',3),
('CS102','Data Structures','Computer Science',3),
('CS103','Databases','Computer Science',3),
('CS104','Web Programming','Computer Science',3),
('DS101','Statistics','Data Science',3),
('DS102','Python','Data Science',3),
('DS103','Data Visualization','Data Science',3),
('DS104','Machine Learning','Data Science',3),
('CE101','Statics','Civil Engineering',3),
('CE102','Materials','Civil Engineering',3),
('CE103','Structural Analysis','Civil Engineering',3),
('CE104','Surveying','Civil Engineering',3),
('MAN101','Leadership','Management',3),
('MAN102','Marketing','Management',3),
('MAN103','Operations','Management',3),
('MAN104','Organizational Behavior','Management',3),
('FIN101','Accounting','Finance',3),
('FIN102','Economics','Finance',3),
('FIN103','Corporate Finance','Finance',3),
('FIN104','Investments','Finance',3),
('ENT101','Innovation','Entrepreneurship',3),
('ENT102','Business Planning','Entrepreneurship',3),
('ENT103','Startup Finance','Entrepreneurship',3),
('ENT104','Sales','Entrepreneurship',3),
('VC101','Typography','Visual Communication',3),
('VC102','Graphic Design','Visual Communication',3),
('VC103','Photography','Visual Communication',3),
('VC104','Motion Design','Visual Communication',3),
('LAN101','Linguistics','Languages',3),
('LAN102','Translation','Languages',3),
('LAN103','Academic Writing','Languages',3),
('LAN104','Intercultural Studies','Languages',3),
('MS101','Journalism','Media Studies',3),
('MS102','Digital Media','Media Studies',3),
('MS103','Media Ethics','Media Studies',3),
('MS104','Video Production','Media Studies',3),
('BIO101','Cell Biology','Biology',3),
('BIO102','Genetics','Biology',3),
('BIO103','Ecology','Biology',3),
('BIO104','Microbiology','Biology',3),
('PH101','Epidemiology','Public Health',3),
('PH102','Biostatistics','Public Health',3),
('PH103','Health Policy','Public Health',3),
('PH104','Environmental Health','Public Health',3),
('NUT101','Human Nutrition','Nutrition',3),
('NUT102','Food Science','Nutrition',3),
('NUT103','Biochemistry','Nutrition',3),
('NUT104','Community Nutrition','Nutrition',3),
('TEA101','Teaching Methods','Teaching',3),
('TEA102','Classroom Management','Teaching',3),
('TEA103','Assessment','Teaching',3),
('TEA104','Educational Psychology','Teaching',3),
('PSY101','Intro to Psychology','Psychology',3),
('PSY102','Child Development','Psychology',3),
('PSY103','Research Methods','Psychology',3),
('PSY104','Cognition','Psychology',3),
('SR101','Research Methods','Social Research',3),
('SR102','Statistics','Social Research',3),
('SR103','Sociology','Social Research',3),
('SR104','Fieldwork','Social Research',3);
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP;
CREATE TABLE IF NOT EXISTS schedule (
  course_code VARCHAR(10) PRIMARY KEY, day VARCHAR(10) NOT NULL, start TIME NOT NULL, end TIME NOT NULL,
  FOREIGN KEY (course_code) REFERENCES courses(code) ON DELETE CASCADE
);
INSERT IGNORE INTO schedule
  SELECT code,
    CASE RIGHT(code,1) WHEN '3' THEN 'Tuesday' WHEN '4' THEN 'Wednesday' ELSE 'Monday' END,
    CASE RIGHT(code,1) WHEN '3' THEN '11:00' WHEN '4' THEN '14:00' ELSE '09:00' END,
    CASE RIGHT(code,1) WHEN '3' THEN '12:15' WHEN '4' THEN '15:15' ELSE '10:15' END
  FROM courses;
CREATE TABLE IF NOT EXISTS registrations (
  student_id INT NOT NULL, course_code VARCHAR(10) NOT NULL, PRIMARY KEY (student_id, course_code),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_code) REFERENCES courses(code)
);
CREATE TABLE IF NOT EXISTS documents (
  id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, kind VARCHAR(30) NOT NULL,
  file VARCHAR(64) NOT NULL, type VARCHAR(40) NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
-- Two language electives, two sections per course, semester results
INSERT IGNORE INTO courses VALUES ('LANG101','English Communication','Languages',3), ('LANG102','French Language','Languages',3);
INSERT IGNORE INTO schedule VALUES ('LANG101','Tuesday','14:00','15:15'), ('LANG102','Wednesday','11:00','12:15');
CREATE TABLE IF NOT EXISTS sections (
  course_code VARCHAR(10) NOT NULL, section INT NOT NULL, day VARCHAR(10) NOT NULL, start TIME NOT NULL, end TIME NOT NULL,
  PRIMARY KEY (course_code, section), FOREIGN KEY (course_code) REFERENCES courses(code) ON DELETE CASCADE
);
INSERT IGNORE INTO sections (course_code, section, day, start, end)
  SELECT * FROM (
    SELECT course_code, 1, day, start, end FROM schedule
    UNION ALL
    SELECT course_code, 2,
      IF(RIGHT(course_code,1) IN ('1','2'), 'Thursday', 'Friday'),
      IF(RIGHT(course_code,1) IN ('1','3'), '09:00', '11:00'),
      IF(RIGHT(course_code,1) IN ('1','3'), '10:15', '12:15') FROM schedule
  ) AS seed
  WHERE course_code NOT IN (SELECT course_code FROM sections);
ALTER TABLE sections ADD COLUMN IF NOT EXISTS instructor_id INT NULL;
ALTER TABLE registrations ADD COLUMN IF NOT EXISTS section INT NOT NULL DEFAULT 1;
CREATE TABLE IF NOT EXISTS results (
  student_id INT NOT NULL, course_code VARCHAR(10) NOT NULL, total INT NOT NULL,
  PRIMARY KEY (student_id, course_code),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_code) REFERENCES courses(code)
);

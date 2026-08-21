-- Seed data for Sudhir Tiwari's portfolio.
-- All statements are guarded with NOT EXISTS so this file is safe to run
-- on every application restart (spring.sql.init.mode=always) without
-- creating duplicate rows.

-- ==============================
-- Projects
-- ==============================
INSERT INTO project (name, description, problem_solved, technologies, github_url, live_demo_url, display_order, created_at, updated_at)
SELECT 'Agriculture Full-Stack Platform',
       'A full-stack agriculture platform designed to connect agriculture-related users through a digital platform. It provides role-based access and functionality for managing agricultural information and workflows through a React frontend and Spring Boot backend.',
       'Digitizes agriculture-related workflows by providing a centralized web application for managing users, agricultural information, crop and land data, market-related information, and role-specific operations.',
       'React.js,Java,Spring Boot,Spring MVC,Spring Security,MySQL,REST APIs,JWT,Axios',
       'https://github.com/SudhirTiwari62600/Agriculture-Java-Full-Stack',
       NULL, 1, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM project WHERE name = 'Agriculture Full-Stack Platform');

INSERT INTO project (name, description, problem_solved, technologies, github_url, live_demo_url, display_order, created_at, updated_at)
SELECT 'Quiz Application',
       'A full-stack quiz application that provides an interactive platform for users to participate in programming-related quizzes, while the Spring Boot backend manages quiz data, questions, authentication, and application workflows.',
       'Provides a centralized digital platform for conducting and managing quizzes instead of relying on manual quiz processes.',
       'React.js,Java,Spring Boot,Spring MVC,Spring Data JPA,Spring Security,MySQL,REST APIs,JWT',
       'https://github.com/SudhirTiwari62600/quiz-app',
       NULL, 2, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM project WHERE name = 'Quiz Application');

INSERT INTO project (name, description, problem_solved, technologies, github_url, live_demo_url, display_order, created_at, updated_at)
SELECT 'Banking Application',
       'A backend banking application designed to manage banking-related operations through structured REST APIs, business logic, database persistence, and a layered Spring Boot architecture.',
       'Provides a structured backend for handling banking-related data and operations through APIs rather than manual data handling.',
       'Java,Spring Boot,Spring Data JPA,MySQL,REST APIs',
       'https://github.com/SudhirTiwari62600/banking-app',
       NULL, 3, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM project WHERE name = 'Banking Application');

-- ==============================
-- Education
-- ==============================
INSERT INTO education (degree, branch, institution, university, start_date, end_date, cgpa, display_order)
SELECT 'B.Tech — Computer Science and Engineering',
       'Computer Science and Engineering',
       'Gyan Ganga College of Technology, Jabalpur',
       'Rajiv Gandhi Proudyogiki Vishwavidyalaya',
       '2022-08-01', '2026-06-30', 7.84, 1
WHERE NOT EXISTS (SELECT 1 FROM education WHERE institution = 'Gyan Ganga College of Technology, Jabalpur');

-- ==============================
-- Experience (internships)
-- ==============================
INSERT INTO experience (type, company, role, description, start_date, end_date, is_current, display_order, created_at, updated_at)
SELECT 'INTERNSHIP', 'Oasis Infobyte', 'Frontend Intern',
       '2-month internship focused on frontend development.',
       '2024-01-01', '2024-03-31', FALSE, 1, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM experience WHERE company = 'Oasis Infobyte');

INSERT INTO experience (type, company, role, description, start_date, end_date, is_current, display_order, created_at, updated_at)
SELECT 'INTERNSHIP', 'SamaySave Solutions', 'Software Engineer Intern',
       '2-month paid internship as a Software Engineer Intern.',
       '2026-06-01', '2026-08-31', FALSE, 2, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM experience WHERE company = 'SamaySave Solutions');

INSERT INTO experience (type, company, role, description, start_date, end_date, is_current, display_order, created_at, updated_at)
SELECT 'INTERNSHIP', 'FlyRank AI', 'Backend Engineering Intern',
       'Backend Engineering Intern, currently ongoing.',
       '2026-07-01', NULL, TRUE, 3, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM experience WHERE company = 'FlyRank AI');

-- Freelancing
INSERT INTO experience (type, company, role, description, start_date, end_date, is_current, display_order, created_at, updated_at)
SELECT 'FREELANCE', 'Handshake AI', 'AI Evaluation Specialist',
       'Remote, project-based paid program. Currently working on it.',
       NULL, NULL, TRUE, 1, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM experience WHERE company = 'Handshake AI');

-- ==============================
-- Skills
-- ==============================
INSERT INTO skill (category, name, display_order)
SELECT c, n, o FROM (
    SELECT 'Frontend' AS c, 'React.js' AS n, 1 AS o UNION ALL
    SELECT 'Frontend', 'HTML', 2 UNION ALL
    SELECT 'Frontend', 'CSS', 3 UNION ALL
    SELECT 'Frontend', 'Tailwind CSS', 4 UNION ALL
    SELECT 'Frontend', 'JavaScript', 5 UNION ALL

    SELECT 'Backend', 'Java', 1 UNION ALL
    SELECT 'Backend', 'Advanced Java', 2 UNION ALL
    SELECT 'Backend', 'Spring Boot', 3 UNION ALL
    SELECT 'Backend', 'Spring MVC', 4 UNION ALL
    SELECT 'Backend', 'Spring Data JPA', 5 UNION ALL
    SELECT 'Backend', 'Spring Security', 6 UNION ALL
    SELECT 'Backend', 'JDBC', 7 UNION ALL
    SELECT 'Backend', 'REST APIs', 8 UNION ALL
    SELECT 'Backend', 'Microservices', 9 UNION ALL
    SELECT 'Backend', 'JWT', 10 UNION ALL

    SELECT 'Database', 'MySQL', 1 UNION ALL
    SELECT 'Database', 'SQL', 2 UNION ALL

    SELECT 'CS Fundamentals', 'Object-Oriented Programming', 1 UNION ALL
    SELECT 'CS Fundamentals', 'Data Structures & Algorithms', 2 UNION ALL
    SELECT 'CS Fundamentals', 'Database Management Systems', 3 UNION ALL
    SELECT 'CS Fundamentals', 'Operating Systems', 4 UNION ALL
    SELECT 'CS Fundamentals', 'Computer Networks', 5 UNION ALL
    SELECT 'CS Fundamentals', 'Software Engineering', 6 UNION ALL

    SELECT 'Tools', 'Git', 1 UNION ALL
    SELECT 'Tools', 'GitHub', 2 UNION ALL
    SELECT 'Tools', 'Postman', 3 UNION ALL
    SELECT 'Tools', 'IntelliJ IDEA', 4 UNION ALL
    SELECT 'Tools', 'VS Code', 5 UNION ALL
    SELECT 'Tools', 'Maven', 6
) AS seed_skills
WHERE NOT EXISTS (SELECT 1 FROM skill WHERE skill.category = seed_skills.c AND skill.name = seed_skills.n);

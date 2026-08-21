# Sudhir Tiwari --- Full-Stack Software Developer Portfolio

## Claude-Ready Project Specification & Implementation Documentation

**Document purpose:** This document is the single source of truth for
building Sudhir Tiwari's responsive, production-style personal portfolio
and its Spring Boot + MySQL Admin CMS.

**Primary goal:** Build a professional portfolio that helps Sudhir apply
for **Software Developer** roles while demonstrating practical skills in
React, Java, Spring Boot, Spring Security, JWT, REST APIs, MySQL,
Docker, and full-stack development.

------------------------------------------------------------------------

# 1. IMPORTANT BUILD INSTRUCTIONS

Build the project according to this document. Do not add unnecessary
features, pages, animations, dashboards, or technologies that are not
requested here.

## Core principles

-   Modern, dark, professional developer UI.
-   Blue + purple gradient visual language.
-   Fully responsive: desktop, tablet, and mobile.
-   Subtle animations only.
-   Recruiter-focused and fast to scan.
-   No fake information.
-   No fake statistics.
-   No fake Live Demo links.
-   No certification section.
-   No project status badges such as "Completed" or "In Progress".
-   Keep the architecture simple and maintainable.
-   Use a clean Controller → Service → Repository backend architecture.
-   Use the real resume PDF and real profile photo supplied with this
    specification.
-   Use the real GitHub repository URLs supplied below.
-   Live Demo support may exist in the database/CMS, but the button must
    remain hidden when no URL exists.

------------------------------------------------------------------------

# 2. USER-PROVIDED ASSETS

The user has supplied:

-   Resume PDF: `SudhirResume.pdf`
-   Profile photo: `SudhirTiwari_photo.jpg`

When implementing locally, place them in an appropriate frontend
public/assets location, for example:

``` text
frontend/
└── public/
    ├── resume/
    │   └── SudhirResume.pdf
    └── images/
        └── SudhirTiwari_photo.jpg
```

The exact filename may be changed only if all references are updated
consistently.

## Resume behavior

The `Download Resume` button must directly download the actual supplied
PDF.

Suggested filename:

``` text
Sudhir_Tiwari_Resume.pdf
```

Do not create or invent another resume.

------------------------------------------------------------------------

# 3. PERSONAL INFORMATION

## Portfolio identity

**Name:** Sudhir Tiwari

**Portfolio title:** Software Developer

**Location:** Jabalpur, Madhya Pradesh, India

**Email:** sudhirtiwari1789@gmail.com

**Phone:** +91-6260020171

The supplied resume currently describes the candidate as a Java
Developer, but the portfolio title selected for this project is
**Software Developer**.

## Education

**Degree:** B.Tech --- Computer Science and Engineering

**College:** Gyan Ganga College of Technology, Jabalpur

**University:** Rajiv Gandhi Proudyogiki Vishwavidyalaya

**Duration:** August 2022 -- June 2026

**CGPA:** 7.84

Only B.Tech should be shown in the portfolio Education section. Do not
add unrelated school education to the portfolio Education page unless
explicitly requested later.

------------------------------------------------------------------------

# 4. PROFESSIONAL EXPERIENCE

Create an Experience page accessible from the footer.

The experience information supplied during the portfolio planning is:

## Experience 1 --- Oasis Infobyte

**Role:** Frontend Intern

**Duration:** January 2024 -- March 2024

**Duration description:** 2-month internship

**Focus:** Frontend development

Use concise, professional wording. Do not invent specific project names
or achievements that were not supplied.

## Experience 2 --- SamaySave Solutions

**Role:** Software Engineer Intern

**Duration:** June 2026 -- August 2026

**Duration description:** 2-month paid internship

Use professional wording without inventing responsibilities that were
not supplied.

## Experience 3 --- FlyRank AI

**Role:** Backend Engineering Intern

**Duration:** July 2026 -- Present

Keep the entry concise and factual.

## Freelancing --- Handshake AI

**Role:** AI Evaluation Specialist

**Work mode:** Remote

**Program:** Project-based paid program

**Status:** Currently working on it

This should be displayed under a separate **Freelancing** subsection or
clearly distinguished from internships.

Do not invent dates for Handshake AI because exact dates were not
supplied.

------------------------------------------------------------------------

# 5. HOMEPAGE STRUCTURE

The homepage must follow this exact high-level flow:

``` text
Hero
↓
About
↓
Skills
↓
Projects
↓
Experience
↓
Contact CTA
↓
Footer
```

Do not put Education, CS Fundamentals, or Coding as large homepage
sections. Those are detailed pages linked from the footer.

------------------------------------------------------------------------

# 6. NAVBAR

Use a sticky top navigation bar.

## Main navigation

``` text
Home
About
Skills
Projects
```

Also include:

``` text
Download Resume
GitHub
LinkedIn
```

For Home/About/Skills/Projects, use smooth scrolling to the
corresponding homepage section.

The navbar must remain usable on mobile.

## Mobile navigation

Use a hamburger menu.

The mobile menu should:

-   Open/close smoothly.
-   Close after selecting a navigation item.
-   Remain keyboard accessible.
-   Not cover the whole screen unnecessarily.
-   Preserve the same navigation destinations as desktop.

------------------------------------------------------------------------

# 7. HERO SECTION

## Layout

Desktop:

``` text
Left                         Right
------------------------------------------------
Name                         Circular profile photo
Software Developer
Short introduction
View My Work
Download Resume
Contact Me
Social links
```

Mobile:

``` text
Profile photo
Name
Software Developer
Introduction
Buttons
Social links
```

## Profile photo

Use the supplied profile photo.

Display it as a **circular professional image beside the Hero content**.

Do not identify or invent any additional information about the person
shown in the photo.

Use a subtle border/gradient treatment consistent with the blue-purple
theme, but keep it professional.

## Hero buttons

Primary actions:

-   `View My Work`
-   `Download Resume`
-   `Contact Me`

Behavior:

-   `View My Work` → scroll to Projects.
-   `Download Resume` → directly downloads the supplied PDF.
-   `Contact Me` → opens the Contact page or scrolls to the Contact CTA
    depending on routing implementation.

------------------------------------------------------------------------

# 8. ABOUT SECTION

Create a professional interactive-looking but content-focused About
section.

Do not over-animate it.

## Required content

Include:

-   Short professional introduction.
-   Education timeline.
-   Experience timeline.
-   Key strengths.
-   Quick Facts.

## Quick Facts

Display:

-   B.Tech --- Computer Science & Engineering
-   Software Developer
-   Jabalpur, Madhya Pradesh
-   Full-Stack Development
-   Problem Solving

## Key strengths

Keep these aligned with the supplied resume and portfolio decisions:

-   Java backend development
-   Spring Boot REST API development
-   React full-stack development
-   Spring Security and JWT
-   MySQL/database development
-   Problem solving and DSA

Do not add unsupported claims such as "expert", "10x developer",
"production expert", etc.

------------------------------------------------------------------------

# 9. SKILLS SECTION

Use a **simple categorized list**.

Do not use proficiency percentages.

Do not create complex skill meters.

Do not create clickable skill pages.

## Frontend

-   React.js
-   HTML
-   CSS
-   Tailwind CSS
-   JavaScript

## Backend

-   Java
-   Advanced Java
-   Spring Boot
-   Spring MVC
-   Spring Data JPA
-   Spring Security
-   JDBC
-   REST APIs
-   Microservices
-   JWT

## Database

-   MySQL
-   SQL

## CS Fundamentals

-   Object-Oriented Programming
-   Data Structures & Algorithms
-   Database Management Systems
-   Operating Systems
-   Computer Networks
-   Software Engineering

## Tools

-   Git
-   GitHub
-   Postman
-   IntelliJ IDEA
-   VS Code
-   Maven

Do not create a separate DevOps category.

Docker may be shown as a project/development technology because it is
part of this portfolio implementation, but do not create a separate
DevOps skills category.

------------------------------------------------------------------------

# 10. PROJECTS SECTION

Show exactly three strongest projects.

## Project order

1.  Agriculture E-Commerce / Agriculture Full-Stack Platform
2.  Quiz Application
3.  Banking Application

Do not show project status badges.

Do not show fake deployment URLs.

## Project card structure

Each card should contain:

-   Project name
-   Short description
-   Problem solved
-   Technologies
-   GitHub button
-   Optional Live Demo button

The Live Demo button must only appear when a real URL exists.

------------------------------------------------------------------------

# 11. PROJECT 1 --- AGRICULTURE FULL-STACK PLATFORM

**Type:** Full Stack

**Technologies:**

-   React.js
-   Java
-   Spring Boot
-   Spring MVC
-   Spring Security
-   MySQL
-   REST APIs
-   JWT
-   Axios

## Description

A full-stack agriculture platform designed to connect
agriculture-related users through a digital platform. It provides
role-based access and functionality for managing agricultural
information and workflows through a React frontend and Spring Boot
backend.

## Problem solved

The platform helps digitize agriculture-related workflows by providing a
centralized web application for managing users, agricultural
information, crop/land data, market-related information, and
role-specific operations.

## Backend contribution

The portfolio project description should explain that the backend was
built using:

-   Spring Boot
-   Spring MVC
-   Spring Security
-   REST APIs
-   MySQL
-   JWT-based authentication
-   Role-based authorization
-   Spring Data JPA where applicable

The supplied resume specifically describes:

-   JWT-secured role-based Farmer, Trader, and Admin dashboards.
-   RESTful backend services.
-   MySQL data management.
-   Digital crop lifecycle and land management CRUD.
-   Mandi/market analytics with MSP comparison and price-trend
    visualization.
-   React Context API, custom hooks, protected routes, and Axios
    interceptors.

Do not claim any additional feature that is not supported by the
supplied project/resume information.

## GitHub

``` text
https://github.com/SudhirTiwari62600/Agriculture-Java-Full-Stack
```

## Live Demo

No Live Demo currently exists. Hide the Live Demo button until a real
URL is entered through the Admin CMS.

------------------------------------------------------------------------

# 12. PROJECT 2 --- QUIZ APPLICATION

**Type:** Full Stack

**Technologies:**

-   React.js
-   Java
-   Spring Boot
-   Spring MVC
-   Spring Data JPA
-   Spring Security
-   MySQL
-   REST APIs
-   JWT

## Description

A full-stack quiz application that provides an interactive platform for
users to participate in programming-related quizzes while the Spring
Boot backend manages quiz data, questions, authentication, and
application workflows.

## Problem solved

It provides a centralized digital platform for conducting and managing
quizzes instead of relying on manual quiz processes.

## Backend contribution

Explain the backend work through:

-   Spring Boot REST APIs.
-   Controller → Service → Repository architecture.
-   Spring Data JPA for MySQL persistence.
-   Quiz/question CRUD and management APIs.
-   Spring Security authentication and authorization.
-   JWT-based authentication.
-   Input validation.
-   Database interaction and structured business logic.

## GitHub

``` text
https://github.com/SudhirTiwari62600/quiz-app
```

## Live Demo

No Live Demo currently exists. Hide the button.

------------------------------------------------------------------------

# 13. PROJECT 3 --- BANKING APPLICATION

**Type:** Backend

**Technologies:**

-   Java
-   Spring Boot
-   Spring Data JPA
-   MySQL
-   REST APIs

## Description

A backend banking application designed to manage banking-related
operations through structured REST APIs, business logic, database
persistence, and a layered Spring Boot architecture.

## Problem solved

It provides a structured backend for handling banking-related data and
operations through APIs rather than manual data handling.

## Backend contribution

Explain:

-   REST API development.
-   Spring Boot backend implementation.
-   Controller → Service → Repository architecture.
-   Spring Data JPA.
-   MySQL database integration.
-   CRUD operations.
-   Business logic implementation.
-   Entity/repository design.

Do not add authentication/security claims to the Banking project unless
the actual repository supports them.

## GitHub

``` text
https://github.com/SudhirTiwari62600/banking-app
```

## Live Demo

No Live Demo currently exists. Hide the button.

------------------------------------------------------------------------

# 14. EXPERIENCE PAGE

Route:

``` text
/experience
```

Design:

-   Professional vertical timeline.
-   Internship and freelancing clearly separated.
-   Subtle reveal animations.
-   Responsive timeline on mobile.

Use only the experience information supplied in this document.

------------------------------------------------------------------------

# 15. EDUCATION PAGE

Route:

``` text
/education
```

Only B.Tech.

Display:

**B.Tech --- Computer Science and Engineering**

**Gyan Ganga College of Technology, Jabalpur**

**Rajiv Gandhi Proudyogiki Vishwavidyalaya**

**August 2022 -- June 2026**

**CGPA: 7.84**

Do not add certifications.

------------------------------------------------------------------------

# 16. CS FUNDAMENTALS PAGE

Route:

``` text
/fundamentals
```

This page must NOT make individual subjects clickable.

Do not create separate subject pages.

Use headings and topic lists only.

## Java & OOP

-   Java Fundamentals
-   OOP Concepts
-   Collections
-   Exception Handling
-   Multithreading

## DBMS

-   SQL
-   Joins
-   Normalization
-   Transactions
-   Indexing
-   ACID Properties

## Data Structures & Algorithms

-   Arrays & Strings
-   Linked Lists
-   Stack & Queue
-   Trees & Graphs
-   Searching & Sorting
-   Problem Solving

## Operating Systems

-   Processes & Threads
-   CPU Scheduling
-   Memory Management
-   Deadlocks
-   File Systems

## Computer Networks

-   OSI & TCP/IP
-   HTTP/HTTPS
-   TCP/UDP
-   DNS
-   IP & Routing

## Software Engineering

-   SDLC
-   Agile & Waterfall
-   Software Testing
-   Version Control
-   Software Development Practices

------------------------------------------------------------------------

# 17. CODING PAGE

Route:

``` text
/coding
```

Keep it simple.

Show:

## GitHub

-   GitHub profile link
-   Project repositories

## LeetCode

-   Profile link

## GeeksforGeeks

-   Profile link

The supplied resume mentions LeetCode and GeeksforGeeks and states 300+
solved DSA problems. Do not invent profile URLs if they are not
supplied. Use clearly marked placeholders until the real URLs are
provided.

Do not create fake coding statistics.

------------------------------------------------------------------------

# 18. CONTACT PAGE

Route:

``` text
/contact
```

The contact page must contain a fully functional form.

## Fields

-   Name
-   Email
-   Subject
-   Message

## Behavior

Frontend:

``` text
React form
↓
Validation
↓
Axios POST
↓
Spring Boot API
```

Backend:

``` text
Validate request
↓
Save to MySQL
↓
Send Gmail SMTP notification
↓
Return success response
```

Show:

-   Loading state.
-   Success notification.
-   Error notification.
-   Field validation.
-   Accessible labels.
-   Mobile-friendly layout.

## API

``` text
POST /api/contact
```

## Storage

Save contact messages in MySQL.

## Admin

Messages appear in the Admin CMS.

Initial status:

``` text
UNREAD
```

Admin can:

-   View
-   Mark as read
-   Delete

------------------------------------------------------------------------

# 19. FOOTER

Use a professional 3-column footer.

## Column 1 --- About

**Sudhir Tiwari**

**Software Developer**

Short line:

> Building full-stack applications with Java, Spring Boot, React, and
> MySQL.

## Column 2 --- Explore

-   Experience
-   Education
-   CS Fundamentals
-   Coding
-   Contact

## Column 3 --- Connect

-   GitHub
-   LinkedIn
-   Email
-   Download Resume

Bottom:

``` text
© 2026 Sudhir Tiwari. All Rights Reserved.
```

Do not add a certification section.

------------------------------------------------------------------------

# 20. VISUAL DESIGN SYSTEM

## Overall style

**Modern Dark + Professional**

The design should feel:

-   Premium
-   Clean
-   Technical
-   Professional
-   Recruiter-friendly
-   Readable

Avoid:

-   Excessive glassmorphism.
-   Huge glowing effects.
-   Particle backgrounds.
-   3D objects.
-   Excessive gradients.
-   Overloaded animations.

## Color direction

Primary visual language:

**Blue + Purple gradient**

Use gradients selectively for:

-   CTA buttons.
-   Accent lines.
-   Profile border.
-   Small highlights.
-   Section accents.

Maintain strong text contrast.

## Typography

Use a modern developer-friendly font such as Inter, Manrope, or another
clean sans-serif.

Typography hierarchy:

-   Large Hero name.
-   Clear H2 section headings.
-   Comfortable body text.
-   Small metadata labels.

------------------------------------------------------------------------

# 21. ANIMATIONS

Only subtle animations.

Required:

-   Fade-in on sections.
-   Smooth scrolling.
-   Hover effects.
-   Project card transitions.
-   Button animations.

Do NOT add:

-   Particle systems.
-   3D animations.
-   Heavy parallax.
-   Constant moving backgrounds.
-   Excessive scroll effects.

Animations must respect:

``` css
prefers-reduced-motion
```

------------------------------------------------------------------------

# 22. RESPONSIVE DESIGN

The portfolio must be fully responsive.

## Desktop

-   Two-column Hero.
-   Full navbar.
-   Project grid.
-   3-column footer.
-   Sidebar Admin CMS.

## Tablet

-   Adaptive grid.
-   Responsive spacing.
-   Adjusted typography.
-   Navigation remains usable.

## Mobile

-   Hamburger navigation.
-   Stacked Hero.
-   Single-column projects.
-   Responsive skills.
-   Touch-friendly buttons.
-   Responsive forms.
-   Optimized profile image.
-   Footer columns stack vertically.

Do not simply shrink the desktop UI. Design proper responsive layouts.

------------------------------------------------------------------------

# 23. ADMIN CMS

Admin route:

``` text
/admin
```

The same React application must contain the Admin CMS.

Use protected React routes.

Public users do not need login.

Only the Admin needs authentication.

------------------------------------------------------------------------

# 24. ADMIN SIDEBAR

Use a professional persistent sidebar on desktop.

Navigation:

``` text
Dashboard
Projects
Experience
Skills
Education
Messages
Logout
```

Mobile:

-   Collapsible sidebar.
-   Hamburger/menu button.

------------------------------------------------------------------------

# 25. ADMIN DASHBOARD

Dashboard cards:

1.  Total Projects
2.  Total Experience
3.  Total Skills
4.  Total Messages

Below cards:

**Recent Messages**

Show:

-   Sender
-   Email
-   Subject
-   Date
-   Read/unread
-   View action

Do not add charts or analytics.

------------------------------------------------------------------------

# 26. ADMIN PROJECT MANAGEMENT

Admin can:

-   Create project.
-   Edit project.
-   Delete project.
-   View project.

Fields:

``` text
id
name
description
problemSolved
technologies
githubUrl
liveDemoUrl
displayOrder
createdAt
updatedAt
```

`liveDemoUrl` must be nullable/optional.

If null/empty:

``` text
Do not display Live Demo button.
```

Admin can later add a real deployed URL.

------------------------------------------------------------------------

# 27. ADMIN EXPERIENCE MANAGEMENT

Fields:

``` text
id
type              // INTERNSHIP or FREELANCE
company
role
description
startDate
endDate
isCurrent
displayOrder
createdAt
updatedAt
```

For current experience:

``` text
isCurrent = true
endDate = null
```

Admin can:

-   Create.
-   Edit.
-   Delete.
-   Reorder.

------------------------------------------------------------------------

# 28. ADMIN SKILLS MANAGEMENT

Fields:

``` text
id
category
name
displayOrder
```

Categories:

``` text
Frontend
Backend
Database
CS Fundamentals
Tools
```

Admin can create, edit, delete, and reorder skills.

------------------------------------------------------------------------

# 29. ADMIN EDUCATION MANAGEMENT

Fields:

``` text
id
degree
branch
institution
university
startDate
endDate
cgpa
displayOrder
```

The initial data should contain the user's B.Tech information.

------------------------------------------------------------------------

# 30. ADMIN MESSAGE MANAGEMENT

Fields:

``` text
id
name
email
subject
message
status
createdAt
```

Status:

``` text
UNREAD
READ
```

Admin actions:

-   View.
-   Mark read.
-   Delete.

------------------------------------------------------------------------

# 31. DATABASE

Use **MySQL**.

Suggested database:

``` text
sudhir_portfolio
```

## Tables

### admin

``` text
id BIGINT PRIMARY KEY AUTO_INCREMENT
email VARCHAR(150) UNIQUE NOT NULL
password VARCHAR(255) NOT NULL
created_at DATETIME
updated_at DATETIME
```

Passwords must never be stored as plain text.

Use BCrypt.

### project

``` text
id BIGINT PRIMARY KEY AUTO_INCREMENT
name VARCHAR(200) NOT NULL
description TEXT NOT NULL
problem_solved TEXT
technologies TEXT
github_url VARCHAR(500)
live_demo_url VARCHAR(500) NULL
display_order INT
created_at DATETIME
updated_at DATETIME
```

For a simple architecture, `technologies` may be stored as a JSON string
or comma-separated value. Prefer JSON if the chosen MySQL/JPA setup
handles it cleanly without unnecessary complexity.

### experience

``` text
id BIGINT PRIMARY KEY AUTO_INCREMENT
type VARCHAR(30)
company VARCHAR(200)
role VARCHAR(200)
description TEXT
start_date DATE
end_date DATE NULL
is_current BOOLEAN
display_order INT
created_at DATETIME
updated_at DATETIME
```

### skill

``` text
id BIGINT PRIMARY KEY AUTO_INCREMENT
category VARCHAR(100)
name VARCHAR(150)
display_order INT
```

### education

``` text
id BIGINT PRIMARY KEY AUTO_INCREMENT
degree VARCHAR(200)
branch VARCHAR(200)
institution VARCHAR(250)
university VARCHAR(250)
start_date DATE
end_date DATE
cgpa DECIMAL(3,2)
display_order INT
```

### contact_message

``` text
id BIGINT PRIMARY KEY AUTO_INCREMENT
name VARCHAR(150)
email VARCHAR(200)
subject VARCHAR(250)
message TEXT
status VARCHAR(30)
created_at DATETIME
```

------------------------------------------------------------------------

# 32. BACKEND ARCHITECTURE

Use a simple layered architecture:

``` text
Controller
    ↓
Service
    ↓
Repository
    ↓
MySQL
```

Do not overengineer with Clean Architecture, microservices, CQRS, event
sourcing, or unnecessary modules.

## Suggested backend package structure

``` text
src/main/java/com/sudhir/portfolio/
│
├── controller/
│   ├── AuthController.java
│   ├── ProjectController.java
│   ├── ExperienceController.java
│   ├── SkillController.java
│   ├── EducationController.java
│   └── ContactController.java
│
├── service/
│   ├── AuthService.java
│   ├── ProjectService.java
│   ├── ExperienceService.java
│   ├── SkillService.java
│   ├── EducationService.java
│   ├── ContactService.java
│   └── EmailService.java
│
├── repository/
│   ├── AdminRepository.java
│   ├── ProjectRepository.java
│   ├── ExperienceRepository.java
│   ├── SkillRepository.java
│   ├── EducationRepository.java
│   └── ContactMessageRepository.java
│
├── entity/
│   ├── Admin.java
│   ├── Project.java
│   ├── Experience.java
│   ├── Skill.java
│   ├── Education.java
│   └── ContactMessage.java
│
├── dto/
│   ├── LoginRequest.java
│   ├── LoginResponse.java
│   ├── ContactRequest.java
│   └── ContactResponse.java
│
├── security/
│   ├── JwtService.java
│   ├── JwtAuthenticationFilter.java
│   └── SecurityConfig.java
│
├── exception/
│   ├── GlobalExceptionHandler.java
│   └── ResourceNotFoundException.java
│
└── config/
    └── CorsConfig.java
```

DTOs and a global exception handler are allowed because they improve API
quality without changing the requested simple layered architecture.

------------------------------------------------------------------------

# 33. FRONTEND ARCHITECTURE

Suggested React structure:

``` text
frontend/
├── public/
│   ├── images/
│   │   └── SudhirTiwari_photo.jpg
│   ├── resume/
│   │   └── SudhirResume.pdf
│   ├── robots.txt
│   └── sitemap.xml
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ExperiencePreview.jsx
│   │   ├── ContactCTA.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Fundamentals.jsx
│   │   ├── Coding.jsx
│   │   ├── Contact.jsx
│   │   ├── AdminLogin.jsx
│   │   └── admin/
│   │       ├── AdminDashboard.jsx
│   │       ├── ProjectsManagement.jsx
│   │       ├── ExperienceManagement.jsx
│   │       ├── SkillsManagement.jsx
│   │       ├── EducationManagement.jsx
│   │       └── MessagesManagement.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── projectService.js
│   │   ├── experienceService.js
│   │   ├── skillService.js
│   │   ├── educationService.js
│   │   └── contactService.js
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── hooks/
│   │   └── useAuth.js
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── vite.config.js
```

Use Axios for API communication.

------------------------------------------------------------------------

# 34. FRONTEND ROUTING

Suggested routes:

``` text
/
 /experience
 /education
 /fundamentals
 /coding
 /contact

 /admin/login
 /admin
 /admin/projects
 /admin/experience
 /admin/skills
 /admin/education
 /admin/messages
```

`/admin/*` must be protected.

------------------------------------------------------------------------

# 35. REST API

## Authentication

``` http
POST /api/auth/login
```

Request:

``` json
{
  "email": "admin@example.com",
  "password": "********"
}
```

Response:

``` json
{
  "token": "JWT_TOKEN"
}
```

Do not expose admin passwords.

------------------------------------------------------------------------

## Public Projects

``` http
GET /api/projects
GET /api/projects/{id}
```

## Admin Projects

``` http
POST /api/projects
PUT /api/projects/{id}
DELETE /api/projects/{id}
```

Protected with JWT.

------------------------------------------------------------------------

## Public Experience

``` http
GET /api/experience
```

## Admin Experience

``` http
POST /api/experience
PUT /api/experience/{id}
DELETE /api/experience/{id}
```

Protected.

------------------------------------------------------------------------

## Public Skills

``` http
GET /api/skills
```

## Admin Skills

``` http
POST /api/skills
PUT /api/skills/{id}
DELETE /api/skills/{id}
```

Protected.

------------------------------------------------------------------------

## Public Education

``` http
GET /api/education
```

## Admin Education

``` http
POST /api/education
PUT /api/education/{id}
DELETE /api/education/{id}
```

Protected.

------------------------------------------------------------------------

## Contact

``` http
POST /api/contact
```

Admin:

``` http
GET /api/contact
PATCH /api/contact/{id}/read
DELETE /api/contact/{id}
```

Admin endpoints must require JWT authentication.

------------------------------------------------------------------------

# 36. SECURITY

Use standard secure implementation.

Required:

-   Spring Security.
-   JWT authentication.
-   BCrypt password hashing.
-   Protected `/admin/**` backend endpoints.
-   Admin-only authorization.
-   Input validation.
-   CORS configuration.
-   Environment variables.
-   No secrets in GitHub.
-   Secure database configuration.
-   Consistent API error handling.

Do not store:

-   Gmail password.
-   JWT secret.
-   Database password.

inside source code.

------------------------------------------------------------------------

# 37. JWT FLOW

``` text
Admin Login
    ↓
POST /api/auth/login
    ↓
Validate email/password
    ↓
BCrypt password comparison
    ↓
Generate JWT
    ↓
React stores authentication state
    ↓
Axios interceptor adds:
Authorization: Bearer <token>
    ↓
Spring Security validates token
    ↓
Protected endpoint
```

Use an Axios interceptor for authenticated Admin API requests.

------------------------------------------------------------------------

# 38. GMAIL SMTP

Use Gmail SMTP for contact notifications.

Spring Boot mail configuration must use environment variables.

Example conceptual configuration:

``` text
MAIL_USERNAME
MAIL_PASSWORD
```

Do not commit the App Password.

Contact flow:

``` text
POST /api/contact
↓
Validate
↓
Save to MySQL
↓
Send Gmail SMTP notification
↓
Return success
```

If email delivery fails after the message has been successfully saved,
do not lose the database record. Return a controlled response and log
the server-side error safely.

------------------------------------------------------------------------

# 39. AXIOS

Create one central Axios instance.

Example responsibilities:

-   Base URL.
-   JSON headers.
-   JWT Authorization interceptor.
-   Error handling.
-   Authentication error handling.

Suggested:

``` text
services/api.js
```

Do not duplicate Axios configuration in every component.

------------------------------------------------------------------------

# 40. DOCKER

Dockerize:

-   Spring Boot backend.
-   MySQL.

Do not require Docker for the React frontend deployment.

## Structure

``` text
backend/
├── Dockerfile
└── ...

docker-compose.yml
```

Conceptual:

``` text
Spring Boot container
        ↓
MySQL container
```

Use a persistent MySQL volume.

Use environment variables for:

-   DB name
-   DB username
-   DB password
-   JWT secret
-   Gmail username
-   Gmail app password

------------------------------------------------------------------------

# 41. DOCKER COMPOSE REQUIREMENTS

Services:

``` text
backend
mysql
```

MySQL should have persistent storage.

Backend should depend on MySQL availability and use the Docker service
name for database connection rather than `localhost` inside the
container.

Example concept:

``` text
DB_HOST=mysql
```

Do not hardcode production credentials.

------------------------------------------------------------------------

# 42. DEPLOYMENT

## Frontend

Deploy to:

**Vercel**

Build from the React frontend.

Configure:

``` text
VITE_API_BASE_URL
```

to point to the deployed Render backend.

## Backend

Deploy to:

**Render**

Use the Spring Boot application/container.

Configure production environment variables.

## Database

Use a MySQL database accessible to the Render backend.

Do not assume localhost in production.

------------------------------------------------------------------------

# 43. CORS

Configure Spring Boot to allow only the deployed frontend origin in
production.

Development may allow the local frontend origin.

Do not use:

``` text
Access-Control-Allow-Origin: *
```

for authenticated production APIs.

------------------------------------------------------------------------

# 44. SEO

Implement basic professional SEO.

Required:

-   Page title.
-   Meta description.
-   Open Graph metadata.
-   Semantic HTML.
-   Descriptive URLs.
-   `robots.txt`.
-   `sitemap.xml`.
-   Proper image alt text.
-   Mobile-friendly design.
-   Fast-loading assets.

Primary title:

``` text
Sudhir Tiwari | Software Developer
```

Use relevant descriptions without keyword stuffing.

------------------------------------------------------------------------

# 45. ACCESSIBILITY

Implement:

-   Semantic HTML.
-   Proper heading hierarchy.
-   Labels for all form inputs.
-   Keyboard navigation.
-   Visible focus states.
-   Alt text for profile/project images.
-   Sufficient color contrast.
-   Accessible mobile navigation.
-   Reduced-motion support.

Do not rely only on color to communicate status.

------------------------------------------------------------------------

# 46. PERFORMANCE

Keep the portfolio lightweight.

Recommended:

-   Lazy-load non-critical images.
-   Optimize profile image dimensions.
-   Avoid unnecessary animation libraries.
-   Avoid huge background videos.
-   Minimize unnecessary API calls.
-   Use loading states.
-   Use error states.
-   Cache stable public content where appropriate.
-   Keep React components modular.

------------------------------------------------------------------------

# 47. DATA LOADING

Public portfolio content should be fetched from the Spring Boot backend
where CMS management is intended.

Examples:

``` text
Projects → GET /api/projects
Experience → GET /api/experience
Skills → GET /api/skills
Education → GET /api/education
```

Static content that does not require CMS management, such as page
headings and CS Fundamentals topics, can remain in frontend code.

------------------------------------------------------------------------

# 48. ADMIN CMS ↔ PUBLIC PORTFOLIO

Important behavior:

If Admin changes:

``` text
Project name
Description
Problem solved
Technologies
GitHub URL
Live Demo URL
```

the public Projects section should reflect the updated data.

If Admin adds an Experience entry, the public Experience page should
display it.

If Admin adds a Skill, the public Skills section should display it.

If Admin edits Education, the public Education page should reflect it.

This is the key reason for having the CMS.

------------------------------------------------------------------------

# 49. ERROR HANDLING

Frontend:

-   Display user-friendly errors.
-   Do not expose stack traces.
-   Handle network failure.
-   Handle expired JWT.
-   Handle form validation.

Backend:

-   Global exception handler.
-   Proper HTTP status codes.
-   Clear API error messages.
-   Server-side logging.
-   Do not expose secrets or internal stack traces.

------------------------------------------------------------------------

# 50. UI STATES

Every data-driven screen should support:

``` text
Loading
Success
Empty
Error
```

Examples:

-   Projects loading.
-   No projects.
-   Projects API failure.
-   Contact submission loading.
-   Contact submission success.
-   Contact submission failure.
-   Admin table loading.

Do not leave blank screens during API requests.

------------------------------------------------------------------------

# 51. FORM VALIDATION

Contact form:

### Name

-   Required.
-   Reasonable length.

### Email

-   Required.
-   Valid email format.

### Subject

-   Required.
-   Reasonable length.

### Message

-   Required.
-   Minimum reasonable length.

Validate on frontend for UX and again on backend for security.

------------------------------------------------------------------------

# 52. CONTENT THAT MUST NOT BE ADDED

Do not add:

-   Certification section.
-   Fake testimonials.
-   Fake client logos.
-   Fake job offers.
-   Fake company statistics.
-   Fake coding statistics.
-   Fake Live Demo links.
-   Fake project completion badges.
-   Fake awards.
-   Fake profile links.
-   Unverified experience details.
-   Unnecessary blog section.
-   Unnecessary services/pricing section.
-   Excessive animations.
-   Fake recruiter reviews.

------------------------------------------------------------------------

# 53. GITHUB LINKS

Use these exact project URLs:

### Agriculture

``` text
https://github.com/SudhirTiwari62600/Agriculture-Java-Full-Stack
```

### Quiz

``` text
https://github.com/SudhirTiwari62600/quiz-app
```

### Banking

``` text
https://github.com/SudhirTiwari62600/banking-app
```

These are the real repositories supplied by the user.

------------------------------------------------------------------------

# 54. SOCIAL LINKS

The resume mentions:

-   LinkedIn
-   LeetCode
-   GeeksforGeeks

But the exact profile URLs were not supplied in the planning
conversation.

Do not invent them.

Use placeholders in configuration until the real URLs are supplied:

``` text
LINKEDIN_PROFILE_URL
LEETCODE_PROFILE_URL
GFG_PROFILE_URL
```

GitHub project URLs are already known and must be used.

------------------------------------------------------------------------

# 55. RESUME DOWNLOAD

Use the supplied PDF.

Navbar:

``` text
Download Resume
```

Hero:

``` text
Download Resume
```

Footer:

``` text
Download Resume
```

All should download the same resume file.

Do not open an unrelated PDF or generate a replacement resume.

------------------------------------------------------------------------

# 56. HOME PROJECT CARD DESIGN

Each project card should look approximately like:

``` text
┌─────────────────────────────────────────┐
│ Agriculture Full-Stack Platform         │
│                                         │
│ Short description...                    │
│                                         │
│ Problem Solved                          │
│ Short problem statement...              │
│                                         │
│ React  Spring Boot  MySQL  JWT          │
│                                         │
│ [ GitHub ]                              │
└─────────────────────────────────────────┘
```

When a real Live Demo exists:

``` text
[ GitHub ] [ Live Demo ]
```

Otherwise:

``` text
[ GitHub ]
```

------------------------------------------------------------------------

# 57. ADMIN CRUD UX

Use clean forms.

For each CRUD page:

``` text
Page heading
↓
Add button
↓
Data table
↓
Edit/Delete actions
```

On mobile, tables should become responsive cards or horizontally scroll
when necessary.

Delete actions should have confirmation.

Forms should have:

-   Labels.
-   Validation.
-   Loading state.
-   Cancel button.
-   Save/update button.
-   Success/error notification.

------------------------------------------------------------------------

# 58. ADMIN LOGIN

Route:

``` text
/admin/login
```

Fields:

-   Email
-   Password

Actions:

-   Login.

Do not provide public registration.

There should be no "Sign up" button.

Only an existing admin account can access the CMS.

------------------------------------------------------------------------

# 59. AUTHORIZATION

Public:

``` text
GET public content
POST contact
```

Admin:

``` text
CRUD projects
CRUD experience
CRUD skills
CRUD education
READ/UPDATE/DELETE messages
```

Admin CRUD endpoints must require valid JWT.

------------------------------------------------------------------------

# 60. INITIAL SEED DATA

The project should include initial data for:

### Projects

1.  Agriculture Full-Stack Platform
2.  Quiz Application
3.  Banking Application

### Education

One B.Tech entry.

### Experience

The three internships and Handshake AI freelancing entry supplied above.

### Skills

The categorized skills supplied above.

### Admin

Create an admin account securely through environment variables or an
explicit initialization process.

Never commit a real password.

------------------------------------------------------------------------

# 61. PROJECT DEVELOPMENT PHASES

Implement in phases rather than attempting everything at once.

## Phase 1 --- Project setup

Frontend:

-   React
-   Vite
-   Tailwind CSS
-   React Router
-   Axios

Backend:

-   Spring Boot
-   Spring Web
-   Spring Data JPA
-   MySQL Driver
-   Spring Security
-   Validation
-   Mail
-   JWT dependency

------------------------------------------------------------------------

## Phase 2 --- Database + backend foundation

Create:

-   Entities.
-   Repositories.
-   Services.
-   Controllers.
-   MySQL configuration.

Verify CRUD APIs with Postman.

------------------------------------------------------------------------

## Phase 3 --- Admin authentication

Implement:

-   Admin entity.
-   BCrypt.
-   Login API.
-   JWT generation.
-   JWT filter.
-   Spring Security configuration.
-   Protected admin APIs.

------------------------------------------------------------------------

## Phase 4 --- Admin CMS

Implement:

-   Dashboard.
-   Projects management.
-   Experience management.
-   Skills management.
-   Education management.
-   Messages management.

------------------------------------------------------------------------

## Phase 5 --- Public portfolio

Implement:

-   Navbar.
-   Hero.
-   About.
-   Skills.
-   Projects.
-   Experience.
-   Contact CTA.
-   Footer.

------------------------------------------------------------------------

## Phase 6 --- Detailed pages

Implement:

-   `/experience`
-   `/education`
-   `/fundamentals`
-   `/coding`
-   `/contact`

------------------------------------------------------------------------

## Phase 7 --- Contact system

Implement:

-   React validation.
-   Axios.
-   Contact API.
-   MySQL persistence.
-   Gmail SMTP.
-   Admin messages.

------------------------------------------------------------------------

## Phase 8 --- UI polish

Implement:

-   Dark theme.
-   Blue-purple gradient.
-   Responsive design.
-   Subtle animations.
-   Hover effects.
-   Loading/error states.
-   Accessibility.

------------------------------------------------------------------------

## Phase 9 --- Docker

Implement:

-   Backend Dockerfile.
-   MySQL Docker container.
-   Persistent volume.
-   Environment variables.
-   Docker Compose.

------------------------------------------------------------------------

## Phase 10 --- Deployment

Frontend:

``` text
Vercel
```

Backend:

``` text
Render
```

Database:

``` text
Production MySQL
```

Configure:

-   CORS.
-   API URL.
-   Database credentials.
-   JWT secret.
-   Gmail SMTP credentials.

------------------------------------------------------------------------

## Phase 11 --- Testing

Test:

### Frontend

-   Desktop.
-   Tablet.
-   Mobile.
-   Navigation.
-   Forms.
-   Resume download.
-   Project links.
-   Admin routing.

### Backend

-   Login.
-   JWT validation.
-   CRUD.
-   Validation.
-   Contact form.
-   Email.
-   Unauthorized requests.

### Integration

``` text
React → Spring Boot → MySQL
React → Spring Boot → Gmail SMTP
Admin React → JWT → Spring Boot → MySQL
```

------------------------------------------------------------------------

# 62. FINAL TEST CHECKLIST

## Public portfolio

-   [ ] Home loads.
-   [ ] Sticky navbar works.
-   [ ] Smooth scrolling works.
-   [ ] Hero profile image works.
-   [ ] Resume downloads.
-   [ ] About section works.
-   [ ] Skills render.
-   [ ] Three projects render.
-   [ ] GitHub links work.
-   [ ] Live Demo buttons remain hidden when URLs are empty.
-   [ ] Experience page works.
-   [ ] Education page works.
-   [ ] CS Fundamentals page works.
-   [ ] Coding page works.
-   [ ] Contact page works.
-   [ ] Footer links work.
-   [ ] Mobile layout works.

## Contact

-   [ ] Validation works.
-   [ ] API receives message.
-   [ ] Message saves to MySQL.
-   [ ] Gmail notification is sent.
-   [ ] Message appears in Admin CMS.

## Admin

-   [ ] Login works.
-   [ ] Invalid credentials rejected.
-   [ ] Protected routes work.
-   [ ] Dashboard statistics work.
-   [ ] Projects CRUD works.
-   [ ] Experience CRUD works.
-   [ ] Skills CRUD works.
-   [ ] Education CRUD works.
-   [ ] Messages work.
-   [ ] Logout works.

## Deployment

-   [ ] Frontend works on Vercel.
-   [ ] Backend works on Render.
-   [ ] Production MySQL connection works.
-   [ ] CORS works.
-   [ ] Environment variables work.
-   [ ] Gmail SMTP works.
-   [ ] JWT works in production.
-   [ ] No secrets are committed.

------------------------------------------------------------------------

# 63. FINAL DESIGN REQUIREMENT

The final portfolio should feel like a **real Software Developer
portfolio**, not a template.

The most important visual priorities are:

1.  Excellent typography.
2.  Clean spacing.
3.  Strong Hero section.
4.  Professional profile photo.
5.  Clear project presentation.
6.  Blue-purple accent system.
7.  Dark professional background.
8.  Responsive layouts.
9.  Subtle animations.
10. Fast and easy recruiter navigation.

The design should communicate:

> **Software Developer \| Java + Spring Boot + React \| Full-Stack
> Development**

without overcrowding the page.

------------------------------------------------------------------------

# 64. FINAL DELIVERABLE

The completed project should contain:

``` text
sudhir-portfolio/
│
├── frontend/
│   ├── React + Vite
│   ├── Tailwind CSS
│   ├── Axios
│   ├── React Router
│   └── Public portfolio + Admin CMS
│
├── backend/
│   ├── Spring Boot
│   ├── Spring Security
│   ├── JWT
│   ├── Spring Data JPA
│   ├── MySQL
│   └── Gmail SMTP
│
├── docker-compose.yml
├── README.md
└── documentation/
    └── portfolio-specification.md
```

------------------------------------------------------------------------

# 65. CLAUDE IMPLEMENTATION INSTRUCTION

Use this entire document as the authoritative specification.

Build the application incrementally.

Do not skip the backend because the portfolio is primarily a frontend
website. The Admin CMS, MySQL persistence, contact system, JWT
authentication, and REST APIs are essential parts of this project.

Do not hardcode CMS-managed content into React once the corresponding
backend API is available.

Do not invent information about Sudhir Tiwari.

Use the supplied resume and profile photo.

Use the real GitHub URLs.

Keep Live Demo URLs optional.

Keep the public portfolio accessible without login.

Keep `/admin/**` protected.

Prioritize correctness, responsive UI, accessibility, maintainability,
security, and clean code over unnecessary visual effects.

The final result should be a complete, responsive, production-style
**full-stack Software Developer portfolio with a React frontend, Spring
Boot backend, MySQL database, JWT-secured Admin CMS, Gmail contact
notifications, Docker support, and Vercel + Render deployment
readiness.**

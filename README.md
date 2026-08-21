# Sudhir Tiwari — Software Developer Portfolio

A full-stack, production-style personal portfolio with a JWT-secured Spring Boot + MySQL Admin CMS.

- **Frontend:** React + Vite + Tailwind CSS + React Router + Axios
- **Backend:** Spring Boot + Spring Security + JWT + Spring Data JPA + MySQL + Gmail SMTP
- **Deployment-ready:** Docker Compose (local), Vercel (frontend), Render (backend)

Full requirements and design decisions are documented in [`documentation/portfolio-specification.md`](./documentation/portfolio-specification.md).

---

## Project structure

```
sudhir-portfolio/
├── frontend/                # React + Vite + Tailwind public site + Admin CMS
├── backend/                 # Spring Boot REST API
├── docker-compose.yml        # MySQL + backend, one command local stack
├── documentation/
│   └── portfolio-specification.md
└── README.md
```

---

## 1. Adding your real assets

The spec requires the **real** resume PDF and profile photo — nothing invented. Before running the project, add:

```
frontend/public/resume/Sudhir_Tiwari_Resume.pdf
frontend/public/images/SudhirTiwari_photo.jpg
```

(Placeholder `README.txt` files mark exactly where these go.)

---

## 2. Running the backend

### Option A — Docker Compose (recommended, spins up MySQL too)

```bash
cp backend/.env.example .env
# edit .env with real values (JWT secret, admin password, Gmail App Password, etc.)
docker compose --env-file .env up --build
```

The API will be available at `http://localhost:8080/api`.

### Option B — Local MySQL + Maven

1. Create a MySQL database named `sudhir_portfolio` (or set `DB_NAME`).
2. Copy `backend/.env.example` to `backend/.env` and fill in your values, then export them (or configure them as run/debug environment variables in your IDE).
3. Run:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

On first startup, an admin account is created automatically from `ADMIN_EMAIL` / `ADMIN_PASSWORD` (BCrypt-hashed). **Never commit real credentials** — they live only in your `.env` file, which is git-ignored.

### Gmail SMTP notes

`MAIL_USERNAME` / `MAIL_PASSWORD` must be a Gmail address and a **Google App Password** (not your normal Gmail password — App Passwords require 2-Step Verification to be enabled on the Google account).

---

## 3. Running the frontend

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`. In development, Vite proxies `/api` requests to `http://localhost:8080` (see `vite.config.js`), so no extra configuration is needed once the backend is running.

The public site also works **without** the backend running — it falls back to the same seed content (`frontend/src/data/seed.js`) that ships in the backend's `data.sql`, so you always see real, non-fake information either way.

To build for production:

```bash
npm run build
```

Output goes to `frontend/dist/`.

---

## 4. Admin CMS

- URL: `/admin/login`
- Sign in with the admin account created on backend startup (`ADMIN_EMAIL` / `ADMIN_PASSWORD`).
- From the dashboard you can manage **Projects, Experience, Skills, Education,** and **Messages** — all changes are persisted to MySQL and immediately reflected on the public site.
- The **Live Demo** button on a project card only appears once you add a real `liveDemoUrl` through the CMS.

---

## 5. REST API reference

| Method | Endpoint                  | Access  |
|--------|----------------------------|---------|
| POST   | `/api/auth/login`          | Public  |
| GET    | `/api/projects`            | Public  |
| GET    | `/api/projects/{id}`       | Public  |
| POST   | `/api/projects`            | Admin (JWT) |
| PUT    | `/api/projects/{id}`       | Admin (JWT) |
| DELETE | `/api/projects/{id}`       | Admin (JWT) |
| GET    | `/api/experience`          | Public  |
| POST/PUT/DELETE | `/api/experience[/{id}]` | Admin (JWT) |
| GET    | `/api/skills`              | Public  |
| POST/PUT/DELETE | `/api/skills[/{id}]`   | Admin (JWT) |
| GET    | `/api/education`           | Public  |
| POST/PUT/DELETE | `/api/education[/{id}]`| Admin (JWT) |
| POST   | `/api/contact`             | Public  |
| GET    | `/api/contact`             | Admin (JWT) |
| PATCH  | `/api/contact/{id}/read`   | Admin (JWT) |
| DELETE | `/api/contact/{id}`        | Admin (JWT) |

Admin endpoints require `Authorization: Bearer <JWT>` obtained from `/api/auth/login`.

---

## 6. Deployment

- **Frontend → Vercel**: set `VITE_API_URL` to your deployed backend's `/api` URL as a Vercel environment variable, then deploy the `frontend/` directory.
- **Backend → Render**: deploy `backend/` as a Docker web service (uses the included `Dockerfile`). Set all the same environment variables from `.env.example` in Render's dashboard.
- **Database**: use a managed MySQL instance (e.g. Render MySQL, PlanetScale, AWS RDS) and point `DB_HOST` / `DB_PORT` / `DB_NAME` / `DB_USERNAME` / `DB_PASSWORD` at it.
- Update `CORS_ALLOWED_ORIGINS` on the backend to your production frontend URL.

---

## 7. Tech stack summary

**Frontend:** React 18, Vite, Tailwind CSS, React Router, Axios
**Backend:** Java 17, Spring Boot 3, Spring Web, Spring Data JPA, Spring Security, JJWT, Spring Mail, MySQL Connector/J
**Architecture:** Controller → Service → Repository (layered, no over-engineering)
**Auth:** BCrypt password hashing + stateless JWT for the Admin CMS only — the public portfolio needs no login
**Infra:** Docker + Docker Compose, Vercel (frontend) + Render (backend) deployment-ready

---

## 8. Notes on content accuracy

Per the specification, this project contains **no invented information** about Sudhir Tiwari: all personal details, experience, education, and project descriptions come directly from the supplied specification document. Fields the spec explicitly left unfilled (LinkedIn, LeetCode, GeeksforGeeks profile URLs) are wired up in the code but shown as empty/placeholder until real URLs are added — either directly in `frontend/src/data/seed.js` or through the Admin CMS once backend content is populated.

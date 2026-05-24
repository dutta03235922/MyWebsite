# Avinash Dutta — Portfolio

Simple portfolio website with a downloadable CV (PDF) and a contact form.

Overview

This repository contains a small Express server and a static front-end for Avinash Dutta's portfolio. Features:
- Downloadable CV generated on-the-fly (`GET /cv.pdf`).
- Contact form that stores submissions to `submissions.json` (`POST /contact`).
- Health endpoint for deployments: `GET /health`.

Prerequisites

- Node.js >= 18
- npm
- (Optional) Docker for containerized runs

Run locally

1. Install dependencies

```bash
npm install
```

2. Start the server

```bash
npm start
```

3. Open in a browser

Open http://localhost:3000

Quick HTTP checks

```bash
# homepage
curl -I http://localhost:3000

# CV endpoint (should return PDF content-type)
curl -I http://localhost:3000/cv.pdf

# send a test contact submission
curl -s -X POST http://localhost:3000/contact \
	-H "Content-Type: application/json" \
	-d '{"name":"Test User","email":"test@example.com","message":"Hello"}' -w "\n%{http_code}\n"

# health
curl http://localhost:3000/health
```

Data storage

Contact submissions are appended to `submissions.json` in the repo root. This file is listed in `.gitignore` to avoid accidental commits of user data. For production, use a managed datastore or an email integration.

Docker (optional)

Build and run locally with Docker:

```bash
docker build -t avinash-portfolio .
docker run -p 3000:3000 avinash-portfolio
```

Deploying to a hosting service

- Render / Railway: Push this repo to GitHub, then create a new Web Service on Render or Railway and point it at the repo. Use build command `npm install` and start command `npm start`. Most platforms set `PORT` automatically.
- Docker-based hosts: push the image to a registry (Docker Hub, GitHub Container Registry) and deploy from there.

Preparing and pushing to GitHub (commands to run locally)

If you want me to push but prefer to run the push locally, run these commands from the repository root on your machine:

```bash
# Initialize (if needed), commit, and push to GitHub
git init
git add .
git commit -m "Add Avinash Dutta portfolio (Express backend, CV, contact form, Dockerfile)"
git branch -M main
git remote add origin https://github.com/dutta03235922/MyWebsite.git
git push -u origin main
```

Alternatively, with the GitHub CLI (preferred if you have it installed and authenticated):

```bash
gh auth login
gh repo create dutta03235922/MyWebsite --public --source=. --remote=origin --push
```

Notes and recommendations

- Add server-side validation and rate-limiting for the contact endpoint before heavy public traffic.
- Replace file-based `submissions.json` with a database or email integration for reliability.
- If you want, I can add a GitHub Actions workflow to build a Docker image and publish it to GitHub Container Registry — this requires repository secrets (GHCR token) which you would configure.

Contact me with how you'd like to proceed (I cannot push from here due to environment restrictions). 


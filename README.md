# UDAAN AI

### YOUR VOICE. YOUR CAREER. YOUR UDAAN.

UDAAN AI is a fresher-focused career assistance prototype designed to bring job exploration, resume creation and interview preparation into one platform.

Our goal is to make career preparation easier and more accessible for freshers from different educational backgrounds.

## Features

- Search sample jobs by job title, skills and location
- Voice-based job search in English and Marathi
- Save and remove jobs using browser local storage
- Resume builder with live preview
- Three professional resume templates: Modern, Classic and Minimal
- Generate and edit a professional resume summary
- Print resume or save it as PDF
- Interview preparation for HR, Java, Manual Testing and SQL
- Prepared sample interview answers and hints
- Save interview practice answers in the browser
- Responsive interface for desktop and mobile

## Technology Stack

- React
- JavaScript
- CSS
- Vite
- Browser Speech Recognition API
- Browser Local Storage API
- Docker

## Project Structure

```text
UDAAN-AI/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── Dockerfile
├── docker-compose.yml
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## How to Run Locally

1. Install Node.js.
2. Open the UDAAN AI project folder in VS Code.
3. Open the terminal.
4. Install the dependencies:

```bash
npm install
```

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL displayed in the terminal.

## Docker Setup

Make sure Docker Desktop is installed and running.

Build and start the application using:

```bash
docker compose up --build
```

To stop the Docker containers:

```bash
docker compose down
```

Refer to the Docker terminal output for the application URL and port.

## Current Prototype Limitations

- Job listings are sample demonstration data, not verified live vacancies.
- Voice recognition supports English and Marathi, depending on browser support and microphone permissions.
- Resume, saved-job and interview-answer data are stored in the current browser.
- Professional summary generation uses predefined local logic, not a live AI service.
- Interview preparation uses prepared sample answers; it does not provide AI scoring.
- No backend, user authentication or live job API is connected in this prototype.

## Future Scope

- Connect verified company career APIs.
- Add user accounts and cloud data storage.
- Introduce multilingual AI career guidance.
- Add secure resume downloads and profile management.
- Provide intelligent interview feedback and performance analysis.

## Purpose

UDAAN AI aims to make career preparation more accessible and approachable for freshers from different educational backgrounds and language preferences.

---

**UDAAN AI — Your Voice. Your Career. Your Udaan.**
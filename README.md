# Selenium to Playwright Code Converter

An AI-powered, production-ready code conversion platform designed to seamlessly migrate Selenium automation scripts into Playwright scripts.

![Aesthetics Mode](https://img.shields.io/badge/Design-Premium%20Dark-indigo)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20FastAPI%20%7C%20Express-blue)

## Features

- **Multi-Language Support**:
  - Source (Selenium): Java, Python, C#
  - Target (Playwright): TypeScript, JavaScript, Python
- **Monaco Code Editor**: Advanced editing capabilities with syntax highlighting, search/replace, paste, and drag-and-drop file upload.
- **Conversion Metrics**: Real-time evaluation of code complexity, AI confidence, and accuracy.
- **Detailed Explanations**: Deep AI analysis explaining what was converted and highlighting recommended Playwright locator strategies and best practices.
- **History Logs**: Instantly restore past conversions, search histories, and toggle favorites.
- **Database Backend**: SQLite database caching logs and settings.
- **Docker Ready**: Preconfigured containerization setup for deployment.

---

## Getting Started

### Prerequisites

- **Node.js**: v20 or higher
- **NPM**: v10 or higher
- **Gemini API Key**: (Optional, but recommended for AI features)

### Quick Start (Local Run)

1. Clone or download this repository.
2. Initialize environment variables in the backend:
   ```bash
   cp backend/.env.example backend/.env
   # Add your GEMINI_API_KEY in backend/.env
   ```
3. Start the Backend server:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
4. Start the Frontend development server:
   ```bash
   cd ../frontend
   npm install --legacy-peer-deps
   npm run dev
   ```
5. Open your browser to `http://localhost:3000`.

---

## Production Deployment (Docker Compose)

Launch both backend and frontend services using Docker Compose:

```bash
# Provide Gemini API key when starting composition
GEMINI_API_KEY="your-api-key" docker-compose up -d --build
```
Access the application at `http://localhost`.

---

## Documentation

- [User Guide](file:///c:/Users/Nagaraj/.antigravity-ide/Projects/SeleniumtoPlaywrightConverter/USER_GUIDE.md) - Learn how to convert files, customize locators, and manage configurations.
- [API Documentation](file:///c:/Users/Nagaraj/.antigravity-ide/Projects/SeleniumtoPlaywrightConverter/API.md) - REST API routes and payloads.
- [Architecture](file:///c:/Users/Nagaraj/.antigravity-ide/Projects/SeleniumtoPlaywrightConverter/ARCHITECTURE.md) - System layout, database models, and components.

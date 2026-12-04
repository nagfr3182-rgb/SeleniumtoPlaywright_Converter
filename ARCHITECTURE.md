# Architecture Overview

This project is laid out as a decoupled full-stack workspace:

## Monorepo Layout

```
.
├── backend/                  # Node.js + Express API
│   ├── src/
│   │   ├── index.ts          # Express server and router
│   │   ├── db.ts             # SQLite interface & tables
│   │   ├── converter.ts      # Gemini API connection
│   │   ├── db.test.ts        # Database tests
│   │   └── converter.test.ts # Converter fallback tests
│   ├── package.json
│   └── tsconfig.json
├── frontend/                 # React + Vite application
│   ├── src/
│   │   ├── components/       # Monaco Editor and Sidemenu UI
│   │   ├── App.tsx           # Workspaces dashboard controller
│   │   ├── index.css         # Tailwind & custom glassmorphism styling
│   │   └── main.tsx          # DOM mount
│   ├── nginx.conf            # Router mapping for Docker Nginx
│   └── package.json
├── samples/                  # Java/Python/C# test files
├── docker-compose.yml        # Docker composition setup
└── README.md
```

---

## Technical Stack & Decisions

1. **Express + TypeScript Backend**: Decoupled compiler server running on Node.js v20. It manages database schemas, API requests, and formats output structures.
2. **SQLite Database**: Schema migrations are run programmatically on server start. Stored schemas include:
   - `conversions` table: Keeps source, target, summary, analysis metrics, date, and bookmark states.
   - `settings` table: Key-value configuration pair storage (e.g., API keys, theme setups).
3. **Gemini API Integration**: Uses `@google/genai` library client. The converter script requests structured JSON output mapped to schema definitions:
   - Evaluates conversion accuracy, confidence levels, and maps locator patterns (e.g., matching element IDs, XPaths to role selectors).
   - Generates warnings when features are unsupported (e.g., remote grids, legacy applets).
4. **Vite React UI**: Employs Monaco Editor supporting custom themes, auto-completion, line numbers, and drag-and-drop file readers.

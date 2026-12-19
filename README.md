# 📝 MERN Notes Manager (Frigga)

A full-stack Notes Management App built with the **MERN stack** (MongoDB, Express, React, Node.js) supporting full CRUD operations.

## ✨ Features
- Create, view, edit, and delete notes
- Persistent storage in MongoDB
- Input validation (blocks empty/whitespace submissions)
- Error handling for invalid IDs and API failures
- Responsive, clean UI

## 🛠️ Tech Stack
- **Backend:** Node.js, Express, Mongoose, dotenv, cors
- **Frontend:** React (Vite), Axios, CSS
- **Database:** MongoDB
- **Tools:** Git, GitHub, Oxlint

## 🏗️ Architecture

```text
Frigga/
├── backend/
│   ├── models/Note.js       # Mongoose schema
│   ├── routes/notes.js      # CRUD API routes
│   ├── .env.example         # Env template
│   └── server.js            # Express + MongoDB setup
├── frontend/
│   ├── src/components/      # NoteForm.jsx, NoteList.jsx
│   ├── src/App.jsx          # State & API calls
│   └── vite.config.js       # Proxy /api → localhost:5000
└── .gitignore
```

**Flow:** React (`:5173`) → Vite proxy `/api` → Express (`:5000`) → Mongoose → MongoDB

## ⚙️ Setup & Run

### 1. Clone & Install
```bash
git clone https://github.com/Vidhi405/MERN-Stack-Frigga.git
cd MERN-Stack-Frigga
```

### 2. Backend
```bash
cd backend
npm install
```
Create `.env` (copy from `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/notesapp
```
Run:
```bash
npm run dev
```

### 3. Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

## 📸 Demo
*(Add 1–2 screenshots or a short screen recording of adding, editing, and deleting a note.)*

## 🤖 AI Development Experience
Built with AI assistance (DeepSeek). AI helped scaffold the MERN structure, explain the Vite proxy setup, and debug Git/GitHub issues. Manual work was required to run Vite interactively, test the app in the browser, verify MongoDB persistence, and confirm `.env`/`node_modules` stayed ignored before pushing.

## 🧪 Testing & Debugging

### Workflows Tested
| Workflow | Result |
|---|---|
| Create note | ✅ Saved & appears at top |
| Read / refresh | ✅ Persists from MongoDB |
| Edit note | ✅ Updates & resets form |
| Delete note | ✅ Removed from UI & DB |
| Empty state | ✅ Shows fallback message |
| Empty/whitespace input | ✅ Blocked |
| Invalid ID / API checks | ✅ Returns 400 / 404 |

### Bugs Fixed
- Added `try/catch` + `ObjectId.isValid()` in backend routes to prevent crashes on invalid IDs.
- Added frontend error handling for failed API requests.
- Added root `.gitignore` to exclude `**/.env` and `**/node_modules/`.
- Resolved GitHub push rejection with `git pull --rebase` and browser authentication.

### Known Limitations
- No user authentication (notes are global)
- No search, tags, or pagination
- No delete confirmation prompt
- No loading spinners
- Local MongoDB only; no automated test suite yet


## AI-Assisted Tasks

1. **Project Setup & Scaffolding:** Used AI to generate the initial MERN folder structure and boilerplate code.
2. **API Route Generation:** AI helped write the Express CRUD routes (`GET`, `POST`, `PUT`, `DELETE`) and Mongoose schema.
3. **Frontend Component Structure:** AI suggested splitting the UI into `NoteForm.jsx` and `NoteList.jsx` and provided the Axios integration.

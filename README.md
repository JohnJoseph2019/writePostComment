# writePostComment

A full-stack social application where users can write posts and leave comments. Organized as a unified monorepo with a React (Vite) frontend and a Node.js backend controlled from the root directory.

## Project Structure

```text
writePostComment/
├── backend/       # Node.js / Express API server
├── frontend/      # React + Vite client application
├── package.json   # Root control center scripts
└── README.md
```

## Tech Stack

- **Frontend:** React, React Router, Vite, React Icons
- **Backend:** Node.js, Express *(update if using another framework)*
- **Database:** MongoDB *(update or remove if not applicable)*
- **Dev Tooling:** Concurrently (runs frontend & backend simultaneously)

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation
Install all dependencies for the root control center, backend, and frontend with a single command from the root directory:

```bash
npm run install-all
```

### Environment Variables
Create a `.env` file inside the `backend/` folder (and `frontend/` if needed) with your configuration:

```env
PORT=5000
MONGO_URI=your_database_connection_string
```

### Running the Application
Start both the backend server and the Vite frontend simultaneously with live auto-reloading on save:

```bash
npm start
```

- **Frontend:** `http://localhost:5173`
- **Backend:** `http://localhost:5000` *(update port if different)*

## Available Root Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Runs backend and frontend concurrently with auto-reload |
| `npm run install-all` | Installs dependencies in root, `backend/`, and `frontend/` |
| `npm run backend` | Runs only the backend server |
| `npm run frontend` | Runs only the Vite frontend server |

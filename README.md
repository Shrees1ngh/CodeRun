# Standalone Code Execution Editor & Sandbox

A premium, interactive code execution environment supporting **Python, JavaScript, Java, C, and C++** with sandboxed compilation and execution.

This is a self-contained, standalone module extracted directly from the **NoobSyte** Learning Platform project. It contains only the code editor frontend and the Docker-based secure local compiler backend.

---

## Technical Features

1. **Vite + React Frontend:** Uses React (v19) and Vite for super-fast hot module replacement.
2. **Monaco Editor integration:** Embeds the full Monaco Editor (VS Code's core editor engine) with customized JetBrains Mono font, keyboard shortcuts (`Ctrl/Cmd + Enter` to run code), and multi-language syntax highlighting.
3. **Responsive IDE Layout:** Dual-resizing splitter panels:
   - Horizontal splitter between Monaco Editor and Console pane.
   - Vertical splitter between Output Console and Custom Inputs textarea.
4. **Secure Execution Sandbox:** Executes untrusted user code inside isolated Docker containers (using lightweight Alpine images: `python:3.10-alpine`, `node:18-alpine`, `eclipse-temurin:17-alpine`, `gcc:latest`).
5. **Strict Process & Resource Limits:**
   - CPU cap (`--cpus=0.5`).
   - Memory limits (`128MB` for Python, `512MB` for Java/Node.js to handle engine overhead).
   - Fork bomb protection (`--pids-limit=20`).
   - Network isolation (`--network=none` disables socket creation and reverse shell payloads).
   - Unprivileged execution (run as non-root user `1000:1000` with `--read-only` root filesystems).
6. **Input requirement detection:** Parses source code logic (detecting `Scanner`, `cin`, `input()`, `scanf`, etc.) to prompt users for custom inputs if missing, mitigating Time Limit Exceeded (TLE) hangs.

---

## Directory Structure

```text
code-editor-sandbox/
├── backend/
│   ├── localCompilerService.js # Secure Docker container executor
│   ├── server.js               # Node.js + Express app running compiler routes
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Render wrapper
│   │   ├── index.css           # Global typography & layout CSS Variables
│   │   ├── CodeEditor.jsx      # Standalone Monaco IDE state controller
│   │   ├── CodeEditor.css      # Core IDE stylesheet
│   │   └── main.jsx
│   ├── index.html              # FontAwesome & Fonts CDN assets
│   ├── vite.config.js
│   └── package.json
├── package.json                # Root concurrently setup scripts
└── README.md
```

---

## Setup & Running Guide

### 1. Prerequisites
Make sure you have the following installed on your laptop/PC:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (must be running for code execution to compile and run). Make sure you have pulled or have access to run container images:
  - `python:3.10-alpine`
  - `node:18-alpine`
  - `eclipse-temurin:17-alpine`
  - `gcc:latest`

### 2. Installation
Open your terminal/command prompt at the root directory of this folder (`C:\Projects\code-editor-sandbox`) and run:
```bash
npm run install:all
```
This script will automatically install all node packages for the root, backend, and frontend directories.

### 3. Run the Sandbox
Start both the React frontend and Express compiler backend concurrently by running:
```bash
npm run dev
```

- **Frontend website:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5000](http://localhost:5000)

### 4. Running a code snippet
1. Select your programming language from the dropdown menu at the top center.
2. Write your script in the editor.
3. Click the **Run** button (or press `Ctrl + Enter` in the editor) to execute the code inside the secure Docker containers!

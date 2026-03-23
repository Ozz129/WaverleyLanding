Initialize a clean React landing project inside the `projects/` directory.

Goal:
- Create a new React + TypeScript landing project scaffold.
- All generated projects must live inside `projects/`.
- Do not create projects at the workspace root.

Execution rules:
1. Inspect the workspace first.
2. Ensure a `projects/` folder exists at the root. Create it if missing.
3. Ask for or infer the project name.
4. Create the new app only inside:
   `projects/<project-name>`
5. If `projects/<project-name>` already exists, do not overwrite important files blindly.
6. Prefer Vite + React + TypeScript unless the workspace already follows another convention.
7. Create a clean base structure oriented to future landing generation.

Required structure inside the new project:
- src/
- src/components/
- src/components/sections/
- src/components/ui/
- src/pages/
- src/assets/
- src/styles/
- src/lib/

Base files to create or update:
- src/pages/Home.tsx
- src/App.tsx
- src/main.tsx
- src/styles/globals.css

Requirements:
- Keep the app minimal and clean
- No final landing content yet
- No marketing copy yet
- Minimal placeholder page only
- Ensure the project is ready for the landing generation skill

Output expectations:
- A working React + TypeScript project inside `projects/<project-name>`
- Brief summary of:
  - project path created
  - files created
  - files modified
  - commands run
  - anything relevant for the next landing-generation step
# AI Prompts Workflow - Sprint 5: Kanban Task Board

## 1. Setting up Drag and Drop
* **Prompt:** "karaao drag and drop"
* **AI Used:** Gemini
* **Outcome:** I wanted to implement the advanced drag-and-drop feature instead of using basic 'Move' buttons. Gemini walked me through using the `react-beautiful-dnd` library. It showed me how to set up `DragDropContext`, `Droppable`, and `Draggable`, and helped me write the `onDragEnd` function so the state updates correctly when I drop a task into a new column.

## 2. Fixing NPM Installation Errors
* **Prompt:** I uploaded a screenshot of my terminal showing an `ERESOLVE` dependency error.
* **AI Used:** Gemini
* **Outcome:** My installation for the drag-and-drop library kept failing. Gemini explained that Vite uses React 18, which was clashing with the older dnd library. It gave me the `--legacy-peer-deps` command to add to my npm install, which completely bypassed the error and installed it perfectly.

## 3. Fixing Code Glitches & Syntax Errors
* **Prompt:** Uploaded screenshots of VS Code showing multiple JSX errors and warnings in my files.
* **AI Used:** Gemini
* **Outcome:** I accidentally missed some closing tags while pasting and updating my code. Gemini quickly spotted the missing `</DragDropContext>` and `</div>` tags and gave me the clean code to replace it. It also advised me to remove `<React.StrictMode>` from my `main.jsx` so the drag animations wouldn't glitch out.
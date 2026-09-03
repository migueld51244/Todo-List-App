# Todo-List-App

A feature-rich, modular todo list application built with vanilla JavaScript and Webpack. Organize your tasks by projects with persistent local storage.

## Features

- **Project Management**: Create, rename, and delete projects to organize todos
- **Todo Management**: Add, edit, and delete todos with full details
- **Task Tracking**: Mark todos as complete with visual feedback (strikethrough)
- **Date Formatting**: Intuitive date picker with formatted display using `date-fns`
- **Priority Levels**: Assign priority levels to each todo (High, Medium, Low)
- **Persistent Storage**: All data saved to browser's LocalStorage—survives page refreshes
- **Notes Field**: Add additional notes to each todo for extra context
- **Active Project Highlighting**: Visual indication of the currently selected project

## Tech Stack

- **Frontend**: Vanilla JavaScript (ES6+ Modules)
- **Bundler**: Webpack 5 with dev server
- **Styling**: CSS
- **Storage**: Browser LocalStorage API
- **Dependencies**: 
  - `date-fns` - Date formatting and manipulation
- **Dev Tools**: Webpack CLI, webpack-dev-server, html-webpack-plugin, style-loader, css-loader

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/migueld51244/Todo-List-App.git
   cd Todo-List-App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:8080`

4. **Build for production**
   ```bash
   npm run build
   ```
   Output files will be in the `dist/` directory

## Usage

### Creating a Project
1. Click the "New Project" button
2. Enter a project name in the prompt
3. Press "Create" to add the project to your sidebar

### Managing Projects
- **Switch Projects**: Click on a project name in the left sidebar
- **Rename Project**: Click the "Rename" button next to a project and enter the new name
- **Delete Project**: Click the "Delete" button to remove a project and all its todos

### Creating a Todo
1. Select or create a project first
2. Click the "New Todo" button
3. Fill in the todo details:
   - **Task Name**: What needs to be done
   - **Description**: Brief explanation
   - **Priority**: High, Medium, or Low
   - **Due Date**: When it's due
   - **Notes**: Additional information
4. Click "Create" to save

### Managing Todos
- **Complete Todo**: Click the checkbox to mark as done (strikethrough appears)
- **Edit Todo**: Click "Edit" to modify todo details
- **Delete Todo**: Click "Delete" to remove the todo
- **Completed todos** show as crossed out and cannot be edited until unchecked

## Project Structure

```
src/
├── index.js                    # Entry point
├── template.html              # HTML template
├── modules/
│   ├── controller.js          # Event handlers & app logic
│   ├── state.js               # State management & getter/setter functions
│   ├── projects.js            # Project factory
│   ├── todos.js               # Todo factory
│   ├── localStorage.js        # Persistence layer
│   └── utils/
│       └── domHelper.js       # DOM creation utilities
├── ui/
│   ├── renderProjects.js      # Project list rendering
│   ├── renderTodos.js         # Todo list rendering
│   └── prompts.js             # Modal/prompt UI components
├── styles/
│   └── style.css              # Styling
└── assets/                    # Images and static files

dist/                          # Built files (generated)
webpack.config.js              # Webpack configuration
```

## How It Works

### Architecture
- **State Management**: Centralized state object stored in `modules/state.js` with getter/setter functions
- **Event Delegation**: Controllers use event delegation for efficient event handling
- **Data Persistence**: State automatically saves to LocalStorage after mutations
- **Modular Design**: Clear separation between data (state/modules), presentation (UI), and interaction (controller)

### Data Flow
1. User interacts with UI
2. Event listener in controller handles the action
3. State is modified via state manager functions
4. Changes saved to LocalStorage
5. UI re-renders to reflect new state

## Browser Support

Works in all modern browsers that support:
- ES6 Modules
- LocalStorage API
- Crypto.randomUUID()

## Future Enhancements

- [ ] Unit tests with Jest
- [ ] Drag-and-drop task reordering
- [ ] Task filtering and search
- [ ] Due date reminders/notifications
- [ ] Task categories and tags
- [ ] Dark mode toggle
- [ ] Recurring tasks
- [ ] Accessibility improvements (ARIA labels, keyboard navigation)

## Contributing
Feel free to fork this repo and improve it!

## Lesson Link
This project was part of The Odin Project Curricullum [Project: Todo List](https://www.theodinproject.com/lessons/node-path-javascript-todo-list)

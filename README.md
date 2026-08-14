# TaskFlow - React To-Do List

A simple and responsive To-Do List application built for React Assignment-1 using **React + Vite**.

## Features

- Add new tasks
- Mark tasks as completed or active
- Edit existing tasks
- Delete tasks
- Filter tasks by All, Active, and Completed
- Task counter
- Responsive and user-friendly UI
- Functional React components, state, props, and event handling

## Tech Stack

- React
- Vite
- JavaScript (JSX)
- CSS

## Project Structure

```text
react-todo-assignment/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ToDoItem.jsx
│   │   └── ToDoList.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Requirements

- Node.js 18+ recommended
- npm

## Installation

1. Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

2. Move into the project folder:

```bash
cd react-todo-assignment
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL shown by Vite in your browser.

## Production Build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## React Concepts Used

### Functional Components

The application is divided into `App`, `Header`, `ToDoList`, and `ToDoItem` functional components.

### State

The `App` component uses `useState` to manage the list of tasks, the new task input, and the selected filter.

### Props

The task data and task-management functions are passed from `App` to `ToDoList` and then to `ToDoItem` using props.

### Lists and Keys

`ToDoList` uses JavaScript's `map()` function to render tasks dynamically. Each task uses its unique `id` as its React `key`.

### Event Handling

The project handles events for:

- Adding tasks
- Completing/uncompleting tasks
- Editing tasks
- Deleting tasks
- Filtering tasks

## Assignment Checklist

- [x] React project created using Vite
- [x] App component
- [x] Header component
- [x] ToDoList component
- [x] ToDoItem component
- [x] State in App
- [x] Props between components
- [x] Dynamic list using map()
- [x] Unique key for every task
- [x] Add task
- [x] Complete task
- [x] Delete task
- [x] Edit task
- [x] Responsive styling
- [x] README instructions
- [ ] Push repository to GitHub

## Assignment Features

- Add new tasks
- Edit existing tasks
- Mark tasks as completed
- Delete tasks
- Filter tasks by status
- Responsive user interface

## Submission Note

Before submitting, make sure `node_modules` is not included in the repository. The provided `.gitignore` ignores it automatically.

# Task Manager - Interview Project

A mini task manager application built with Next.js, Zustand, and Tailwind CSS.

## Features

✅ **Add Tasks** - Create new tasks with title (required) and priority level (Low/Medium/High)  
✅ **List Tasks** - View all tasks with title, priority, and status (pending/done)  
✅ **Mark as Done** - Toggle task completion with a checkbox  
✅ **Filter Tasks** - Filter by All, Pending, or Done status  
✅ **Persistent Storage** - All tasks are automatically saved to localStorage and survive page refresh  
✅ **Delete Tasks** - Remove tasks you no longer need  

## Stack

- **Framework:** Next.js 14 (React 18)
- **State Management:** Zustand with localStorage persistence
- **Styling:** Tailwind CSS
- **Language:** TypeScript

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn installed

### Installation

1. Navigate to the project directory:
```bash
cd askfirst
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles with Tailwind
├── components/
│   ├── TaskForm.tsx        # Add new task form
│   ├── TaskList.tsx        # Display filtered tasks
│   └── FilterButtons.tsx   # Filter control buttons
└── store/
    └── taskStore.ts        # Zustand store with localStorage persistence
```

## How to Use

1. **Add a Task:** Enter a task title, select a priority (Low/Medium/High), and click "Add Task"
2. **Mark as Done:** Click the checkbox next to a task to mark it as complete
3. **Filter Tasks:** Use the filter buttons to view All, Pending, or Done tasks
4. **Delete Tasks:** Click the Delete button to remove a task
5. **Persist Data:** All changes are automatically saved to your browser's localStorage

## Building for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

1. Create a GitHub repository:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Deploy to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Deploy"
   - Your app will be live at a Vercel URL

## Technologies Used

- **Next.js** - React framework for production
- **React** - UI library
- **Zustand** - Simple state management with built-in persistence
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript

## Notes

- Tasks are stored in browser localStorage with the key `task-manager-store`
- The app works offline - data persists across sessions
- Priority levels are color-coded (Low=Blue, Medium=Yellow, High=Red)
- Status badges show whether tasks are Pending (Orange) or Done (Green)

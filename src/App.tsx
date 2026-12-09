import { useState } from "react";
import type { Task } from "./types";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";

const initialTasks: Task[] = [
  { id: "1", title: "Learn JSX", done: true },
  { id: "2", title: "Understand props", done: false },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // CREATE
  function addTask(title: string) {
    const newTask: Task = { id: crypto.randomUUID(), title, done: false };
    setTasks((prev) => [...prev, newTask]);
  }

  // UPDATE (flip done)
  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  // UPDATE (change title)
  function updateTitle(id: string, title: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
  }

  // DELETE
  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-3xl font-bold">Task Tracker</h1>
      <AddTaskForm onAdd={addTask} />
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onUpdateTitle={updateTitle}
      />
      <p className="mt-4 text-sm text-gray-500">
        {remaining} of {tasks.length} remaining
      </p>
    </main>
  );
}

export default App;

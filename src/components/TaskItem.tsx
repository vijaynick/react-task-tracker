import { useState } from "react";
import type { Task } from "../types";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => void;
};

function TaskItem({ task, onToggle, onDelete, onUpdateTitle }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function save() {
    const trimmed = draft.trim();
    if (trimmed) onUpdateTitle(task.id, trimmed);
    else setDraft(task.title);
    setIsEditing(false);
  }

  function cancel() {
    setDraft(task.title);
    setIsEditing(false);
  }

  return (
    <li className="flex items-center gap-3 rounded border p-3">
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />

      {isEditing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") cancel();
          }}
          className="flex-1 rounded border px-2 py-1"
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          className={`flex-1 ${task.done ? "text-gray-400 line-through" : ""}`}
        >
          {task.title}
        </span>
      )}

      <button
        onClick={() => onDelete(task.id)}
        className="text-sm text-red-600 hover:underline"
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;

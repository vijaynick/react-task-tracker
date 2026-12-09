import type { Task } from "../types";
import TaskItem from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => void;
};

function TaskList({ tasks, onToggle, onDelete, onUpdateTitle }: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="text-gray-500">No tasks yet. Add one above.</p>;
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdateTitle={onUpdateTitle}
        />
      ))}
    </ul>
  );
}

export default TaskList;

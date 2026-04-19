'use client';

import { Task } from '@/types/routine';
import { Check, X, Edit2, Clock } from 'lucide-react';
import { useState } from 'react';

interface TaskListProps {
  tasks: Task[];
  onToggleTask?: (taskId: string, completed: boolean) => void;
  onEditTask?: (task: Task) => void;
  onDeleteTask?: (taskId: string) => void;
  editable?: boolean;
}

export default function TaskList({
  tasks,
  onToggleTask,
  onEditTask,
  onDeleteTask,
  editable = false,
}: TaskListProps) {
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);

  const sortedTasks = [...tasks].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-3">
      {sortedTasks.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No tasks added yet</p>
        </div>
      ) : (
        sortedTasks.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition"
          >
            <div className="flex items-start gap-3">
              {/* Checkbox */}
              <button
                onClick={() => onToggleTask?.(task.id, !task.completed)}
                className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition ${
                  task.completed
                    ? 'bg-green-500 border-green-500'
                    : 'border-gray-300 hover:border-green-500'
                }`}
              >
                {task.completed && <Check size={16} className="text-white" />}
              </button>

              {/* Task Content */}
              <div className="flex-1 min-w-0">
                <h4
                  className={`text-sm font-medium transition ${
                    task.completed ? 'line-through text-gray-400' : 'text-gray-900'
                  }`}
                >
                  {task.title}
                </h4>
                {task.description && (
                  <p
                    className={`text-xs mt-1 transition ${
                      task.completed ? 'text-gray-300' : 'text-gray-600'
                    }`}
                  >
                    {task.description}
                  </p>
                )}

                {/* Task Details */}
                <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                  {task.duration && (
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>{task.duration} min</span>
                    </div>
                  )}
                  {task.completedAt && (
                    <div className="text-green-600">
                      ✓ Completed {new Date(task.completedAt).toLocaleDateString()}
                    </div>
                  )}
                </div>

                {/* Expandable Notes */}
                {task.notes && (
                  <div className="mt-3">
                    <button
                      onClick={() =>
                        setExpandedTaskId(expandedTaskId === task.id ? null : task.id)
                      }
                      className="text-xs text-blue-600 hover:underline"
                    >
                      {expandedTaskId === task.id ? 'Hide notes' : 'Show notes'}
                    </button>
                    {expandedTaskId === task.id && (
                      <div className="mt-2 p-3 bg-blue-50 rounded text-xs text-gray-700 border-l-2 border-blue-500">
                        {task.notes}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Actions */}
              {editable && (
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => onEditTask?.(task)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                    title="Edit task"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => onDeleteTask?.(task.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                    title="Delete task"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

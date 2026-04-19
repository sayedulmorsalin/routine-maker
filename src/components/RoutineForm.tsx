'use client';

import { Routine, RoutineFrequency, DayOfWeek, Task } from '@/types/routine';
import { useState, useEffect } from 'react';
import { generateTaskId } from '@/utils/routineHelpers';
import { Plus, X } from 'lucide-react';
import TaskList from './TaskList';

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
const DAYS_OF_WEEK: { label: string; value: DayOfWeek }[] = [
  { label: 'Monday', value: 'monday' },
  { label: 'Tuesday', value: 'tuesday' },
  { label: 'Wednesday', value: 'wednesday' },
  { label: 'Thursday', value: 'thursday' },
  { label: 'Friday', value: 'friday' },
  { label: 'Saturday', value: 'saturday' },
  { label: 'Sunday', value: 'sunday' },
];

interface RoutineFormProps {
  initialRoutine?: Routine;
  onSubmit: (routine: Routine) => Promise<void>;
  isLoading?: boolean;
}

export default function RoutineForm({ initialRoutine, onSubmit, isLoading }: RoutineFormProps) {
  const [formData, setFormData] = useState({
    title: initialRoutine?.title || '',
    description: initialRoutine?.description || '',
    category: initialRoutine?.category || '',
    color: initialRoutine?.color || COLORS[0],
    frequency: (initialRoutine?.schedule.frequency || 'daily') as RoutineFrequency,
    daysOfWeek: initialRoutine?.schedule.daysOfWeek || [],
    dayOfMonth: initialRoutine?.schedule.dayOfMonth || 1,
    customDays: initialRoutine?.schedule.customDays || 1,
    startDate: initialRoutine?.schedule.startDate
      ? new Date(initialRoutine.schedule.startDate).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0],
    remindersEnabled: initialRoutine?.reminders?.enabled || false,
    reminderTime: initialRoutine?.reminders?.timeBefore || 30,
    tasks: initialRoutine?.tasks || [],
  });

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleDayToggle = (day: DayOfWeek) => {
    setFormData(prev => ({
      ...prev,
      daysOfWeek: prev.daysOfWeek.includes(day)
        ? prev.daysOfWeek.filter(d => d !== day)
        : [...prev.daysOfWeek, day],
    }));
  };

  const addTask = () => {
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: generateTaskId(),
      title: newTaskTitle,
      order: formData.tasks.length,
      completed: false,
    };

    setFormData(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));
    setNewTaskTitle('');
  };

  const updateTask = (updatedTask: Task) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => (t.id === updatedTask.id ? updatedTask : t)),
    }));
    setEditingTask(null);
  };

  const deleteTask = (taskId: string) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== taskId),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const routine: Routine = {
      id: initialRoutine?.id || '',
      userId: initialRoutine?.userId || '',
      title: formData.title,
      description: formData.description,
      category: formData.category,
      color: formData.color,
      isActive: initialRoutine?.isActive ?? true,
      schedule: {
        frequency: formData.frequency,
        daysOfWeek: formData.frequency === 'weekly' ? formData.daysOfWeek : undefined,
        dayOfMonth: formData.frequency === 'monthly' ? parseInt(formData.dayOfMonth as any) : undefined,
        customDays: formData.frequency === 'custom' ? parseInt(formData.customDays as any) : undefined,
        startDate: new Date(formData.startDate),
      },
      tasks: formData.tasks,
      reminders: {
        enabled: formData.remindersEnabled,
        timeBefore: formData.reminderTime,
      },
      createdAt: initialRoutine?.createdAt || new Date(),
      updatedAt: new Date(),
    };

    await onSubmit(routine);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white rounded-lg p-6">
      {/* Basic Info */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Routine Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="e.g., Morning Routine"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Optional description"
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              placeholder="e.g., Health"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Color
            </label>
            <div className="flex gap-2">
              {COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, color }))}
                  className={`w-8 h-8 rounded-full border-2 transition ${
                    formData.color === color ? 'border-gray-800' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Schedule */}
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-900">Schedule</h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Frequency *
          </label>
          <select
            name="frequency"
            value={formData.frequency}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="custom">Custom</option>
          </select>
        </div>

        {/* Weekly Options */}
        {formData.frequency === 'weekly' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Days of Week
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {DAYS_OF_WEEK.map(day => (
                <label key={day.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.daysOfWeek.includes(day.value)}
                    onChange={() => handleDayToggle(day.value)}
                    className="rounded"
                  />
                  <span className="text-sm text-gray-700">{day.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Monthly Options */}
        {formData.frequency === 'monthly' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Day of Month
            </label>
            <input
              type="number"
              name="dayOfMonth"
              min="1"
              max="31"
              value={formData.dayOfMonth}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>
        )}

        {/* Custom Options */}
        {formData.frequency === 'custom' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Every X Days
            </label>
            <input
              type="number"
              name="customDays"
              min="1"
              value={formData.customDays}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Date
          </label>
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>
      </div>

      {/* Reminders */}
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-900">Reminders</h2>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="remindersEnabled"
            checked={formData.remindersEnabled}
            onChange={handleInputChange}
            className="rounded"
          />
          <span className="text-sm font-medium text-gray-700">Enable reminders</span>
        </label>

        {formData.remindersEnabled && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Remind me (minutes before)
            </label>
            <input
              type="number"
              name="reminderTime"
              min="5"
              step="5"
              value={formData.reminderTime}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>
        )}
      </div>

      {/* Tasks */}
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-900">Tasks</h2>

        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              placeholder="Add a new task..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
            <button
              type="button"
              onClick={addTask}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition"
            >
              <Plus size={18} />
              Add
            </button>
          </div>

          {editingTask && (
            <TaskEditForm
              task={editingTask}
              onSave={updateTask}
              onCancel={() => setEditingTask(null)}
            />
          )}

          <TaskList
            tasks={formData.tasks}
            editable={true}
            onEditTask={setEditingTask}
            onDeleteTask={deleteTask}
          />
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-3 border-t pt-6">
        <button
          type="submit"
          disabled={isLoading || !formData.title}
          className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg font-medium transition"
        >
          {isLoading ? 'Saving...' : 'Save Routine'}
        </button>
      </div>
    </form>
  );
}

// Task Edit Form Component
function TaskEditForm({
  task,
  onSave,
  onCancel,
}: {
  task: Task;
  onSave: (task: Task) => void;
  onCancel: () => void;
}) {
  const [editData, setEditData] = useState(task);

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
      <h3 className="font-medium text-gray-900">Edit Task</h3>

      <input
        type="text"
        value={editData.title}
        onChange={(e) => setEditData({ ...editData, title: e.target.value })}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
        placeholder="Task title"
      />

      <textarea
        value={editData.description || ''}
        onChange={(e) => setEditData({ ...editData, description: e.target.value })}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
        placeholder="Task description"
        rows={2}
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          type="number"
          value={editData.duration || ''}
          onChange={(e) => setEditData({ ...editData, duration: e.target.value ? parseInt(e.target.value) : undefined })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          placeholder="Duration (min)"
        />
      </div>

      <textarea
        value={editData.notes || ''}
        onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
        placeholder="Notes"
        rows={2}
      />

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onSave(editData)}
          className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded-lg font-medium transition"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

'use client';

import { Routine } from '@/types/routine';
import { formatRoutineFrequency, getNextRoutineOccurrence } from '@/utils/routineHelpers';
import { format } from 'date-fns';
import { Calendar, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { memo } from 'react';

interface RoutineCardProps {
  routine: Routine;
  onDelete?: (id: string) => void;
  onToggle?: (id: string, active: boolean) => void;
}

const RoutineCard = memo(function RoutineCard({ routine, onDelete, onToggle }: RoutineCardProps) {
  const nextOccurrence = getNextRoutineOccurrence(routine);
  const completedTasks = routine.tasks.filter(t => t.completed).length;
  const totalTasks = routine.tasks.length;
  const completionPercent = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: routine.color || '#3b82f6' }}
            />
            <h3 className="text-lg font-semibold text-gray-900">{routine.title}</h3>
          </div>
          {routine.description && (
            <p className="text-sm text-gray-600">{routine.description}</p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onToggle?.(routine.id, !routine.isActive)}
            className={`px-3 py-1 rounded text-sm font-medium transition ${
              routine.isActive
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            {routine.isActive ? 'Active' : 'Inactive'}
          </button>
        </div>
      </div>

      {/* Schedule Info */}
      <div className="space-y-2 mb-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Calendar size={16} />
          <span>{formatRoutineFrequency(routine.schedule.frequency, routine.schedule.daysOfWeek)}</span>
        </div>
        {nextOccurrence && (
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>Next: {format(nextOccurrence, 'MMM dd, yyyy')}</span>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm text-gray-600">
            {completedTasks}/{totalTasks} tasks
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      {/* Category */}
      {routine.category && (
        <div className="mb-4">
          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
            {routine.category}
          </span>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t">
        <Link
          href={`/routines/${routine.id}`}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded text-center text-sm font-medium transition"
        >
          View Details
        </Link>
        <Link
          href={`/routines/${routine.id}/edit`}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded text-center text-sm font-medium transition"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete?.(routine.id)}
          className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 rounded text-sm font-medium transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
});

export default RoutineCard;

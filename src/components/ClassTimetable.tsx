'use client';

import { ClassSchedule, DayOfWeek } from '@/types/routine';
import { Clock, MapPin, User, Trash2, Edit2 } from 'lucide-react';
import { useState } from 'react';
import ClassDetailView from './ClassDetailView';

const DAYS: { label: string; value: DayOfWeek }[] = [
  { label: 'Monday', value: 'monday' },
  { label: 'Tuesday', value: 'tuesday' },
  { label: 'Wednesday', value: 'wednesday' },
  { label: 'Thursday', value: 'thursday' },
  { label: 'Friday', value: 'friday' },
  { label: 'Saturday', value: 'saturday' },
  { label: 'Sunday', value: 'sunday' },
];

const TIME_SLOTS = Array.from({ length: 18 }, (_, i) => {
  const hour = 6 + i;
  return {
    hour,
    display: `${String(hour).padStart(2, '0')}:00`,
  };
});

interface ClassTimetableProps {
  classes: ClassSchedule[];
  onEdit?: (classSchedule: ClassSchedule) => void;
  onDelete?: (classId: string) => void;
}

export default function ClassTimetable({ classes, onEdit, onDelete }: ClassTimetableProps) {
  const [selectedClass, setSelectedClass] = useState<ClassSchedule | null>(null);

  const getClassesInSlot = (day: DayOfWeek, hour: number) => {
    return classes.filter(c => {
      if (!c.daysOfWeek.includes(day) || !c.isActive) return false;
      const [startHour] = c.startTime.split(':').map(Number);
      const [endHour] = c.endTime.split(':').map(Number);
      return startHour <= hour && hour < endHour;
    });
  };

  const getSlotStyle = (classSchedule: ClassSchedule) => {
    const [startHour] = classSchedule.startTime.split(':').map(Number);
    const [endHour] = classSchedule.endTime.split(':').map(Number);
    return {
      gridRowStart: startHour - 5,
      gridRowEnd: `span ${endHour - startHour}`,
    };
  };

  const COLORS = [
    'bg-blue-50 border-blue-300',
    'bg-green-50 border-green-300',
    'bg-purple-50 border-purple-300',
    'bg-pink-50 border-pink-300',
    'bg-yellow-50 border-yellow-300',
    'bg-indigo-50 border-indigo-300',
  ];

  const getColorClass = (index: number) => COLORS[index % COLORS.length];

  return (
    <>
      <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
        <div className="inline-block min-w-full">
          {/* Header */}
          <div className="grid grid-cols-8 bg-gray-50 border-b border-gray-200">
            <div className="col-span-1 p-3 font-semibold text-sm text-gray-700 border-r border-gray-200">
              Time
            </div>
            {DAYS.map(day => (
              <div
                key={day.value}
                className="col-span-1 p-3 font-semibold text-sm text-gray-700 text-center border-r border-gray-200 last:border-r-0"
              >
                {day.label}
              </div>
            ))}
          </div>

          {/* Time Slots Grid */}
          {TIME_SLOTS.map(slot => (
            <div key={slot.hour} className="grid grid-cols-8 border-b border-gray-200 last:border-b-0">
              {/* Time Label */}
              <div className="col-span-1 p-3 text-xs font-medium text-gray-600 bg-gray-50 border-r border-gray-200">
                {slot.display}
              </div>

              {/* Day Cells */}
              {DAYS.map(day => {
                const classesInSlot = getClassesInSlot(day.value, slot.hour);
                const isOccupied = classesInSlot.length > 0;

                return (
                  <div
                    key={`${day.value}-${slot.hour}`}
                    className={`col-span-1 p-2 border-r border-gray-200 last:border-r-0 relative min-h-16 ${
                      isOccupied ? '' : 'bg-white hover:bg-gray-50'
                    }`}
                  >
                    {classesInSlot.map((cls, idx) => (
                      <div
                        key={cls.id}
                        className={`absolute inset-0 p-2 border border-2 rounded text-xs overflow-hidden cursor-pointer hover:shadow-lg transition group ${getColorClass(
                          idx
                        )}`}
                        style={getSlotStyle(cls)}
                        onClick={() => setSelectedClass(cls)}
                      >
                        <div className="font-semibold text-gray-900 truncate">
                          {cls.courseCode} - {cls.courseTitle.substring(0, 20)}...
                        </div>
                        <div className="flex items-center gap-1 text-gray-700 mt-1">
                          <User size={12} />
                          <span className="truncate">{cls.teachers.join(', ')}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-700">
                          <MapPin size={12} />
                          <span>{cls.classrooms.join(', ')}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-700">
                          <Clock size={12} />
                          <span>
                            {cls.startTime} - {cls.endTime}
                          </span>
                        </div>
                        {cls.numberOfStudents && (
                          <div className="text-gray-600 mt-1 text-xs">
                            Students: {cls.numberOfStudents}
                          </div>
                        )}
                        {cls.breaks.length > 0 && (
                          <div className="text-gray-600 mt-1 text-xs">
                            {cls.breaks.length} break(s)
                          </div>
                        )}

                        {/* Action buttons - visible on hover */}
                        <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition flex gap-1">
                          {onEdit && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onEdit(cls);
                              }}
                              className="p-1 bg-blue-500 hover:bg-blue-600 text-white rounded"
                              title="Edit"
                            >
                              <Edit2 size={14} />
                            </button>
                          )}
                          {onDelete && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (
                                  confirm(
                                    `Delete class "${cls.courseCode}"?`
                                  )
                                ) {
                                  onDelete(cls.id);
                                }
                              }}
                              className="p-1 bg-red-500 hover:bg-red-600 text-white rounded"
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedClass && (
        <ClassDetailView
          classSchedule={selectedClass}
          onClose={() => setSelectedClass(null)}
        />
      )}
    </>
  );
}
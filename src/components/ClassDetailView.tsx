'use client';

import { ClassSchedule } from '@/types/routine';
import { Clock, User, MapPin, Users, X } from 'lucide-react';

interface ClassDetailViewProps {
  classSchedule: ClassSchedule;
  onClose: () => void;
}

export default function ClassDetailView({ classSchedule, onClose }: ClassDetailViewProps) {
  const calculateDuration = () => {
    const [startHour, startMin] = classSchedule.startTime.split(':').map(Number);
    const [endHour, endMin] = classSchedule.endTime.split(':').map(Number);
    const startTotalMin = startHour * 60 + startMin;
    const endTotalMin = endHour * 60 + endMin;
    const duration = endTotalMin - startTotalMin;

    // Subtract break durations
    const breakDuration = classSchedule.breaks.reduce((acc, brk) => {
      const [brkStartHour, brkStartMin] = brk.startTime.split(':').map(Number);
      const [brkEndHour, brkEndMin] = brk.endTime.split(':').map(Number);
      const brkTotalStart = brkStartHour * 60 + brkStartMin;
      const brkTotalEnd = brkEndHour * 60 + brkEndMin;
      return acc + (brkTotalEnd - brkTotalStart);
    }, 0);

    return duration - breakDuration;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Class Details</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded transition"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Course Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Course Information</h3>
            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Course Code</p>
                <p className="font-semibold text-gray-900">{classSchedule.courseCode}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Section</p>
                <p className="font-semibold text-gray-900">{classSchedule.section}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-gray-600">Course Title</p>
                <p className="font-semibold text-gray-900">{classSchedule.courseTitle}</p>
              </div>
              {classSchedule.batch && (
                <div>
                  <p className="text-sm text-gray-600">Batch</p>
                  <p className="font-semibold text-gray-900">{classSchedule.batch}</p>
                </div>
              )}
            </div>
          </div>

          {/* Teachers */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <User size={20} />
              Teachers
            </h3>
            <div className="space-y-2">
              {classSchedule.teachers.map((teacher, idx) => (
                <div key={idx} className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                  {teacher}
                </div>
              ))}
            </div>
          </div>

          {/* Classrooms */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <MapPin size={20} />
              Classrooms
            </h3>
            <div className="space-y-2">
              {classSchedule.classrooms.map((classroom, idx) => (
                <div key={idx} className="bg-green-50 p-3 rounded-lg border border-green-200">
                  {classroom}
                </div>
              ))}
            </div>
          </div>

          {/* Schedule */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Clock size={20} />
              Schedule
            </h3>
            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Days</p>
                <p className="font-semibold text-gray-900">
                  {classSchedule.daysOfWeek.map(d => d.charAt(0).toUpperCase() + d.slice(1)).join(', ')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Time</p>
                <p className="font-semibold text-gray-900">
                  {classSchedule.startTime} - {classSchedule.endTime}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Duration (excluding breaks)</p>
                <p className="font-semibold text-gray-900">{calculateDuration()} minutes</p>
              </div>
            </div>
          </div>

          {/* Breaks */}
          {classSchedule.breaks.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Breaks/Recesses</h3>
              <div className="space-y-2">
                {classSchedule.breaks.map((brk, idx) => (
                  <div key={brk.id} className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                    <div className="font-semibold text-gray-900">{brk.name}</div>
                    <div className="text-sm text-gray-600 mt-1">
                      {brk.startTime} - {brk.endTime}
                      {' '}
                      <span className="font-medium">
                        ({Math.round((parseInt(brk.endTime.split(':')[0]) * 60 + parseInt(brk.endTime.split(':')[1]) - parseInt(brk.startTime.split(':')[0]) * 60 - parseInt(brk.startTime.split(':')[1])) / 60 * 100) / 100} min)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Student Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Users size={20} />
              Student Information
            </h3>
            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
              {classSchedule.numberOfStudents && (
                <div>
                  <p className="text-sm text-gray-600">Number of Students</p>
                  <p className="font-semibold text-gray-900">{classSchedule.numberOfStudents}</p>
                </div>
              )}
              {classSchedule.capacity && (
                <div>
                  <p className="text-sm text-gray-600">Room Capacity</p>
                  <p className="font-semibold text-gray-900">{classSchedule.capacity}</p>
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          {classSchedule.notes && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Notes</h3>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-gray-700 whitespace-pre-wrap">{classSchedule.notes}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

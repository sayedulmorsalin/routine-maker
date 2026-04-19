'use client';

import { ClassSchedule, DayOfWeek, ClassBreak } from '@/types/routine';
import { useState } from 'react';
import { Plus, X } from 'lucide-react';

const DAYS_OF_WEEK: { label: string; value: DayOfWeek }[] = [
  { label: 'Monday', value: 'monday' },
  { label: 'Tuesday', value: 'tuesday' },
  { label: 'Wednesday', value: 'wednesday' },
  { label: 'Thursday', value: 'thursday' },
  { label: 'Friday', value: 'friday' },
  { label: 'Saturday', value: 'saturday' },
  { label: 'Sunday', value: 'sunday' },
];

interface ClassFormProps {
  initialClass?: ClassSchedule;
  onSubmit: (classSchedule: ClassSchedule) => Promise<void>;
  isLoading?: boolean;
}

export default function ClassForm({ initialClass, onSubmit, isLoading }: ClassFormProps) {
  const [formData, setFormData] = useState({
    courseCode: initialClass?.courseCode || '',
    courseTitle: initialClass?.courseTitle || '',
    teachers: initialClass?.teachers || [''],
    classrooms: initialClass?.classrooms || [''],
    section: initialClass?.section || '',
    batch: initialClass?.batch || '',
    daysOfWeek: initialClass?.daysOfWeek || ['monday'],
    startTime: initialClass?.startTime || '09:00',
    endTime: initialClass?.endTime || '11:00',
    breaks: initialClass?.breaks || [],
    capacity: initialClass?.capacity || '',
    numberOfStudents: initialClass?.numberOfStudents || '',
    notes: initialClass?.notes || '',
  });

  const [newBreakName, setNewBreakName] = useState('');
  const [newBreakStart, setNewBreakStart] = useState('10:00');
  const [newBreakEnd, setNewBreakEnd] = useState('10:15');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTeacherChange = (index: number, value: string) => {
    const newTeachers = [...formData.teachers];
    newTeachers[index] = value;
    setFormData(prev => ({ ...prev, teachers: newTeachers }));
  };

  const addTeacher = () => {
    setFormData(prev => ({
      ...prev,
      teachers: [...prev.teachers, ''],
    }));
  };

  const removeTeacher = (index: number) => {
    setFormData(prev => ({
      ...prev,
      teachers: prev.teachers.filter((_, i) => i !== index),
    }));
  };

  const handleClassroomChange = (index: number, value: string) => {
    const newClassrooms = [...formData.classrooms];
    newClassrooms[index] = value;
    setFormData(prev => ({ ...prev, classrooms: newClassrooms }));
  };

  const addClassroom = () => {
    setFormData(prev => ({
      ...prev,
      classrooms: [...prev.classrooms, ''],
    }));
  };

  const removeClassroom = (index: number) => {
    setFormData(prev => ({
      ...prev,
      classrooms: prev.classrooms.filter((_, i) => i !== index),
    }));
  };

  const addBreak = () => {
    if (!newBreakName.trim()) {
      alert('Please enter a break name');
      return;
    }

    const newBreak: ClassBreak = {
      id: `break-${Date.now()}`,
      name: newBreakName,
      startTime: newBreakStart,
      endTime: newBreakEnd,
    };

    setFormData(prev => ({
      ...prev,
      breaks: [...prev.breaks, newBreak],
    }));

    setNewBreakName('');
    setNewBreakStart('10:00');
    setNewBreakEnd('10:15');
  };

  const removeBreak = (breakId: string) => {
    setFormData(prev => ({
      ...prev,
      breaks: prev.breaks.filter(b => b.id !== breakId),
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

  const calculateDuration = () => {
    const [startHour, startMin] = formData.startTime.split(':').map(Number);
    const [endHour, endMin] = formData.endTime.split(':').map(Number);
    const startTotalMin = startHour * 60 + startMin;
    const endTotalMin = endHour * 60 + endMin;
    const duration = endTotalMin - startTotalMin;

    // Subtract break durations
    const breakDuration = formData.breaks.reduce((acc, brk) => {
      const [brkStartHour, brkStartMin] = brk.startTime.split(':').map(Number);
      const [brkEndHour, brkEndMin] = brk.endTime.split(':').map(Number);
      const brkTotalStart = brkStartHour * 60 + brkStartMin;
      const brkTotalEnd = brkEndHour * 60 + brkEndMin;
      return acc + (brkTotalEnd - brkTotalStart);
    }, 0);

    return duration - breakDuration;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.daysOfWeek.length === 0) {
      alert('Please select at least one day of the week');
      return;
    }

    if (!formData.teachers.some(t => t.trim())) {
      alert('Please add at least one teacher');
      return;
    }

    if (!formData.classrooms.some(c => c.trim())) {
      alert('Please add at least one classroom');
      return;
    }

    const classSchedule: ClassSchedule = {
      id: initialClass?.id || '',
      userId: initialClass?.userId || '',
      courseCode: formData.courseCode,
      courseTitle: formData.courseTitle,
      teachers: formData.teachers.filter(t => t.trim()),
      classrooms: formData.classrooms.filter(c => c.trim()),
      section: formData.section,
      batch: formData.batch,
      daysOfWeek: formData.daysOfWeek,
      startTime: formData.startTime,
      endTime: formData.endTime,
      breaks: formData.breaks,
      capacity: formData.capacity ? parseInt(formData.capacity as any) : undefined,
      numberOfStudents: formData.numberOfStudents ? parseInt(formData.numberOfStudents as any) : undefined,
      isActive: initialClass?.isActive ?? true,
      notes: formData.notes || undefined,
      createdAt: initialClass?.createdAt || new Date(),
      updatedAt: new Date(),
    };

    await onSubmit(classSchedule);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white rounded-lg p-6">
      {/* Course Info */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Course Information</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Course Code *
            </label>
            <input
              type="text"
              name="courseCode"
              value={formData.courseCode}
              onChange={handleInputChange}
              placeholder="e.g., SE 212"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Section *
            </label>
            <input
              type="text"
              name="section"
              value={formData.section}
              onChange={handleInputChange}
              placeholder="e.g., Section A"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course Title *
          </label>
          <input
            type="text"
            name="courseTitle"
            value={formData.courseTitle}
            onChange={handleInputChange}
            placeholder="e.g., Software Requirement Specifications & Analysis"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Batch (Optional)
          </label>
          <input
            type="text"
            name="batch"
            value={formData.batch}
            onChange={handleInputChange}
            placeholder="e.g., 2024-2025"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>
      </div>

      {/* Teachers */}
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-900">Teachers</h2>

        <div className="space-y-2">
          {formData.teachers.map((teacher, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                type="text"
                value={teacher}
                onChange={(e) => handleTeacherChange(idx, e.target.value)}
                placeholder="Teacher name"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              />
              {formData.teachers.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeTeacher(idx)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addTeacher}
          className="w-full py-2 border border-dashed border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          Add Another Teacher
        </button>
      </div>

      {/* Classrooms */}
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-900">Classrooms</h2>

        <div className="space-y-2">
          {formData.classrooms.map((classroom, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                type="text"
                value={classroom}
                onChange={(e) => handleClassroomChange(idx, e.target.value)}
                placeholder="Classroom or Room number"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              />
              {formData.classrooms.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeClassroom(idx)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addClassroom}
          className="w-full py-2 border border-dashed border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          Add Another Classroom
        </button>
      </div>

      {/* Schedule */}
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-900">Schedule</h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Days of Week *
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

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Time *
            </label>
            <input
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Time *
            </label>
            <input
              type="time"
              name="endTime"
              value={formData.endTime}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration
            </label>
            <div className="px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 font-medium">
              {calculateDuration()} min
            </div>
          </div>
        </div>
      </div>

      {/* Breaks */}
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-900">Breaks/Recesses</h2>

        {formData.breaks.length > 0 && (
          <div className="space-y-2 mb-4">
            {formData.breaks.map(brk => (
              <div
                key={brk.id}
                className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg"
              >
                <div>
                  <div className="font-medium text-gray-900">{brk.name}</div>
                  <div className="text-sm text-gray-600">
                    {brk.startTime} - {brk.endTime}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeBreak(brk.id)}
                  className="p-2 text-red-600 hover:bg-red-100 rounded transition"
                >
                  <X size={18} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="p-4 border border-gray-300 rounded-lg bg-gray-50 space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Break Name
            </label>
            <input
              type="text"
              value={newBreakName}
              onChange={(e) => setNewBreakName(e.target.value)}
              placeholder="e.g., Tea Break, Lunch Break"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Time
              </label>
              <input
                type="time"
                value={newBreakStart}
                onChange={(e) => setNewBreakStart(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Time
              </label>
              <input
                type="time"
                value={newBreakEnd}
                onChange={(e) => setNewBreakEnd(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={addBreak}
            className="w-full py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Add Break
          </button>
        </div>
      </div>

      {/* Additional Info */}
      <div className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-900">Additional Information</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Capacity (Optional)
            </label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleInputChange}
              placeholder="e.g., 50"
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Number of Students (Optional)
            </label>
            <input
              type="number"
              name="numberOfStudents"
              value={formData.numberOfStudents}
              onChange={handleInputChange}
              placeholder="e.g., 46"
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notes
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            placeholder="Add any additional notes"
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-3 border-t pt-6">
        <button
          type="submit"
          disabled={isLoading || !formData.courseCode || !formData.courseTitle}
          className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg font-medium transition"
        >
          {isLoading ? 'Saving...' : 'Save Class'}
        </button>
      </div>
    </form>
  );
}

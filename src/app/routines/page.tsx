'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Edit2, Trash2 } from 'lucide-react';
import { getGeneratedRoutines, updateGeneratedRoutine } from '@/services/routineService';
import ClassTimetable from '@/components/ClassTimetable';

const USERID = 'default-user';

export default function GeneratedRoutinesPage() {
  const [routines, setRoutines] = useState<any[]>([]);
  const [selectedRoutine, setSelectedRoutine] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRoutines();
  }, []);

  const loadRoutines = async () => {
    try {
      setLoading(true);
      const data = await getGeneratedRoutines(USERID);
      setRoutines(data);
      if (data.length > 0) {
        setSelectedRoutine(data[0]);
      }
    } catch (error) {
      console.error('Error loading routines:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (classSchedule: any) => {
    window.location.href = `/classes/${classSchedule.id}/edit`;
  };

  const handleDelete = async (classId: string) => {
    if (!confirm('Delete this class?')) return;
    
    if (selectedRoutine) {
      const updated = {
        ...selectedRoutine,
        classes: selectedRoutine.classes.filter((c: any) => c.id !== classId),
      };
      try {
        await updateGeneratedRoutine(selectedRoutine.id, updated);
        setSelectedRoutine(updated);
      } catch (error) {
        console.error('Error deleting class:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <Link
          href="/setup"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Setup
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Routines List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-900">Generated Routines</h2>
              </div>
              <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                {routines.length === 0 ? (
                  <div className="p-4 text-sm text-gray-600 text-center">
                    No routines generated yet.{' '}
                    <Link href="/setup/generate" className="text-blue-600 hover:underline">
                      Generate now
                    </Link>
                  </div>
                ) : (
                  routines.map(routine => (
                    <button
                      key={routine.id}
                      onClick={() => setSelectedRoutine(routine)}
                      className={`w-full text-left p-4 transition-colors ${
                        selectedRoutine?.id === routine.id
                          ? 'bg-blue-50 border-l-4 border-blue-600'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="font-semibold text-gray-900 text-sm">{routine.name}</div>
                      <div className="text-xs text-gray-600 mt-1">
                        {routine.classes?.length || 0} classes
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Routine Details */}
          <div className="lg:col-span-3">
            {selectedRoutine ? (
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedRoutine.name}</h2>
                      <p className="text-gray-600 text-sm mt-1">
                        Version {selectedRoutine.versionNumber} • {selectedRoutine.classes?.length || 0} classes
                      </p>
                    </div>
                    <Link
                      href="/setup/generate"
                      className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Generate More Versions
                    </Link>
                  </div>
                </div>

                {selectedRoutine.classes && selectedRoutine.classes.length > 0 ? (
                  <ClassTimetable
                    classes={selectedRoutine.classes}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ) : (
                  <div className="p-8 text-center text-gray-600">
                    No classes in this routine
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-600 mb-4">No routine selected</p>
                <Link
                  href="/setup/generate"
                  className="inline-block px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
                >
                  Generate Routines
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

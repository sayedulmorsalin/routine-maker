'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Trash2, Plus, X } from 'lucide-react';
import {
  getCourseRequirements,
  createCourseRequirement,
  deleteCourseRequirement,
  getCourses,
  getBatches,
  getSections,
} from '@/services/routineService';

const USERID = 'default-user';

interface Requirement {
  id: string;
  courseId: string;
  batchId: string;
  sectionId: string;
  frequency: number;
  courseName?: string;
  batchName?: string;
  sectionName?: string;
}

export default function CourseRequirementsPage() {
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [sections, setSections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ courseId: '', batchId: '', sectionId: '', frequency: 2 });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [reqs, courses, batches, sections] = await Promise.all([
        getCourseRequirements(USERID),
        getCourses(USERID),
        getBatches(USERID),
        getSections(USERID),
      ]);

      // Enrich requirements with names
      const enriched = reqs.map(r => ({
        ...r,
        courseName: courses.find(c => c.id === r.courseId)?.title,
        batchName: batches.find(b => b.id === r.batchId)?.name,
        sectionName: sections.find(s => s.id === r.sectionId)?.name,
      }));

      setRequirements(enriched);
      setCourses(courses);
      setBatches(batches);
      setSections(sections);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);

      if (!formData.courseId || !formData.batchId || !formData.sectionId) {
        alert('Please fill in all fields');
        return;
      }

      await createCourseRequirement({
        userId: USERID,
        courseId: formData.courseId,
        batchId: formData.batchId,
        sectionId: formData.sectionId,
        frequency: formData.frequency,
      });

      setFormData({ courseId: '', batchId: '', sectionId: '', frequency: 2 });
      setShowForm(false);
      await loadData();
    } catch (error) {
      console.error('Error saving:', error);
      alert('Error saving. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Remove this requirement?')) {
      try {
        await deleteCourseRequirement(id);
        await loadData();
      } catch (error) {
        console.error('Error deleting:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/setup?tab=manage"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Setup
        </Link>

        <div className="bg-white rounded-lg shadow-md p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Course Requirements</h1>
              <p className="text-gray-600 mt-1">Define which courses are needed for each batch/section</p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Requirement
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Add Course Requirement</h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Course *
                  </label>
                  <select
                    value={formData.courseId}
                    onChange={e => setFormData({ ...formData, courseId: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Course</option>
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.code} - {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Batch *
                  </label>
                  <select
                    value={formData.batchId}
                    onChange={e => setFormData({ ...formData, batchId: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Batch</option>
                    {batches.map(b => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Section *
                  </label>
                  <select
                    value={formData.sectionId}
                    onChange={e => setFormData({ ...formData, sectionId: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Section</option>
                    {sections.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Frequency (times per week)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="7"
                    value={formData.frequency}
                    onChange={e => setFormData({ ...formData, frequency: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="md:col-span-2 flex gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
                  >
                    {saving ? 'Saving...' : 'Add Requirement'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* List */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Course</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Batch</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Section</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-900">Frequency</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-600">
                      Loading...
                    </td>
                  </tr>
                ) : requirements.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-600">
                      No requirements added yet. Click "Add Requirement" to get started.
                    </td>
                  </tr>
                ) : (
                  requirements.map(req => (
                    <tr key={req.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-900">{req.courseName}</td>
                      <td className="px-4 py-3 text-gray-900">{req.batchName}</td>
                      <td className="px-4 py-3 text-gray-900">{req.sectionName}</td>
                      <td className="px-4 py-3 text-center text-gray-900 font-semibold">{req.frequency}x/week</td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleDelete(req.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {requirements.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-900">
                ✓ {requirements.length} course requirement(s) configured. You can now create a template and generate routines.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

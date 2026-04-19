'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Zap } from 'lucide-react';
import {
  getRoutineTemplates,
  createRoutineTemplate,
  getBatches,
  getSections,
  getTimeSlots,
  getCourseRequirements,
  generateRoutineVersions,
  getGeneratedRoutines,
} from '@/services/routineService';

const USERID = 'default-user';

interface FormData {
  templateName: string;
  batchIds: string[];
  sectionIds: string[];
  timeSlotIds: string[];
  numberOfVersions: number;
}

export default function GenerateRoutinesPage() {
  const [batches, setBatches] = useState<any[]>([]);
  const [sections, setSections] = useState<any[]>([]);
  const [timeSlots, setTimeSlots] = useState<any[]>([]);
  const [courseRequirements, setCourseRequirements] = useState<any[]>([]);
  const [generatedRoutines, setGeneratedRoutines] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    templateName: '',
    batchIds: [],
    sectionIds: [],
    timeSlotIds: [],
    numberOfVersions: 2,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [batches, sections, timeSlots, requirements, routines] = await Promise.all([
        getBatches(USERID),
        getSections(USERID),
        getTimeSlots(USERID),
        getCourseRequirements(USERID),
        getGeneratedRoutines(USERID),
      ]);
      setBatches(batches);
      setSections(sections);
      setTimeSlots(timeSlots);
      setCourseRequirements(requirements);
      setGeneratedRoutines(routines);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleBatch = (batchId: string) => {
    setFormData(prev => ({
      ...prev,
      batchIds: prev.batchIds.includes(batchId)
        ? prev.batchIds.filter(id => id !== batchId)
        : [...prev.batchIds, batchId],
    }));
  };

  const toggleSection = (sectionId: string) => {
    setFormData(prev => ({
      ...prev,
      sectionIds: prev.sectionIds.includes(sectionId)
        ? prev.sectionIds.filter(id => id !== sectionId)
        : [...prev.sectionIds, sectionId],
    }));
  };

  const toggleTimeSlot = (timeSlotId: string) => {
    setFormData(prev => ({
      ...prev,
      timeSlotIds: prev.timeSlotIds.includes(timeSlotId)
        ? prev.timeSlotIds.filter(id => id !== timeSlotId)
        : [...prev.timeSlotIds, timeSlotId],
    }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.templateName) {
      alert('Please enter a template name');
      return;
    }
    if (formData.batchIds.length === 0) {
      alert('Please select at least one batch');
      return;
    }
    if (formData.sectionIds.length === 0) {
      alert('Please select at least one section');
      return;
    }
    if (formData.timeSlotIds.length === 0) {
      alert('Please select at least one time slot');
      return;
    }

    try {
      setGenerating(true);

      const selectedTimeSlots = timeSlots.filter(t => formData.timeSlotIds.includes(t.id));
      
      // Filter course requirements that match selected batches and sections
      const relevantRequirements = courseRequirements.filter(req =>
        formData.batchIds.includes(req.batchId) &&
        formData.sectionIds.includes(req.sectionId)
      );
      
      if (relevantRequirements.length === 0) {
        alert('No course requirements found for the selected batches and sections. Please define requirements first.');
        setGenerating(false);
        return;
      }

      // Create template
      const templateId = await createRoutineTemplate({
        userId: USERID,
        name: formData.templateName,
        batchIds: formData.batchIds,
        sectionIds: formData.sectionIds,
        preferredTimeSlots: selectedTimeSlots,
        numberOfVersions: formData.numberOfVersions,
        courseRequirements: relevantRequirements,
      });

      // Generate versions
      await generateRoutineVersions(templateId, USERID);

      alert(`✓ Generated ${formData.numberOfVersions} routine versions successfully!`);
      setFormData({
        templateName: '',
        batchIds: [],
        sectionIds: [],
        timeSlotIds: [],
        numberOfVersions: 2,
      });
      await loadData();
    } catch (error) {
      console.error('Error generating:', error);
      alert('Error generating routines. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center py-12">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/setup"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Setup
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleGenerate} className="bg-white rounded-lg shadow-md p-6 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Create Template & Generate Routines</h2>
                <p className="text-gray-600 mt-1">Configure your routine generation settings</p>
              </div>

              {/* Prerequisites Warning */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-900 font-semibold mb-2">Before generating:</p>
                <ul className="space-y-1 text-blue-800 text-sm">
                  <li>✓ Add courses, teachers, classrooms, and time slots</li>
                  <li>✓ Create batches and sections</li>
                  <li>✓ <Link href="/setup?tab=manage#requirements" className="font-semibold hover:underline">Define course requirements</Link> for each batch/section combination</li>
                </ul>
              </div>

              {/* Template Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Template Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Spring 2026 Schedule"
                  value={formData.templateName}
                  onChange={e => setFormData({ ...formData, templateName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Batches */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Batches *
                </label>
                <div className="space-y-2">
                  {batches.length === 0 ? (
                    <p className="text-gray-600 text-sm">
                      No batches found.{' '}
                      <Link href="/setup/batches" className="text-blue-600 hover:underline">
                        Add batches first
                      </Link>
                    </p>
                  ) : (
                    batches.map(batch => (
                      <label key={batch.id} className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={formData.batchIds.includes(batch.id)}
                          onChange={() => toggleBatch(batch.id)}
                          className="w-4 h-4"
                        />
                        <span className="text-gray-700">{batch.name}</span>
                      </label>
                    ))
                  )}
                </div>
              </div>

              {/* Sections */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Sections *
                </label>
                <div className="space-y-2">
                  {sections.length === 0 ? (
                    <p className="text-gray-600 text-sm">
                      No sections found.{' '}
                      <Link href="/setup/sections" className="text-blue-600 hover:underline">
                        Add sections first
                      </Link>
                    </p>
                  ) : (
                    sections.map(section => (
                      <label key={section.id} className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={formData.sectionIds.includes(section.id)}
                          onChange={() => toggleSection(section.id)}
                          className="w-4 h-4"
                        />
                        <span className="text-gray-700">{section.name}</span>
                      </label>
                    ))
                  )}
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Time Slots *
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {timeSlots.length === 0 ? (
                    <p className="text-gray-600 text-sm">
                      No time slots found.{' '}
                      <Link href="/setup/timeslots" className="text-blue-600 hover:underline">
                        Add time slots first
                      </Link>
                    </p>
                  ) : (
                    timeSlots.map(slot => (
                      <label key={slot.id} className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={formData.timeSlotIds.includes(slot.id)}
                          onChange={() => toggleTimeSlot(slot.id)}
                          className="w-4 h-4"
                        />
                        <span className="text-gray-700 capitalize">
                          {slot.name} ({slot.day}: {slot.startTime}-{slot.endTime})
                        </span>
                      </label>
                    ))
                  )}
                </div>
              </div>

              {/* Number of Versions */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Number of Versions to Generate *
                </label>
                <div className="flex gap-4">
                  {[2, 3].map(num => (
                    <label key={num} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="versions"
                        value={num}
                        checked={formData.numberOfVersions === num}
                        onChange={() => setFormData({ ...formData, numberOfVersions: num })}
                        className="w-4 h-4"
                      />
                      <span className="text-gray-700">{num} versions</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={generating}
                className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" />
                {generating ? 'Generating...' : 'Generate Routines'}
              </button>
            </form>
          </div>

          {/* Info Panel */}
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">How it works:</h3>
              <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
                <li>Select batches and sections</li>
                <li>Choose time slots to use</li>
                <li>Set number of versions (2-3)</li>
                <li>System generates unique routines</li>
                <li>Edit routines manually as needed</li>
              </ol>
            </div>

            {generatedRoutines.length > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-900 mb-3">Recent Generated Routines</h3>
                <div className="space-y-2">
                  {generatedRoutines.slice(-3).map(routine => (
                    <Link
                      key={routine.id}
                      href={`/routines/${routine.id}`}
                      className="block p-3 bg-white border border-green-200 rounded hover:bg-green-50 transition-colors"
                    >
                      <div className="font-semibold text-green-900">{routine.name}</div>
                      <div className="text-xs text-green-700 mt-1">
                        {routine.classes?.length || 0} classes
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, Users, GraduationCap, Clock, Building2, Zap, ListChecks } from 'lucide-react';

export default function SetupPage() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState<'overview' | 'manage' | 'generate'>(
    (tabParam as 'overview' | 'manage' | 'generate') || 'overview'
  );

  useEffect(() => {
    if (tabParam) {
      setActiveTab(tabParam as 'overview' | 'manage' | 'generate');
    }
  }, [tabParam]);

  const masterDataItems = [
    {
      id: 'courses',
      name: 'Courses',
      icon: BookOpen,
      description: 'Manage courses/subjects',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      id: 'teachers',
      name: 'Teachers',
      icon: GraduationCap,
      description: 'Manage instructor list',
      color: 'bg-green-50 text-green-600',
    },
    {
      id: 'classrooms',
      name: 'Classrooms',
      icon: Building2,
      description: 'Manage available rooms',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      id: 'timeslots',
      name: 'Time Slots',
      icon: Clock,
      description: 'Manage available times',
      color: 'bg-orange-50 text-orange-600',
    },
    {
      id: 'batches',
      name: 'Batches',
      icon: Users,
      description: 'Manage year levels',
      color: 'bg-red-50 text-red-600',
    },
    {
      id: 'sections',
      name: 'Sections',
      icon: Users,
      description: 'Manage groups',
      color: 'bg-indigo-50 text-indigo-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Routine Generator Setup</h1>
          <p className="text-lg text-gray-600">Configure your institution's master data and generate multiple routine versions</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'manage', label: 'Manage Master Data' },
            { id: 'generate', label: 'Generate Routines' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 font-semibold text-sm border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How It Works</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-50 text-blue-600 font-bold">1</div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Setup Master Data</h3>
                    <p className="text-gray-600">Add your courses, teachers, classrooms, time slots, batches, and sections</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-green-50 text-green-600 font-bold">2</div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Define Requirements</h3>
                    <p className="text-gray-600">Specify which courses are needed for each batch/section and frequency</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-purple-50 text-purple-600 font-bold">3</div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Auto-Generate</h3>
                    <p className="text-gray-600">System creates 2-3 different versions with smart teacher/room assignment</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-orange-50 text-orange-600 font-bold">4</div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Edit Manually</h3>
                    <p className="text-gray-600">Review and modify any classes in the generated routine as needed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-semibold text-blue-900 mb-2">Quick Start</h3>
              <p className="text-blue-800 mb-4">Complete these steps in order:</p>
              <ol className="space-y-2 text-blue-800">
                <li>1. Go to "Manage Master Data" and add all your courses</li>
                <li>2. Add your teachers, classrooms, and time slots</li>
                <li>3. Add batches and sections</li>
                <li>4. Go to "Generate Routines" to create multiple versions</li>
                <li>5. Edit and finalize the best version</li>
              </ol>
            </div>
          </div>
        )}

        {activeTab === 'manage' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {masterDataItems.map(item => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={`/setup/${item.id}`}
                  className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-all overflow-hidden hover:translate-y-[-4px]"
                >
                  <div className={`${item.color} p-6 flex items-center justify-center`}>
                    <Icon className="w-12 h-12" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                    <div className="mt-4 text-blue-600 font-semibold text-sm group-hover:underline">
                      Manage →
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* Course Requirements Card */}
            <Link
              href="/setup/requirements"
              className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-all overflow-hidden hover:translate-y-[-4px]"
            >
              <div className="bg-teal-50 text-teal-600 p-6 flex items-center justify-center">
                <ListChecks className="w-12 h-12" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-1">Course Requirements</h3>
                <p className="text-sm text-gray-600">Define which courses are needed for each batch/section</p>
                <div className="mt-4 text-blue-600 font-semibold text-sm group-hover:underline">
                  Define →
                </div>
              </div>
            </Link>
          </div>
        )}

        {activeTab === 'generate' && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Routines</h2>
            <div className="space-y-4">
              <div className="p-6 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-amber-900 mb-4">
                  Before generating, make sure you have:
                </p>
                <ul className="space-y-2 text-amber-800 text-sm">
                  <li>✓ At least 3-4 courses added</li>
                  <li>✓ At least 2-3 teachers added</li>
                  <li>✓ At least 2-3 classrooms added</li>
                  <li>✓ Time slots defined for each day</li>
                  <li>✓ Batches and sections created</li>
                  <li>✓ <Link href="?tab=manage" className="font-semibold hover:underline">Course requirements defined</Link> for each batch/section</li>
                </ul>
              </div>
              
              <Link
                href="/setup/generate"
                className="inline-block mt-6 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Zap className="w-5 h-5" />
                Create New Template & Generate
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

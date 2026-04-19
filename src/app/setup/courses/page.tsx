'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import MasterDataManager from '@/components/MasterDataManager';
import { getCourses, createCourse, updateCourse, deleteCourse } from '@/services/routineService';

const USERID = 'default-user';

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/setup?tab=manage"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Setup
        </Link>

        <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
          <MasterDataManager
            title="Course"
            description="Manage courses and subjects offered in your institution"
            fields={[
              { name: 'code', label: 'Course Code', type: 'text', required: true },
              { name: 'title', label: 'Course Title', type: 'text', required: true },
              { name: 'description', label: 'Description', type: 'textarea' },
              {
                name: 'type',
                label: 'Course Type',
                type: 'select',
                options: [
                  { label: 'Theory', value: 'theory' },
                  { label: 'Lab', value: 'lab' },
                  { label: 'Practical', value: 'practical' },
                  { label: 'Mixed', value: 'mixed' },
                ],
              },
              { name: 'credits', label: 'Credit Hours', type: 'number' },
            ]}
            onLoad={() => getCourses(USERID)}
            onCreate={async (data) => {
              return await createCourse({ userId: USERID, ...data });
            }}
            onUpdate={async (id, data) => {
              await updateCourse(id, { ...data, userId: USERID });
            }}
            onDelete={(id) => deleteCourse(id)}
            renderItem={(item) => (
              <div>
                <h3 className="font-semibold text-gray-900">
                  {item.code} - {item.title}
                </h3>
                {item.description && (
                  <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                )}
                <div className="flex gap-3 mt-2 text-xs">
                  {item.type && (
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded">
                      {item.type}
                    </span>
                  )}
                  {item.credits && (
                    <span className="px-2 py-1 bg-green-50 text-green-700 rounded">
                      {item.credits} credits
                    </span>
                  )}
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}

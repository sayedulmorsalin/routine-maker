'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import MasterDataManager from '@/components/MasterDataManager';
import { getTeachers, createTeacher, updateTeacher, deleteTeacher } from '@/services/routineService';

const USERID = 'default-user';

export default function TeachersPage() {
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
            title="Teacher"
            description="Manage instructors and faculty members"
            fields={[
              { name: 'name', label: 'Full Name', type: 'text', required: true },
              { name: 'email', label: 'Email Address', type: 'text' },
              { name: 'phone', label: 'Phone Number', type: 'text' },
              { name: 'specialization', label: 'Specialization', type: 'text' },
              { name: 'qualifications', label: 'Qualifications', type: 'textarea' },
              { name: 'maxClassesPerWeek', label: 'Max Classes Per Week', type: 'number' },
            ]}
            onLoad={() => getTeachers(USERID)}
            onCreate={async (data) => {
              return await createTeacher({ userId: USERID, ...data });
            }}
            onUpdate={async (id, data) => {
              await updateTeacher(id, { ...data, userId: USERID });
            }}
            onDelete={(id) => deleteTeacher(id)}
            renderItem={(item) => (
              <div>
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <div className="flex gap-3 mt-2 text-sm text-gray-600">
                  {item.email && <span>📧 {item.email}</span>}
                  {item.phone && <span>📱 {item.phone}</span>}
                </div>
                {item.specialization && (
                  <p className="text-sm text-gray-600 mt-1">Specialization: {item.specialization}</p>
                )}
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}

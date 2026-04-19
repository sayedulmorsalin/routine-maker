'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import MasterDataManager from '@/components/MasterDataManager';
import { getClassrooms, createClassroom, updateClassroom, deleteClassroom } from '@/services/routineService';

const USERID = 'default-user';

export default function ClassroomsPage() {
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
            title="Classroom"
            description="Manage classrooms and physical spaces"
            fields={[
              { name: 'name', label: 'Room Name/Number', type: 'text', required: true },
              { name: 'capacity', label: 'Capacity (Students)', type: 'number', required: true },
              {
                name: 'type',
                label: 'Room Type',
                type: 'select',
                options: [
                  { label: 'Lecture', value: 'lecture' },
                  { label: 'Lab', value: 'lab' },
                  { label: 'Seminar', value: 'seminar' },
                  { label: 'Practical', value: 'practical' },
                ],
              },
            ]}
            onLoad={() => getClassrooms(USERID)}
            onCreate={async (data) => {
              return await createClassroom({ userId: USERID, ...data });
            }}
            onUpdate={async (id, data) => {
              await updateClassroom(id, { ...data, userId: USERID });
            }}
            onDelete={(id) => deleteClassroom(id)}
            renderItem={(item) => (
              <div>
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <div className="flex gap-3 mt-2 text-sm text-gray-600">
                  <span>👥 {item.capacity} students</span>
                  {item.type && <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded text-xs">{item.type}</span>}
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}

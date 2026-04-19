'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import MasterDataManager from '@/components/MasterDataManager';
import { getSections, createSection, updateSection, deleteSection } from '@/services/routineService';

const USERID = 'default-user';

export default function SectionsPage() {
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
            title="Section"
            description="Manage sections/groups (e.g., Section A, Section B, etc.)"
            fields={[
              { name: 'name', label: 'Section Name', type: 'text', required: true },
              { name: 'description', label: 'Description', type: 'textarea' },
            ]}
            onLoad={() => getSections(USERID)}
            onCreate={async (data) => {
              return await createSection({ userId: USERID, ...data });
            }}
            onUpdate={async (id, data) => {
              await updateSection(id, { ...data, userId: USERID });
            }}
            onDelete={(id) => deleteSection(id)}
            renderItem={(item) => (
              <div>
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                {item.description && (
                  <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                )}
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}

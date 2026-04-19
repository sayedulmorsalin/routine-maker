'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import MasterDataManager from '@/components/MasterDataManager';
import { getBatches, createBatch, updateBatch, deleteBatch } from '@/services/routineService';

const USERID = 'default-user';

export default function BatchesPage() {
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
            title="Batch"
            description="Manage batches/year levels (e.g., 1st Year, 2nd Year, 3rd Year)"
            fields={[
              { name: 'name', label: 'Batch Name', type: 'text', required: true },
              { name: 'description', label: 'Description', type: 'textarea' },
            ]}
            onLoad={() => getBatches(USERID)}
            onCreate={async (data) => {
              return await createBatch({ userId: USERID, ...data });
            }}
            onUpdate={async (id, data) => {
              await updateBatch(id, { ...data, userId: USERID });
            }}
            onDelete={(id) => deleteBatch(id)}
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

'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import MasterDataManager from '@/components/MasterDataManager';
import { getTimeSlots, createTimeSlot, updateTimeSlot, deleteTimeSlot } from '@/services/routineService';

const USERID = 'default-user';

export default function TimeSlotsPage() {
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
            title="Time Slot"
            description="Define available class time slots for each day"
            fields={[
              { name: 'name', label: 'Slot Name (e.g., Morning Slot 1)', type: 'text', required: true },
              {
                name: 'day',
                label: 'Day of Week',
                type: 'select',
                required: true,
                options: [
                  { label: 'Monday', value: 'monday' },
                  { label: 'Tuesday', value: 'tuesday' },
                  { label: 'Wednesday', value: 'wednesday' },
                  { label: 'Thursday', value: 'thursday' },
                  { label: 'Friday', value: 'friday' },
                  { label: 'Saturday', value: 'saturday' },
                  { label: 'Sunday', value: 'sunday' },
                ],
              },
              { name: 'startTime', label: 'Start Time (HH:MM)', type: 'text', required: true },
              { name: 'endTime', label: 'End Time (HH:MM)', type: 'text', required: true },
            ]}
            onLoad={() => getTimeSlots(USERID)}
            onCreate={async (data) => {
              return await createTimeSlot({ userId: USERID, ...data });
            }}
            onUpdate={async (id, data) => {
              await updateTimeSlot(id, { ...data, userId: USERID });
            }}
            onDelete={(id) => deleteTimeSlot(id)}
            renderItem={(item) => (
              <div>
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <div className="flex gap-4 mt-2 text-sm text-gray-600">
                  <span className="capitalize font-medium">{item.day}</span>
                  <span>🕐 {item.startTime} - {item.endTime}</span>
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import ClassForm from '@/components/ClassForm';
import { ClassSchedule } from '@/types/routine';
import { getClass, updateClass } from '@/services/routineService';
import { ChevronLeft } from 'lucide-react';

export default function EditClassPage() {
  const router = useRouter();
  const params = useParams();
  const classId = params.id as string;
  
  const [classData, setClassData] = useState<ClassSchedule | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadClass = async () => {
      try {
        setLoading(true);
        const cls = await getClass(classId);
        if (!cls) {
          alert('Class not found');
          router.push('/');
          return;
        }
        setClassData(cls);
      } catch (error) {
        console.error('Error loading class:', error);
        alert('Failed to load class');
        router.push('/');
      } finally {
        setLoading(false);
      }
    };

    loadClass();
  }, [classId, router]);

  const handleSubmit = async (updatedClass: ClassSchedule) => {
    try {
      setIsSubmitting(true);
      await updateClass(classId, updatedClass);
      router.push('/');
    } catch (error) {
      console.error('Error updating class:', error);
      alert('Failed to update class');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-3xl font-bold text-gray-900">Loading...</h1>
          </div>
        </header>
      </div>
    );
  }

  if (!classData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-3xl font-bold text-gray-900">Class Not Found</h1>
          </div>
        </header>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 w-fit mb-4">
            <ChevronLeft size={20} />
            Back to Schedule
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Edit Class</h1>
          <p className="text-gray-600 text-sm mt-1">Update class schedule details</p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ClassForm initialClass={classData} onSubmit={handleSubmit} isLoading={isSubmitting} />
      </main>
    </div>
  );
}

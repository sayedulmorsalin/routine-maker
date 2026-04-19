'use client';

import { ROUTINE_TEMPLATES, ROUTINE_CATEGORIES } from '@/utils/routineTemplates';
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface TemplateSelectProps {
  onSelect: (templateKey: string) => void;
  onSkip: () => void;
}

export default function TemplateSelect({ onSelect, onSkip }: TemplateSelectProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const templates = selectedCategory
    ? Object.entries(ROUTINE_TEMPLATES).filter(
        ([_, template]) => template.category === selectedCategory
      )
    : null;

  return (
    <div className="space-y-6">
      {!selectedCategory ? (
        <>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Routine Type</h2>
            <p className="text-gray-600">Start with a template tailored to your needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(ROUTINE_CATEGORIES).map(([categoryKey, category]) => (
              <button
                key={categoryKey}
                onClick={() => setSelectedCategory(categoryKey)}
                className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left group"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                <span className="text-blue-600 text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  View Templates <ChevronRight size={16} />
                </span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div>
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-blue-600 hover:text-blue-700 mb-4 flex items-center gap-2"
            >
              ← Back to Categories
            </button>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {ROUTINE_CATEGORIES[selectedCategory as keyof typeof ROUTINE_CATEGORIES]?.name} Templates
            </h2>
            <p className="text-gray-600">Select a template to get started</p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {templates?.map(([templateKey, template]) => (
              <button
                key={templateKey}
                onClick={() => onSelect(templateKey)}
                className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-2xl mb-2">{template.icon}</div>
                    <h3 className="font-bold text-gray-900 group-hover:text-blue-600">{template.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {template.tasks.slice(0, 3).map((task, idx) => (
                        <span key={idx} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                          {task.split(' ')[0]}
                        </span>
                      ))}
                      {template.tasks.length > 3 && (
                        <span className="text-xs text-gray-500">+{template.tasks.length - 3} more</span>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="text-gray-400 group-hover:text-blue-600 mt-2" />
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      <button
        onClick={onSkip}
        className="w-full py-3 text-gray-600 hover:text-gray-700 font-medium border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      >
        Create Custom Routine
      </button>
    </div>
  );
}

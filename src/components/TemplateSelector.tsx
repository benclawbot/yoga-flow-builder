'use client';

import { useState } from 'react';
import { classTemplates, postures, ClassTemplate } from '@/data/postures';
import { Routine, RoutinePosture } from '@/data/types';
import { v4 as uuidv4 } from 'uuid';
import { Sparkles, X, Clock, Users, ArrowRight } from 'lucide-react';

interface TemplateSelectorProps {
  onSelectTemplate: (routine: Routine) => void;
  onClose: () => void;
}

const categoryColors: Record<string, string> = {
  energizing: 'bg-orange-100 text-orange-700',
  relaxing: 'bg-blue-100 text-blue-700',
  stretching: 'bg-green-100 text-green-700',
  strengthening: 'bg-red-100 text-red-700',
  therapeutic: 'bg-purple-100 text-purple-700',
  quick: 'bg-yellow-100 text-yellow-700',
  flow: 'bg-pink-100 text-pink-700',
  detox: 'bg-teal-100 text-teal-700',
  sleep: 'bg-indigo-100 text-indigo-700',
};

const levelColors: Record<string, string> = {
  'all-levels': 'bg-gray-100 text-gray-700',
  beginner: 'bg-green-100 text-green-700',
  intermediate: 'bg-yellow-100 text-yellow-700',
  advanced: 'bg-red-100 text-red-700',
};

export function TemplateSelector({ onSelectTemplate, onClose }: TemplateSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...new Set(classTemplates.map(t => t.category))];

  const filteredTemplates = selectedCategory === 'all' 
    ? classTemplates 
    : classTemplates.filter(t => t.category === selectedCategory);

  const handleSelectTemplate = (template: ClassTemplate) => {
    const templatePostures = template.postureIds
      .map((id, index) => {
        const posture = postures.find(p => p.id === id);
        if (!posture) return null;
        return {
          ...posture,
          routineId: uuidv4(),
          duration: posture.duration,
          order: index,
          notes: '',
        } as RoutinePosture;
      })
      .filter(Boolean) as RoutinePosture[];

    const routine: Routine = {
      id: uuidv4(),
      name: template.name,
      description: template.description,
      difficulty: template.level,
      duration: template.duration,
      postures: templatePostures,
      createdAt: new Date(),
      updatedAt: new Date(),
      tags: [template.category],
    };

    onSelectTemplate(routine);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col animate-slide-up">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="text-orange-500" size={20} />
            <h2 className="font-semibold text-gray-800">Class Templates</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Category filter */}
        <div className="px-4 py-3 border-b border-gray-50 overflow-x-auto">
          <div className="flex gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Templates list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredTemplates.map(template => (
            <button
              key={template.id}
              onClick={() => handleSelectTemplate(template)}
              className="w-full p-4 bg-white border border-gray-200 rounded-2xl hover:border-orange-300 hover:bg-orange-50/50 transition-all text-left group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-800">{template.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${levelColors[template.level]}`}>
                      {template.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-2">
                    {template.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {template.duration} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={12} />
                      {template.postureIds.length} poses
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs capitalize ${categoryColors[template.category] || 'bg-gray-100 text-gray-600'}`}>
                      {template.category}
                    </span>
                  </div>
                </div>
                <ArrowRight 
                  size={20} 
                  className="text-gray-300 group-hover:text-orange-500 transition-colors mt-2 shrink-0" 
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

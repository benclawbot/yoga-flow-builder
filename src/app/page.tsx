'use client';

import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Posture } from '@/data/postures';
import { Routine, RoutinePosture } from '@/data/types';
import { PostureLibrary } from '@/components/PostureLibrary';
import { RoutineBuilder } from '@/components/RoutineBuilder';
import { RoutineManager } from '@/components/RoutineManager';
import { TemplateSelector } from '@/components/TemplateSelector';
import { TimerMode } from '@/components/TimerMode';
import { Library, List, Sparkles } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'library' | 'routine'>('library');
  const [currentRoutine, setCurrentRoutine] = useState<Routine | null>(null);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showTimer, setShowTimer] = useState(false);

  const handleAddPosture = useCallback((posture: Posture) => {
    const newPosture: RoutinePosture = {
      ...posture,
      routineId: currentRoutine?.id || uuidv4(),
      duration: posture.duration,
      order: (currentRoutine?.postures.length || 0),
      notes: '',
    };

    setCurrentRoutine(prev => ({
      id: prev?.id || uuidv4(),
      name: prev?.name || 'Untitled Routine',
      description: prev?.description || '',
      difficulty: prev?.difficulty || 'all-levels',
      duration: prev?.duration || 0,
      postures: [...(prev?.postures || []), newPosture],
      createdAt: prev?.createdAt || new Date(),
      updatedAt: new Date(),
      tags: prev?.tags || [],
    }));

    // Switch to routine view to show the user what was added
    setActiveTab('routine');
  }, [currentRoutine]);

  const handleUpdatePostures = useCallback((postures: RoutinePosture[]) => {
    setCurrentRoutine(prev => prev ? { ...prev, postures } : null);
  }, []);

  const handleNewRoutine = useCallback(() => {
    setCurrentRoutine(null);
    setActiveTab('routine');
  }, []);

  const handleLoadRoutine = useCallback((routine: Routine) => {
    setCurrentRoutine(routine);
    setActiveTab('routine');
  }, []);

  const handleUpdateCurrentRoutine = useCallback((routine: Routine) => {
    setCurrentRoutine(routine);
  }, []);

  const handleSelectTemplate = useCallback((routine: Routine) => {
    setCurrentRoutine(routine);
    setActiveTab('routine');
  }, []);

  // Determine the routine name for timer mode
  const timerRoutine = currentRoutine && currentRoutine.postures.length > 0
    ? {
        name: currentRoutine.name !== 'Untitled Routine' ? currentRoutine.name : 'My Practice',
        postures: currentRoutine.postures,
      }
    : null;

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🧘</span>
          <div>
            <h1 className="font-bold text-gray-800">Yoga Flow</h1>
            <p className="text-xs text-gray-500">Posture Selector</p>
          </div>
        </div>

        {currentRoutine?.name && currentRoutine.name !== 'Untitled Routine' && (
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-gray-800">{currentRoutine.name}</p>
            <p className="text-xs text-gray-500">
              {currentRoutine.postures.length} poses
            </p>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Tab bar */}
        <div className="flex bg-white border-b border-gray-200 shrink-0">
          <button
            onClick={() => setActiveTab('library')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
              activeTab === 'library'
                ? 'text-orange-500 border-b-2 border-orange-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Library size={18} />
            Library
          </button>
          <button
            onClick={() => setActiveTab('routine')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors relative ${
              activeTab === 'routine'
                ? 'text-orange-500 border-b-2 border-orange-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <List size={18} />
            Routine
            {currentRoutine && currentRoutine.postures.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center">
                {currentRoutine.postures.length}
              </span>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'library' ? (
            <PostureLibrary onAddPosture={handleAddPosture} />
          ) : (
            <RoutineBuilder
              routinePostures={currentRoutine?.postures || []}
              onUpdatePostures={handleUpdatePostures}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 shrink-0">
        <RoutineManager
          currentRoutine={currentRoutine}
          onLoadRoutine={handleLoadRoutine}
          onNewRoutine={handleNewRoutine}
          onUpdateCurrentRoutine={handleUpdateCurrentRoutine}
          onOpenTemplates={() => setShowTemplates(true)}
          onStartTimer={() => setShowTimer(true)}
        />
      </footer>

      {/* Template Selector Modal */}
      {showTemplates && (
        <TemplateSelector
          onSelectTemplate={handleSelectTemplate}
          onClose={() => setShowTemplates(false)}
        />
      )}

      {/* Timer Mode */}
      {showTimer && timerRoutine && (
        <TimerMode
          routine={timerRoutine}
          onClose={() => setShowTimer(false)}
        />
      )}
    </div>
  );
}

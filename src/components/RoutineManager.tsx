'use client';

import { useState, useEffect } from 'react';
import { Routine } from '@/data/types';
import { loadRoutines, saveRoutine, deleteRoutine, exportRoutineAsText } from '@/lib/storage';
import { openPrintDialog } from '@/lib/pdf';
import { postures } from '@/data/postures';
import { 
  Save, FolderOpen, Share2, Trash2, Clock, Plus, X, Download, 
  Sparkles, Play, FileText, Upload, Cloud 
} from 'lucide-react';

interface RoutineManagerProps {
  currentRoutine: Routine | null;
  onLoadRoutine: (routine: Routine) => void;
  onNewRoutine: () => void;
  onUpdateCurrentRoutine: (routine: Routine) => void;
  onOpenTemplates: () => void;
  onStartTimer: () => void;
}

export function RoutineManager({
  currentRoutine,
  onLoadRoutine,
  onNewRoutine,
  onUpdateCurrentRoutine,
  onOpenTemplates,
  onStartTimer,
}: RoutineManagerProps) {
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showLoadModal, setShowLoadModal] = useState(false);
  const [routineName, setRoutineName] = useState('');
  const [routineDescription, setRoutineDescription] = useState('');
  const [routineDifficulty, setRoutineDifficulty] = useState<Routine['difficulty']>('all-levels');
  const [showSyncModal, setShowSyncModal] = useState(false);
  const [syncEmail, setSyncEmail] = useState('');

  useEffect(() => {
    setRoutines(loadRoutines());
  }, []);

  const handleSave = () => {
    if (!currentRoutine || !routineName.trim()) return;

    const totalDuration = currentRoutine.postures.reduce((acc, p) => acc + p.duration, 0);
    const routineToSave: Routine = {
      ...currentRoutine,
      name: routineName,
      description: routineDescription,
      difficulty: routineDifficulty,
      duration: Math.round(totalDuration / 60),
    };

    saveRoutine(routineToSave);
    onUpdateCurrentRoutine(routineToSave);
    setRoutines(loadRoutines());
    setShowSaveModal(false);
    setRoutineName('');
    setRoutineDescription('');
  };

  const handleLoad = (routine: Routine) => {
    onLoadRoutine(routine);
    setShowLoadModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this routine?')) {
      deleteRoutine(id);
      setRoutines(loadRoutines());
    }
  };

  const handleExport = () => {
    if (!currentRoutine) return;
    const text = exportRoutineAsText(currentRoutine);
    navigator.clipboard.writeText(text).then(() => {
      alert('Routine copied to clipboard!');
    });
  };

  const handleShare = async () => {
    if (!currentRoutine) return;
    const text = exportRoutineAsText(currentRoutine);
    if (navigator.share) {
      try {
        await navigator.share({
          title: currentRoutine.name,
          text: text,
        });
      } catch (err) {
        // User cancelled or share failed
      }
    } else {
      handleExport();
    }
  };

  const handlePrint = () => {
    if (!currentRoutine) return;
    openPrintDialog(currentRoutine, postures);
  };

  const handleSync = () => {
    // For now, just show a message
    // In a real app, this would connect to Supabase/Firebase
    if (syncEmail) {
      alert(`Cloud sync coming soon! We'll notify ${syncEmail} when it's ready.`);
      setShowSyncModal(false);
      setSyncEmail('');
    }
  };

  const hasPostures = currentRoutine && currentRoutine.postures.length > 0;

  return (
    <>
      {/* Toolbar */}
      <div className="flex items-center justify-between p-3 bg-white border-t border-gray-200">
        <div className="flex gap-2">
          <button
            onClick={onNewRoutine}
            className="flex items-center gap-1.5 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">New</span>
          </button>
          <button
            onClick={onOpenTemplates}
            className="flex items-center gap-1.5 px-3 py-2 text-sm bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition-colors"
          >
            <Sparkles size={16} />
            <span className="hidden sm:inline">Templates</span>
          </button>
          <button
            onClick={() => setShowLoadModal(true)}
            className="flex items-center gap-1.5 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <FolderOpen size={16} />
            <span className="hidden sm:inline">Load</span>
          </button>
        </div>
        
        <div className="flex gap-2">
          {hasPostures && (
            <>
              {/* Timer button */}
              <button
                onClick={onStartTimer}
                className="flex items-center gap-1.5 px-3 py-2 text-sm bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
              >
                <Play size={16} />
                <span className="hidden sm:inline">Practice</span>
              </button>

              {/* More actions dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-1.5 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                  <span className="hidden sm:inline">More</span>
                  <span>⋯</span>
                </button>
                <div className="absolute bottom-full right-0 mb-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <button
                    onClick={handlePrint}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors"
                  >
                    <FileText size={16} className="text-gray-500" />
                    Print / PDF
                  </button>
                  <button
                    onClick={handleShare}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors"
                  >
                    <Share2 size={16} className="text-gray-500" />
                    Share
                  </button>
                  <button
                    onClick={() => setShowSyncModal(true)}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors"
                  >
                    <Cloud size={16} className="text-gray-500" />
                    Cloud Sync
                  </button>
                </div>
              </div>

              {/* Save button */}
              <button
                onClick={() => {
                  setRoutineName(currentRoutine?.name || '');
                  setRoutineDescription(currentRoutine?.description || '');
                  setRoutineDifficulty(currentRoutine?.difficulty || 'all-levels');
                  setShowSaveModal(true);
                }}
                className="flex items-center gap-1.5 px-4 py-2 text-sm bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors"
              >
                <Save size={16} />
                <span className="hidden sm:inline">Save</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Save Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Save Routine</h2>
              <button
                onClick={() => setShowSaveModal(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={routineName}
                  onChange={(e) => setRoutineName(e.target.value)}
                  placeholder="Morning Flow"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={routineDescription}
                  onChange={(e) => setRoutineDescription(e.target.value)}
                  placeholder="A gentle morning routine to wake up the body..."
                  rows={3}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
                <div className="flex gap-2">
                  {(['all-levels', 'beginner', 'intermediate', 'advanced'] as const).map(diff => (
                    <button
                      key={diff}
                      onClick={() => setRoutineDifficulty(diff)}
                      className={`flex-1 px-3 py-2 text-sm rounded-lg transition-colors capitalize ${
                        routineDifficulty === diff
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowSaveModal(false)}
                className="flex-1 px-4 py-2.5 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!routineName.trim()}
                className="flex-1 px-4 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Load Modal */}
      {showLoadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold">Your Routines</h2>
              <button
                onClick={() => setShowLoadModal(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {routines.length === 0 ? (
                <div className="text-center py-8">
                  <span className="text-4xl">📭</span>
                  <p className="mt-4 text-gray-600">No saved routines yet</p>
                  <p className="text-sm text-gray-400">Create a routine and save it here</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {routines.map(routine => (
                    <div
                      key={routine.id}
                      className={`p-4 rounded-xl border ${
                        currentRoutine?.id === routine.id
                          ? 'border-orange-300 bg-orange-50'
                          : 'border-gray-200 hover:border-orange-200 hover:bg-orange-50/50'
                      } transition-colors cursor-pointer`}
                      onClick={() => handleLoad(routine)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-800 truncate">{routine.name}</h3>
                          <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                            {routine.description || 'No description'}
                          </p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                            <span className="flex items-center gap-1">
                              <Clock size={12} />
                              {routine.duration} min
                            </span>
                            <span>{routine.postures.length} poses</span>
                            <span className="capitalize px-1.5 py-0.5 bg-gray-100 rounded">
                              {routine.difficulty}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(routine.id);
                          }}
                          className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cloud Sync Modal */}
      {showSyncModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 animate-slide-up">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cloud size={32} className="text-white" />
              </div>
              <h2 className="text-lg font-semibold">Cloud Sync</h2>
              <p className="text-sm text-gray-500 mt-2">
                Save your routines across all your devices. Coming soon!
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={syncEmail}
                  onChange={(e) => setSyncEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              
              <button
                onClick={handleSync}
                disabled={!syncEmail}
                className="w-full px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                Notify Me When Ready
              </button>
            </div>
            
            <button
              onClick={() => setShowSyncModal(false)}
              className="w-full mt-3 px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}
    </>
  );
}

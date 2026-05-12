'use client';

import { Posture } from '@/data/postures';
import { GripVertical, Plus, Info, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { getPostureIllustration } from './YogaIllustrations';

interface PostureCardProps {
  posture: Posture;
  mode: 'library' | 'routine';
  onAdd?: (posture: Posture) => void;
  onRemove?: (postureId: string) => void;
  showDetails?: boolean;
}

export function PostureCard({ posture, mode, onAdd, onRemove, showDetails = false }: PostureCardProps) {
  const [showInfo, setShowInfo] = useState(showDetails);

  const illustration = getPostureIllustration(posture.id);

  return (
    <div
      className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
    >
      {/* Header with gradient */}
      <div className={`h-28 bg-gradient-to-br ${posture.color} flex items-center justify-center relative`}>
        {/* SVG Yoga Illustration */}
        <svg 
          viewBox="0 0 100 100" 
          className="w-24 h-24 text-white/90"
          style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
          dangerouslySetInnerHTML={{ __html: illustration }}
        />
        
        {/* Difficulty badge */}
        <span className={`
          absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-medium
          ${posture.difficulty === 'beginner' ? 'bg-green-100 text-green-700' : ''}
          ${posture.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' : ''}
          ${posture.difficulty === 'advanced' ? 'bg-red-100 text-red-700' : ''}
        `}>
          {posture.difficulty}
        </span>

        {/* Info button */}
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="absolute top-2 left-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-gray-600 transition-colors"
        >
          <Info size={14} />
        </button>

        {/* Action button */}
        {mode === 'library' && onAdd && (
          <button
            onClick={() => onAdd(posture)}
            className="absolute bottom-2 right-2 p-2 rounded-full bg-white/90 hover:bg-white text-orange-500 transition-all hover:scale-110 shadow-sm"
          >
            <Plus size={18} />
          </button>
        )}
        {mode === 'routine' && onRemove && (
          <button
            onClick={() => onRemove(posture.id)}
            className="absolute bottom-2 right-2 p-2 rounded-full bg-white/90 hover:bg-white text-red-500 transition-all hover:scale-110 shadow-sm"
          >
            <span className="text-sm">✕</span>
          </button>
        )}
        {mode === 'routine' && (
          <div className="absolute bottom-2 left-2 cursor-grab active:cursor-grabbing p-1.5 rounded-full bg-white/80 text-gray-400 hover:text-gray-600">
            <GripVertical size={16} />
          </div>
        )}
      </div>

      {/* Info panel */}
      {showInfo && posture.details && (
        <div className="p-3 bg-gray-50 border-t border-gray-100 text-sm space-y-3">
          {/* Sanskrit pronunciation */}
          <div>
            <span className="font-medium text-gray-700 flex items-center gap-1">
              <Volume2 size={12} className="text-orange-500" />
              Pronunciation:
            </span>
            <span className="text-gray-600 italic ml-4">{posture.details.pronunciation}</span>
          </div>
          
          {/* Breath */}
          <div>
            <span className="font-medium text-blue-700">💨 Breath:</span>
            <p className="text-blue-600 text-xs mt-0.5">{posture.details.breath}</p>
          </div>

          {/* Muscles */}
          <div>
            <span className="font-medium text-gray-700">Muscles:</span>{' '}
            <span className="text-gray-600">{posture.muscles.join(', ')}</span>
          </div>

          {/* Focus Points */}
          <div>
            <span className="font-medium text-purple-700">🎯 Focus:</span>
            <ul className="text-purple-600 text-xs mt-0.5 space-y-0.5">
              {posture.details.focusPoints.map((point, i) => (
                <li key={i} className="flex items-center gap-1">
                  <span className="w-1 h-1 bg-purple-400 rounded-full" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Modifications */}
          <div>
            <span className="font-medium text-green-700">🔧 Modifications:</span>
            <ul className="text-green-600 text-xs mt-0.5 space-y-0.5">
              {posture.details.modifications.slice(0, 2).map((mod, i) => (
                <li key={i} className="flex items-center gap-1">
                  <span className="w-1 h-1 bg-green-400 rounded-full" />
                  {mod}
                </li>
              ))}
              {posture.details.modifications.length > 2 && (
                <li className="text-green-500">+{posture.details.modifications.length - 2} more</li>
              )}
            </ul>
          </div>

          {/* Contraindications */}
          {posture.contraindications.length > 0 && (
            <div>
              <span className="font-medium text-amber-700">⚠️ Caution:</span>{' '}
              <span className="text-amber-600 text-xs">{posture.contraindications.join(', ')}</span>
            </div>
          )}
        </div>
      )}

      {/* Simple info panel (for postures without details) */}
      {showInfo && !posture.details && (
        <div className="p-3 bg-gray-50 border-t border-gray-100 text-sm space-y-2">
          <div>
            <span className="font-medium text-gray-700">Muscles:</span>{' '}
            <span className="text-gray-600">{posture.muscles.join(', ')}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Benefits:</span>{' '}
            <span className="text-gray-600">{posture.benefits.join(', ')}</span>
          </div>
          {posture.contraindications.length > 0 && (
            <div>
              <span className="font-medium text-amber-700">⚠️ Caution:</span>{' '}
              <span className="text-amber-600">{posture.contraindications.join(', ')}</span>
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-3">
        <h3 className="font-semibold text-gray-800 text-sm">{posture.name}</h3>
        <p className="text-xs text-gray-500 italic">{posture.sanskrit}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-600 capitalize">
            {posture.category.replace('_', ' ')}
          </span>
          <span className="text-xs text-gray-400">{posture.duration}s</span>
        </div>
      </div>
    </div>
  );
}

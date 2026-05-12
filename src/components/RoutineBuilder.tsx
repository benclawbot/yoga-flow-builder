'use client';

import { useState, useCallback } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { RoutinePosture } from '@/data/types';
import { getPostureIllustration } from './YogaIllustrations';
import { GripVertical, Trash2, Edit2, Check, X, Clock, FileText } from 'lucide-react';

interface SortablePostureProps {
  item: RoutinePosture;
  index: number;
  onUpdateDuration: (id: string, duration: number) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onRemove: (id: string) => void;
}

function SortablePostureItem({ item, index, onUpdateDuration, onUpdateNotes, onRemove }: SortablePostureProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedNotes, setEditedNotes] = useState(item.notes);
  const [editedDuration, setEditedDuration] = useState(item.duration);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSaveNotes = () => {
    onUpdateNotes(item.id, editedNotes);
    setIsEditing(false);
  };

  const handleSaveDuration = () => {
    onUpdateDuration(item.id, editedDuration);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all ${
        isDragging ? 'shadow-lg scale-[1.02]' : ''
      }`}
    >
      <div className="flex items-stretch">
        {/* Drag handle */}
        <div
          {...attributes}
          {...listeners}
          className="flex items-center px-3 bg-gray-50 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
        >
          <GripVertical size={18} />
        </div>

        {/* Index */}
        <div className="flex items-center justify-center w-8 bg-gray-100 text-gray-500 text-sm font-medium">
          {index + 1}
        </div>

        {/* Illustration */}
        <div className={`w-14 h-14 bg-gradient-to-br flex items-center justify-center`}>
          <svg 
            viewBox="0 0 100 100" 
            className="w-10 h-10"
            dangerouslySetInnerHTML={{ __html: getPostureIllustration(item.id) }}
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-3 min-w-0">
          <h4 className="font-medium text-gray-800 text-sm truncate">{item.name}</h4>
          <p className="text-xs text-gray-500 italic truncate">{item.sanskrit}</p>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-1 px-3 border-l border-gray-100">
          <Clock size={14} className="text-gray-400" />
          <input
            type="number"
            value={editedDuration}
            onChange={(e) => setEditedDuration(parseInt(e.target.value) || 0)}
            onBlur={handleSaveDuration}
            onKeyDown={(e) => e.key === 'Enter' && handleSaveDuration()}
            className="w-14 px-1 py-0.5 text-sm text-center bg-gray-50 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-orange-400"
            min={5}
            max={600}
          />
          <span className="text-xs text-gray-400">s</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 px-2 border-l border-gray-100">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`p-1.5 rounded transition-colors ${
              isEditing ? 'bg-orange-100 text-orange-500' : 'hover:bg-gray-100 text-gray-400'
            }`}
          >
            {isEditing ? <Check size={14} /> : <FileText size={14} />}
          </button>
          <button
            onClick={() => onRemove(item.id)}
            className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Notes */}
      {isEditing && (
        <div className="px-3 pb-3 pt-2 border-t border-gray-100">
          <input
            type="text"
            value={editedNotes}
            onChange={(e) => setEditedNotes(e.target.value)}
            placeholder="Add notes (e.g., 'Breathe deeply here')"
            className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <div className="flex justify-end gap-2 mt-2">
            <button
              onClick={() => setIsEditing(false)}
              className="px-3 py-1 text-xs text-gray-500 hover:bg-gray-100 rounded"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveNotes}
              className="px-3 py-1 text-xs bg-orange-500 text-white rounded hover:bg-orange-600"
            >
              Save Notes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface RoutineBuilderProps {
  routinePostures: RoutinePosture[];
  onUpdatePostures: (postures: RoutinePosture[]) => void;
}

export function RoutineBuilder({ routinePostures, onUpdatePostures }: RoutineBuilderProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = routinePostures.findIndex((p) => p.id === active.id);
      const newIndex = routinePostures.findIndex((p) => p.id === over.id);
      const newPostures = arrayMove(routinePostures, oldIndex, newIndex).map((p, i) => ({
        ...p,
        order: i,
      }));
      onUpdatePostures(newPostures);
    }
  }, [routinePostures, onUpdatePostures]);

  const handleUpdateDuration = useCallback((id: string, duration: number) => {
    const updated = routinePostures.map(p =>
      p.id === id ? { ...p, duration } : p
    );
    onUpdatePostures(updated);
  }, [routinePostures, onUpdatePostures]);

  const handleUpdateNotes = useCallback((id: string, notes: string) => {
    const updated = routinePostures.map(p =>
      p.id === id ? { ...p, notes } : p
    );
    onUpdatePostures(updated);
  }, [routinePostures, onUpdatePostures]);

  const handleRemove = useCallback((id: string) => {
    const updated = routinePostures
      .filter(p => p.id !== id)
      .map((p, i) => ({ ...p, order: i }));
    onUpdatePostures(updated);
  }, [routinePostures, onUpdatePostures]);

  const totalDuration = routinePostures.reduce((acc, p) => acc + p.duration, 0);
  const minutes = Math.floor(totalDuration / 60);
  const seconds = totalDuration % 60;

  if (routinePostures.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center">
        <span className="text-6xl mb-4">🧘‍♀️</span>
        <h3 className="text-lg font-medium text-gray-800">Start Your Flow</h3>
        <p className="text-sm text-gray-500 mt-2 max-w-[240px]">
          Tap poses from the library to build your yoga routine
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Stats */}
      <div className="p-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold">{routinePostures.length}</p>
            <p className="text-xs text-orange-100">poses</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{minutes}:{seconds.toString().padStart(2, '0')}</p>
            <p className="text-xs text-orange-100">total time</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium capitalize">
              {getDominantDifficulty(routinePostures)}
            </p>
            <p className="text-xs text-orange-100">level</p>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={routinePostures.map(p => p.id)}
            strategy={verticalListSortingStrategy}
          >
            {routinePostures.map((posture, index) => (
              <SortablePostureItem
                key={posture.id}
                item={posture}
                index={index}
                onUpdateDuration={handleUpdateDuration}
                onUpdateNotes={handleUpdateNotes}
                onRemove={handleRemove}
              />
            ))}
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
}

function getDominantDifficulty(postures: RoutinePosture[]): string {
  const counts = postures.reduce((acc, p) => {
    acc[p.difficulty] = (acc[p.difficulty] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const max = Object.entries(counts).reduce((a, b) => a[1] > b[1] ? a : b);
  return max[0] || 'beginner';
}

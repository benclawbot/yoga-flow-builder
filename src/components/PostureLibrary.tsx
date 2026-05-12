'use client';

import { useState, useMemo } from 'react';
import { postures, categories, Category, Posture } from '@/data/postures';
import { PostureCard } from './PostureCard';
import { Search, Filter } from 'lucide-react';

interface PostureLibraryProps {
  onAddPosture: (posture: Posture) => void;
}

export function PostureLibrary({ onAddPosture }: PostureLibraryProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const filteredPostures = useMemo(() => {
    return postures.filter(p => {
      const matchesSearch = search === '' || 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sanskrit.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === 'all' || p.difficulty === selectedDifficulty;
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [search, selectedCategory, selectedDifficulty]);

  return (
    <div className="h-full flex flex-col">
      {/* Search and filters */}
      <div className="p-4 space-y-3 bg-white border-b border-gray-100 sticky top-0 z-10">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search postures..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-sm"
          />
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.value
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* Difficulty filter */}
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-gray-400" />
          <div className="flex gap-2">
            {['all', 'beginner', 'intermediate', 'advanced'].map(diff => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-2 py-1 rounded-lg text-xs font-medium capitalize transition-all ${
                  selectedDifficulty === diff
                    ? diff === 'beginner' ? 'bg-green-500 text-white' :
                      diff === 'intermediate' ? 'bg-yellow-500 text-white' :
                      diff === 'advanced' ? 'bg-red-500 text-white' :
                      'bg-orange-500 text-white'
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                {diff === 'all' ? 'All Levels' : diff}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-xs text-gray-500">
          {filteredPostures.length} posture{filteredPostures.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Posture grid */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredPostures.map(posture => (
            <PostureCard
              key={posture.id}
              posture={posture}
              mode="library"
              onAdd={onAddPosture}
            />
          ))}
        </div>

        {filteredPostures.length === 0 && (
          <div className="text-center py-12">
            <span className="text-4xl">🧘</span>
            <p className="mt-4 text-gray-500">No postures found</p>
            <p className="text-sm text-gray-400">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

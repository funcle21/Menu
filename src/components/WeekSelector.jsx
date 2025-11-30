import React from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';

const WeekSelector = ({ 
  selectedWeek, 
  setSelectedWeek, 
  viewMode, 
  setViewMode, 
  searchTerm, 
  setSearchTerm 
}) => {
  const weeks = [
    { id: 'week1', label: 'Week 1', days: '1-7' },
    { id: 'week2', label: 'Week 2', days: '8-14' },
    { id: 'week3', label: 'Week 3', days: '15-21' },
    { id: 'week4', label: 'Week 4', days: '22-28' },
  ];

  return (
    <div className="mb-6 space-y-4 animate-slide-up">
      {/* Week Tabs */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex flex-wrap gap-3">
          {weeks.map((week, index) => (
            <button
              key={week.id}
              onClick={() => setSelectedWeek(week.id)}
              className={`relative px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                selectedWeek === week.id
                  ? 'bg-neutral-900 text-white shadow-md'
                  : 'bg-white text-neutral-700 border border-neutral-200 hover:border-neutral-900 hover:shadow-sm'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="block text-sm font-semibold">{week.label}</span>
              <span className="text-xs opacity-80">Days {week.days}</span>
            </button>
          ))}
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2 bg-white rounded-lg p-1 border border-neutral-200">
          <button
            onClick={() => setViewMode('card')}
            className={`p-2.5 rounded-md transition-all duration-300 ${
              viewMode === 'card'
                ? 'bg-neutral-900 text-white'
                : 'text-neutral-600 hover:bg-neutral-100'
            }`}
            title="Card View"
          >
            <LayoutGrid size={20} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2.5 rounded-md transition-all duration-300 ${
              viewMode === 'list'
                ? 'bg-neutral-900 text-white'
                : 'text-neutral-600 hover:bg-neutral-100'
            }`}
            title="List View"
          >
            <List size={20} />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-2xl mx-auto">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-500" size={20} />
        <input
          type="text"
          placeholder="Search meals by name or ingredient..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-6 py-3 rounded-lg border border-neutral-200 focus:border-neutral-900 focus:outline-none transition-all bg-white text-neutral-900 placeholder-neutral-500"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-primary-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default WeekSelector;

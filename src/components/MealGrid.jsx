import React, { useState } from 'react';
import MealCard from './MealCard';

const MealGrid = ({ 
  weekData, 
  viewMode, 
  searchTerm, 
  favorites, 
  toggleFavorite, 
  openMealModal 
}) => {
  const [expandedMeals, setExpandedMeals] = useState({});

  const toggleMeal = (dayId, mealType) => {
    const key = `${dayId}-${mealType}`;
    setExpandedMeals(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Filter meals based on search term
  const filterMeals = (day) => {
    if (!searchTerm) return true;
    
    const search = searchTerm.toLowerCase();
    const meals = [day.breakfast, day.lunch, day.dinner];
    
    return meals.some(meal => 
      meal.name.toLowerCase().includes(search) ||
      meal.ingredients.some(ing => ing.toLowerCase().includes(search))
    );
  };

  const filteredData = weekData.filter(filterMeals);

  if (filteredData.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-2xl font-semibold text-neutral-900 mb-2">No meals found</h3>
        <p className="text-neutral-600">Try a different search term</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <div className="inline-flex gap-4 min-w-full pb-4">
        {filteredData.map((day, index) => (
          <div 
            key={day.id} 
            className="flex-shrink-0 w-64 animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Day Header */}
            <div className="mb-4">
              <h3 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
                <span className="bg-apple-green text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold">
                  {day.dayNumber}
                </span>
              {day.day}
            </h3>
          </div>

          {/* Meals */}
          <div className="space-y-3">
            {/* Breakfast Button */}
            <div>
              <button
                onClick={() => toggleMeal(day.id, 'breakfast')}
                className="w-full px-4 py-3 rounded-xl font-medium text-left transition-all duration-300 flex items-center justify-between"
                style={{
                  backgroundColor: expandedMeals[`${day.id}-breakfast`] ? '#34C759' : '#F5F5F7',
                  color: expandedMeals[`${day.id}-breakfast`] ? 'white' : '#1D1D1F'
                }}
              >
                <span className="flex items-center gap-2">
                  <span>🌅</span>
                  <span>Breakfast</span>
                </span>
                <span className="transform transition-transform duration-300" style={{
                  transform: expandedMeals[`${day.id}-breakfast`] ? 'rotate(180deg)' : 'rotate(0deg)'
                }}>▼</span>
              </button>
              {expandedMeals[`${day.id}-breakfast`] && (
                <div className="mt-2 animate-slide-up">
                  <MealCard
                    meal={day.breakfast}
                    day={day.day}
                    isFavorite={favorites.includes(`${day.id}-breakfast`)}
                    onToggleFavorite={() => toggleFavorite(`${day.id}-breakfast`)}
                    onViewDetails={() => openMealModal(day.breakfast, day.day)}
                    viewMode={viewMode}
                  />
                </div>
              )}
            </div>

            {/* Lunch Button */}
            <div>
              <button
                onClick={() => toggleMeal(day.id, 'lunch')}
                className="w-full px-4 py-3 rounded-xl font-medium text-left transition-all duration-300 flex items-center justify-between"
                style={{
                  backgroundColor: expandedMeals[`${day.id}-lunch`] ? '#FF9500' : '#F5F5F7',
                  color: expandedMeals[`${day.id}-lunch`] ? 'white' : '#1D1D1F'
                }}
              >
                <span className="flex items-center gap-2">
                  <span>☀️</span>
                  <span>Lunch</span>
                </span>
                <span className="transform transition-transform duration-300" style={{
                  transform: expandedMeals[`${day.id}-lunch`] ? 'rotate(180deg)' : 'rotate(0deg)'
                }}>▼</span>
              </button>
              {expandedMeals[`${day.id}-lunch`] && (
                <div className="mt-2 animate-slide-up">
                  <MealCard
                    meal={day.lunch}
                    day={day.day}
                    isFavorite={favorites.includes(`${day.id}-lunch`)}
                    onToggleFavorite={() => toggleFavorite(`${day.id}-lunch`)}
                    onViewDetails={() => openMealModal(day.lunch, day.day)}
                    viewMode={viewMode}
                  />
                </div>
              )}
            </div>

            {/* Dinner Button */}
            <div>
              <button
                onClick={() => toggleMeal(day.id, 'dinner')}
                className="w-full px-4 py-3 rounded-xl font-medium text-left transition-all duration-300 flex items-center justify-between"
                style={{
                  backgroundColor: expandedMeals[`${day.id}-dinner`] ? '#007AFF' : '#F5F5F7',
                  color: expandedMeals[`${day.id}-dinner`] ? 'white' : '#1D1D1F'
                }}
              >
                <span className="flex items-center gap-2">
                  <span>🌙</span>
                  <span>Dinner</span>
                </span>
                <span className="transform transition-transform duration-300" style={{
                  transform: expandedMeals[`${day.id}-dinner`] ? 'rotate(180deg)' : 'rotate(0deg)'
                }}>▼</span>
              </button>
              {expandedMeals[`${day.id}-dinner`] && (
                <div className="mt-2 animate-slide-up">
                  <MealCard
                    meal={day.dinner}
                    day={day.day}
                    isFavorite={favorites.includes(`${day.id}-dinner`)}
                    onToggleFavorite={() => toggleFavorite(`${day.id}-dinner`)}
                    onViewDetails={() => openMealModal(day.dinner, day.day)}
                    viewMode={viewMode}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
};

export default MealGrid;

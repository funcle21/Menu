import React from 'react';
import { Heart, Clock } from 'lucide-react';

const MealCard = ({ 
  meal, 
  day, 
  isFavorite, 
  onToggleFavorite, 
  onViewDetails,
  viewMode 
}) => {
  const getCategoryColor = (category) => {
    switch (category) {
      case 'breakfast':
        return 'bg-neutral-100';
      case 'lunch':
        return 'bg-neutral-100';
      case 'dinner':
        return 'bg-neutral-100';
      default:
        return 'bg-neutral-100';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'breakfast':
        return '🌅';
      case 'lunch':
        return '☀️';
      case 'dinner':
        return '🌙';
      default:
        return '🍽️';
    }
  };

  return (
    <div className={`
      bg-white minimal-shadow rounded-xl overflow-hidden cursor-pointer group relative
      hover:shadow-lg transition-all duration-300
      ${viewMode === 'list' ? 'flex flex-col h-full' : ''}
      border border-neutral-200
    `}>
      {/* Card Header */}
      <div className={`${getCategoryColor(meal.category)} p-5 relative`}>
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">{getCategoryIcon(meal.category)}</span>
            <span className="text-neutral-700 font-medium text-sm capitalize bg-white px-3 py-1 rounded-full border border-neutral-200">
              {meal.category}
            </span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
            className="text-neutral-600 hover:text-neutral-900 hover:scale-110 transition-all duration-300 bg-white rounded-full p-2 border border-neutral-200"
          >
            <Heart 
              size={18} 
              fill={isFavorite ? 'currentColor' : 'none'} 
              className={isFavorite ? 'text-red-500' : ''}
            />
          </button>
        </div>
        <div className="text-6xl mt-4 mb-2 group-hover:scale-110 transition-all duration-300">
          {meal.image}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-grow bg-white" onClick={onViewDetails}>
        <h4 className="text-lg font-bold text-neutral-900 mb-2 line-clamp-2 group-hover:text-neutral-700 transition-colors">
          {meal.name}
        </h4>
        <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
          {meal.description}
        </p>

        {/* Nutritional Info */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-neutral-50 rounded-lg p-3 text-center border border-neutral-200">
            <div className="text-base font-bold text-neutral-900">{meal.calories}</div>
            <div className="text-xs text-neutral-600">calories</div>
          </div>
          <div className="bg-neutral-50 rounded-lg p-3 text-center border border-neutral-200">
            <div className="text-base font-bold text-neutral-900">{meal.protein}</div>
            <div className="text-xs text-neutral-600">protein</div>
          </div>
        </div>

        {/* Ingredients Preview */}
        <div className="mb-5">
          <div className="flex flex-wrap gap-1.5">
            {meal.ingredients.slice(0, 3).map((ingredient, index) => (
              <span 
                key={index}
                className="text-xs bg-neutral-100 text-neutral-700 px-3 py-1 rounded-full border border-neutral-200"
              >
                {ingredient}
              </span>
            ))}
            {meal.ingredients.length > 3 && (
              <span className="text-xs bg-neutral-900 text-white px-3 py-1 rounded-full">
                +{meal.ingredients.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* View Details Button */}
        <button
          onClick={onViewDetails}
          className="w-full bg-neutral-900 text-white py-2.5 rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-neutral-800"
        >
          View Details
        </button>
      </div>

      {/* Bottom Accent */}
      <div className="h-1 bg-neutral-900 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
    </div>
  );
};

export default MealCard;

import React, { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { shoppingList } from '../data/mealData';

const ShoppingList = () => {
  const [checkedItems, setCheckedItems] = useState([]);

  const toggleItem = (category, item) => {
    const itemId = `${category}-${item}`;
    setCheckedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const getCategoryIcon = (category) => {
    const icons = {
      grains: '🌾',
      proteins: '🥩',
      vegetables: '🥬',
      fruits: '🍎',
      dairy: '🥛',
      seasonings: '🧂',
      other: '🛒'
    };
    return icons[category] || '📦';
  };

  const getCategoryColor = (category) => {
    const colors = {
      grains: 'bg-neutral-100',
      proteins: 'bg-neutral-100',
      vegetables: 'bg-neutral-100',
      fruits: 'bg-neutral-100',
      dairy: 'bg-neutral-100',
      seasonings: 'bg-neutral-100',
      other: 'bg-neutral-100'
    };
    return colors[category] || 'bg-neutral-100';
  };

  return (
    <section id="shopping" className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-block p-3 bg-neutral-900 rounded-full mb-3">
            <ShoppingCart className="text-white" size={40} />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
            Shopping List
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Everything you need for your month-long meal plan
          </p>
        </div>

        {/* Shopping List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Object.entries(shoppingList).map(([category, items], index) => (
            <div
              key={category}
              className="bg-white rounded-xl minimal-shadow overflow-hidden animate-slide-up border border-neutral-200"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Category Header */}
              <div className={`${getCategoryColor(category)} p-4 border-b border-neutral-200`}>
                <div className="flex items-center space-x-3">
                  <span className="text-4xl">{getCategoryIcon(category)}</span>
                  <h3 className="text-xl font-bold text-neutral-900 capitalize">
                    {category}
                  </h3>
                </div>
              </div>

              {/* Items List */}
              <div className="p-4">
                <ul className="space-y-2">
                  {items.map((item, itemIndex) => {
                    const itemId = `${category}-${item}`;
                    const isChecked = checkedItems.includes(itemId);
                    
                    return (
                      <li key={itemIndex}>
                        <label className="flex items-center space-x-3 p-2 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors group">
                          <div className="relative">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleItem(category, item)}
                              className="sr-only"
                            />
                            <div className={`
                              w-5 h-5 rounded border-2 flex items-center justify-center transition-all
                              ${isChecked 
                                ? 'bg-neutral-900 border-neutral-900' 
                                : 'border-neutral-300 group-hover:border-neutral-900'
                              }
                            `}>
                              {isChecked && <Check size={14} className="text-white" />}
                            </div>
                          </div>
                          <span className={`
                            text-neutral-700 transition-all
                            ${isChecked ? 'line-through text-neutral-400' : 'group-hover:text-neutral-900'}
                          `}>
                            {item}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Item Count */}
              <div className="px-4 pb-4">
                <div className="text-sm text-neutral-500 text-center">
                  {checkedItems.filter(id => id.startsWith(category)).length} / {items.length} items
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-white rounded-xl minimal-shadow p-6 md:p-8 animate-fade-in border border-neutral-200">
          <h3 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center">
            <span className="text-3xl mr-3">💡</span>
            Shopping Tips
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <span className="text-2xl">🛍️</span>
              <div>
                <h4 className="font-semibold text-neutral-900">Shop Fresh Weekly</h4>
                <p className="text-sm text-neutral-600">Buy vegetables and fruits weekly for freshness</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl">❄️</span>
              <div>
                <h4 className="font-semibold text-neutral-900">Freeze for Later</h4>
                <p className="text-sm text-neutral-600">Meat and fish can be bought in bulk and frozen</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl">🏪</span>
              <div>
                <h4 className="font-semibold text-neutral-900">Local Markets</h4>
                <p className="text-sm text-neutral-600">Visit local markets for fresh produce at better prices</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl">📝</span>
              <div>
                <h4 className="font-semibold text-neutral-900">Check Your Pantry</h4>
                <p className="text-sm text-neutral-600">Review what you have before shopping to avoid duplicates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShoppingList;

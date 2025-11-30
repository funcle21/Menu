import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WeekSelector from './components/WeekSelector';
import MealGrid from './components/MealGrid';
import ShoppingList from './components/ShoppingList';
import NutritionInfo from './components/NutritionInfo';
import Footer from './components/Footer';
import { mealData } from './data/mealData';

function App() {
  const [selectedWeek, setSelectedWeek] = useState('week1');
  const [selectedDay, setSelectedDay] = useState(null);
  const [viewMode, setViewMode] = useState('card'); // 'card' or 'list'
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null);

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('mealFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('mealFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (mealId) => {
    setFavorites(prev => 
      prev.includes(mealId) 
        ? prev.filter(id => id !== mealId)
        : [...prev, mealId]
    );
  };

  const openMealModal = (meal, day) => {
    setSelectedMeal({ ...meal, day });
    setShowModal(true);
  };

  const closeMealModal = () => {
    setShowModal(false);
    setSelectedMeal(null);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar scrollToSection={scrollToSection} />
      
      <Hero scrollToSection={scrollToSection} />
      
      <section id="menu" className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
              Your Monthly Meal Plan
            </h2>
            <p className="text-base text-neutral-600 max-w-2xl mx-auto">
              A balanced diet using locally available Kenyan ingredients and traditional dishes
            </p>
          </div>

          <WeekSelector 
            selectedWeek={selectedWeek}
            setSelectedWeek={setSelectedWeek}
            viewMode={viewMode}
            setViewMode={setViewMode}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />

          <MealGrid 
            weekData={mealData[selectedWeek]}
            viewMode={viewMode}
            searchTerm={searchTerm}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            openMealModal={openMealModal}
          />
        </div>
      </section>

      <NutritionInfo />
      
      <ShoppingList />
      
      <Footer />

      {/* Meal Detail Modal */}
      {showModal && selectedMeal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop animate-fade-in"
          onClick={closeMealModal}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in border border-neutral-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              {/* Modal Header */}
              <div className="bg-neutral-900 text-white p-6 rounded-t-2xl">
                <button
                  onClick={closeMealModal}
                  className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="text-6xl mb-3">{selectedMeal.image}</div>
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{selectedMeal.name}</h3>
                <p className="text-white/90">{selectedMeal.day} • {selectedMeal.category}</p>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-2">Description</h4>
                  <p className="text-neutral-600">{selectedMeal.description}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-3">Nutritional Information</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-neutral-50 rounded-lg p-3 text-center border border-neutral-200">
                      <div className="text-2xl font-bold text-neutral-900">{selectedMeal.calories}</div>
                      <div className="text-sm text-neutral-600">Calories</div>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-3 text-center border border-neutral-200">
                      <div className="text-2xl font-bold text-neutral-900">{selectedMeal.protein}</div>
                      <div className="text-sm text-neutral-600">Protein</div>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-3 text-center border border-neutral-200">
                      <div className="text-2xl font-bold text-neutral-900">{selectedMeal.carbs}</div>
                      <div className="text-sm text-neutral-600">Carbs</div>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-3 text-center border border-neutral-200">
                      <div className="text-2xl font-bold text-neutral-900">{selectedMeal.fats}</div>
                      <div className="text-sm text-neutral-600">Fats</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-3">Ingredients</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMeal.ingredients.map((ingredient, index) => (
                      <span 
                        key={index}
                        className="bg-neutral-100 text-neutral-700 px-3 py-1 rounded-full text-sm border border-neutral-200"
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedMeal.recipe && (
                  <div className="bg-neutral-50 rounded-xl p-5 border border-neutral-200">
                    <h4 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center">
                      <span className="text-2xl mr-2">👨‍🍳</span>
                      Recipe Instructions
                    </h4>
                    
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="bg-white rounded-lg p-3 text-center border border-neutral-200">
                        <div className="text-xs text-neutral-500 mb-1">Prep Time</div>
                        <div className="text-sm font-semibold text-neutral-900">{selectedMeal.recipe.prepTime}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 text-center border border-neutral-200">
                        <div className="text-xs text-neutral-500 mb-1">Cook Time</div>
                        <div className="text-sm font-semibold text-neutral-900">{selectedMeal.recipe.cookTime}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 text-center border border-neutral-200">
                        <div className="text-xs text-neutral-500 mb-1">Servings</div>
                        <div className="text-sm font-semibold text-neutral-900">{selectedMeal.recipe.servings}</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {selectedMeal.recipe.instructions.map((step, index) => (
                        <div key={index} className="flex items-start space-x-3 bg-white rounded-lg p-3 border border-neutral-200">
                          <div className="flex-shrink-0 w-7 h-7 bg-neutral-900 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <p className="text-sm text-neutral-700 flex-1 pt-1">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={closeMealModal}
                  className="w-full bg-neutral-900 text-white py-3 rounded-lg font-semibold hover:bg-neutral-800 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

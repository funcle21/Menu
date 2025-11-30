import React from 'react';
import { Activity, Droplet, Award, TrendingUp } from 'lucide-react';
import { nutritionInfo } from '../data/mealData';

const NutritionInfo = () => {
  const benefits = [
    {
      icon: <Activity className="text-neutral-900" size={32} />,
      title: 'Balanced Nutrition',
      description: 'Each meal provides balanced macronutrients for optimal health',
    },
    {
      icon: <Droplet className="text-neutral-900" size={32} />,
      title: 'Stay Hydrated',
      description: 'Remember to drink 8-10 glasses of water throughout the day',
    },
    {
      icon: <Award className="text-neutral-900" size={32} />,
      title: 'Quality Ingredients',
      description: 'Fresh, locally sourced Kenyan ingredients for authentic taste',
    },
    {
      icon: <TrendingUp className="text-neutral-900" size={32} />,
      title: 'Sustainable Energy',
      description: 'Whole grains and proteins for sustained energy all day',
    }
  ];

  return (
    <section id="nutrition" className="py-12 px-4 sm:px-6 lg:px-8 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-block p-3 bg-neutral-900 rounded-full mb-3">
            <span className="text-4xl">🥗</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
            Nutrition Information
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Understanding the nutritional value of your personalized meal plan
          </p>
        </div>

        {/* Daily Overview */}
        <div className="mb-12 bg-white rounded-2xl p-8 minimal-shadow animate-slide-up border border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-block p-4 bg-neutral-100 rounded-xl mb-3 border border-neutral-200">
                <span className="text-4xl">🔥</span>
              </div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-2">{nutritionInfo.dailyCalories}</h3>
              <p className="text-neutral-600">Daily Calories</p>
            </div>
            <div className="text-center">
              <div className="inline-block p-4 bg-neutral-100 rounded-xl mb-3 border border-neutral-200">
                <span className="text-4xl">⚖️</span>
              </div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-2">3 Meals</h3>
              <p className="text-neutral-600">Per Day</p>
            </div>
            <div className="text-center">
              <div className="inline-block p-4 bg-neutral-100 rounded-xl mb-3 border border-neutral-200">
                <span className="text-4xl">💧</span>
              </div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-2">8-10 Glasses</h3>
              <p className="text-neutral-600">Water Daily</p>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-xl minimal-shadow p-6 hover:shadow-lg transition-shadow animate-scale-in border border-neutral-200"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex p-3 bg-neutral-100 rounded-lg mb-4 border border-neutral-200">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-neutral-600 text-sm">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Nutrition Notes */}
        <div className="bg-neutral-900 rounded-2xl p-8 text-white minimal-shadow animate-fade-in">
          <h3 className="text-2xl md:text-3xl font-bold mb-6 flex items-center">
            <span className="text-4xl mr-3">📋</span>
            Important Nutrition Notes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {nutritionInfo.notes.map((note, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <p className="text-white/90">{note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Macronutrients Breakdown */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 minimal-shadow border border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xl font-bold text-neutral-900">Proteins</h4>
              <span className="text-3xl">🥩</span>
            </div>
            <p className="text-neutral-600 mb-3">Essential for muscle growth and repair</p>
            <div className="space-y-2 text-sm text-neutral-700">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-neutral-900 rounded-full"></span>
                <span>Chicken, beef, fish</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-neutral-900 rounded-full"></span>
                <span>Beans, lentils, eggs</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 minimal-shadow border border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xl font-bold text-neutral-900">Carbohydrates</h4>
              <span className="text-3xl">🌾</span>
            </div>
            <p className="text-neutral-600 mb-3">Primary energy source for your body</p>
            <div className="space-y-2 text-sm text-neutral-700">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-neutral-900 rounded-full"></span>
                <span>Ugali, rice, chapati</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-neutral-900 rounded-full"></span>
                <span>Potatoes, plantains</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 minimal-shadow border border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xl font-bold text-neutral-900">Healthy Fats</h4>
              <span className="text-3xl">🥑</span>
            </div>
            <p className="text-neutral-600 mb-3">Important for brain health and hormone production</p>
            <div className="space-y-2 text-sm text-neutral-700">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-neutral-900 rounded-full"></span>
                <span>Avocados, nuts</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-neutral-900 rounded-full"></span>
                <span>Cooking oil, fish</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NutritionInfo;

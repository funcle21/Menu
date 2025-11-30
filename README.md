# 🥗 Nairobi Diet Menu Website

A modern, visually stunning diet menu website showcasing a one-month balanced meal plan featuring traditional Kenyan cuisine. Built with React, Tailwind CSS, and Vite for optimal performance and responsiveness.

![Diet Menu Website](https://img.shields.io/badge/React-18.2.0-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.3.6-38bdf8) ![Vite](https://img.shields.io/badge/Vite-5.0.8-646cff)

## ✨ Features

### 🎨 Design & Visual Style
- **Fresh Color Palette**: Vibrant greens (#10B981), warm oranges (#F59E0B), and earth tones
- **Modern Typography**: Poppins for body text, Playfair Display for headings
- **Smooth Animations**: Fade-ins, slide-ups, hover effects, and transitions
- **Food Emojis**: Visual representations of each meal with icons
- **Gradient Backgrounds**: Subtle gradients and patterns throughout

### 📱 Responsive Design
- **Mobile-First Approach**: Optimized for all screen sizes
- **Breakpoints**:
  - Mobile: < 768px (1 column layout)
  - Tablet: 768-1024px (2 columns)
  - Desktop: > 1024px (3-4 columns)
- **Touch-Friendly**: Large buttons and spacing on mobile
- **Hamburger Menu**: Mobile navigation with smooth animations
- **Readable Typography**: Minimum 16px on mobile

### 🍽️ Interactive Features
- **Week Selector**: Easy navigation between 4 weeks
- **Meal Details Modal**: Click any meal card to view full details
- **Search Functionality**: Filter meals by name or ingredients
- **View Modes**: Toggle between card and list views
- **Favorite Meals**: Save and mark your favorite meals (persists in localStorage)
- **Shopping List**: Interactive checklist with print functionality
- **Smooth Scrolling**: Navigate sections seamlessly

### 📊 Content Sections
1. **Hero Section**: Eye-catching banner with CTA buttons
2. **Weekly Menu Display**: 28 days of meals (breakfast, lunch, dinner)
3. **Meal Cards**: Each card includes:
   - Meal name and emoji/icon
   - Description
   - Nutritional info (calories, protein, carbs, fats)
   - Ingredients list
   - Expandable detail view
4. **Nutrition Information**: Daily calorie goals and health tips
5. **Shopping List**: Organized by category with checkboxes
6. **Footer**: Contact info and navigation links

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd "c:\Users\Funcle\Desktop\JONATHAN\Upwork Projects\Menu"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   The app will automatically open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🏗️ Project Structure

```
Menu/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky navigation bar
│   │   ├── Hero.jsx            # Landing hero section
│   │   ├── WeekSelector.jsx    # Week tabs and filters
│   │   ├── MealGrid.jsx        # Grid container for meals
│   │   ├── MealCard.jsx        # Individual meal cards
│   │   ├── ShoppingList.jsx    # Interactive shopping list
│   │   ├── NutritionInfo.jsx   # Nutrition information
│   │   └── Footer.jsx          # Footer with links
│   ├── data/
│   │   └── mealData.js         # All meal plan data
│   ├── App.jsx                 # Main app component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## 🎨 Color Palette

- **Primary Green**: #10B981 (Fresh, healthy)
- **Primary Dark Green**: #059669
- **Secondary Orange**: #F59E0B (Warm, appetizing)
- **Secondary Light Orange**: #FB923C
- **Background**: #FAFAF9 (Off-white)
- **Text**: #1F2937 (Dark gray)

## 📦 Tech Stack

- **Frontend Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.3.6
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Poppins, Playfair Display)

## 🍱 Meal Plan Overview

The website features a **one-month balanced meal plan** with:
- 28 days of complete meals
- Traditional Kenyan dishes
- Locally available ingredients in Nairobi
- Balanced nutrition (2,000-2,500 calories/day)
- Breakfast, lunch, and dinner for each day

### Sample Dishes Include:
- **Breakfast**: Uji, Mandazi, Chapati, Pancakes, Porridge
- **Lunch**: Ugali, Pilau, Nyama Choma, Chicken Biryani, Fish Curry
- **Dinner**: Githeri, Mukimo, Spaghetti, Fried Rice, Vegetable Stew

## 🛒 Shopping List Categories

1. **Grains & Starches**: Maize flour, rice, chapati flour, pasta, oats
2. **Proteins**: Chicken, beef, fish, eggs, beans, lentils
3. **Vegetables**: Sukuma wiki, spinach, cabbage, tomatoes, potatoes
4. **Fruits**: Bananas, mangoes, papaya, avocados
5. **Dairy**: Milk, yogurt, butter
6. **Seasonings**: Spices, oils, herbs

## 📱 Responsive Features

- **Mobile (< 768px)**: Single column, hamburger menu, stacked content
- **Tablet (768-1024px)**: Two columns, expanded navigation
- **Desktop (> 1024px)**: Three to four columns, full navigation bar

## 🎯 Key Features Implemented

✅ Responsive navigation with mobile hamburger menu  
✅ Smooth scroll navigation between sections  
✅ Week selector with 4 weeks of meal plans  
✅ Interactive meal cards with hover effects  
✅ Modal popup for detailed meal information  
✅ Search functionality to filter meals  
✅ Toggle between card and list views  
✅ Favorite meals with localStorage persistence  
✅ Interactive shopping list with checkboxes  
✅ Print-friendly styling  
✅ Comprehensive nutrition information  
✅ Modern animations and transitions  
✅ Food emoji icons throughout  
✅ Gradient backgrounds and accents  

## 🖨️ Print Functionality

The website includes print-friendly styling:
- Click "Print Menu" in the navigation
- Shopping list can be printed with checkboxes
- Clean layout optimized for paper

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Customization

### Modify Meal Data
Edit `src/data/mealData.js` to update meals, ingredients, or nutritional information.

### Change Colors
Update `tailwind.config.js` to customize the color palette.

### Adjust Animations
Modify animation classes in `src/index.css` or component files.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Author

Created with ❤️ for the Nairobi community

---

## 🎉 Quick Start Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔥 Performance Optimizations

- Lazy loading for images
- Optimized bundle size with Vite
- CSS animations using GPU acceleration
- Efficient React component structure
- Minimal dependencies

## 📸 Screenshots

### Desktop View
- Full navigation bar
- Three-column meal grid
- Interactive hover effects

### Mobile View
- Hamburger menu
- Single-column layout
- Touch-friendly buttons

### Features
- Modal meal details
- Interactive shopping list
- Week selector tabs

---

**Enjoy your personalized Nairobi meal plan! 🇰🇪**

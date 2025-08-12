import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, setSelectedCategory }) => (
  <div className="p-4">
    <div className="flex overflow-x-auto gap-2 pb-2">
      {categories.map(category => (
        <button key={category.id} onClick={() => setSelectedCategory(category.id)} className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${selectedCategory === category.id ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-orange-50'}`}>
          <span>{category.icon}</span>
          {category.name}
        </button>
      ))}
    </div>
  </div>
);

export default CategoryFilter;
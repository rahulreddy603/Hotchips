import React from 'react';
import MenuItemCard from './MenuItemCard';

const MenuItemCardList = ({ filteredItems, selectedCategory, categories, addToCart }) => (
  <div className="px-4 pb-20">
    <div className="mb-4">
      <h2 className="text-lg font-bold text-gray-800 mb-1">
        {selectedCategory === 'all' ? 'All Items' : categories.find(c => c.id === selectedCategory)?.name}
      </h2>
      <p className="text-gray-500 text-sm">{filteredItems.length} items available</p>
    </div>
    {filteredItems.map(item => (
      <MenuItemCard key={item.id} item={item} addToCart={addToCart} />
    ))}
  </div>
);

export default MenuItemCardList;
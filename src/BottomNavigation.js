import React from 'react';
import { Menu, ShoppingCart, Phone } from 'lucide-react';

const BottomNavigation = ({ activeTab, setActiveTab, setShowCart, cart }) => (
  <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm bg-white border-t border-gray-200 p-4">
    <div className="flex justify-around">
      <button onClick={() => setActiveTab('menu')} className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${activeTab === 'menu' ? 'text-orange-500 bg-orange-50' : 'text-gray-500'}`}>
        <Menu size={20} />
        <span className="text-xs">Menu</span>
      </button>
      <button onClick={() => setShowCart(true)} className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg text-gray-500 hover:text-orange-500 transition-all relative">
        <ShoppingCart size={20} />
        <span className="text-xs">Cart</span>
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
            {cart.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
        )}
      </button>
      <button onClick={() => setActiveTab('contact')} className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${activeTab === 'contact' ? 'text-orange-500 bg-orange-50' : 'text-gray-500'}`}>
        <Phone size={20} />
        <span className="text-xs">Contact</span>
      </button>
    </div>
  </div>
);

export default BottomNavigation;
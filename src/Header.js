
import { ShoppingCart, Star, Clock, MapPin } from 'lucide-react';

const Header = ({ cart, setShowCart }) => (
  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-b-3xl shadow-lg">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h1 className="text-xl font-bold">Shree Laxmi</h1>
        <p className="text-orange-100 text-sm">Hot Chips & Snacks</p>
      </div>
      <div className="relative">
        <button onClick={() => setShowCart(true)} className="bg-white/20 p-3 rounded-full backdrop-blur-sm hover:bg-white/30 transition-all">
          <ShoppingCart size={20} />
        </button>
        {cart.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-yellow-400 text-orange-800 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
            {cart.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
        )}
      </div>
    </div>
    <div className="flex items-center gap-4 text-sm text-orange-100">
      <div className="flex items-center gap-1">
        <Star size={16} fill="currentColor" />
        <span>4.8</span>
      </div>
      <div className="flex items-center gap-1">
        <Clock size={16} />
        <span>15-30 min</span>
      </div>
      <div className="flex items-center gap-1">
        <MapPin size={16} />
        <span>Free Delivery</span>
      </div>
    </div>
  </div>
);

export default Header;
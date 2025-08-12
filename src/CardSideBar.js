import React from 'react';
import { X, Minus, Plus, Navigation } from 'lucide-react';

const CartSidebar = ({
  cart, setShowCart, updateQuantity, getSubTotal, getFinalTotal,
  isMinimumOrderMet, canPlaceOrder, userLocation, isLocationLoading,
  locationError, isWithinDeliveryArea, getUserLocation,
  DELIVERY_CHARGE, MINIMUM_ORDER
}) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
    <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl transform transition-transform">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-lg font-bold text-gray-800">Your Order</h2>
        <button onClick={() => setShowCart(false)}>
          <X size={20} />
        </button>
      </div>
      <div className="p-4 flex-1 overflow-y-auto">
        {cart.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Your cart is empty</p>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className="flex items-center gap-3 py-3 border-b border-gray-100">
                <div className="flex-1">
                  <h3 className="font-medium text-sm text-gray-800">{item.name}</h3>
                  <p className="text-xs text-gray-500">{item.size}</p>
                  <p className="font-semibold text-orange-600">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, -1)} className="bg-gray-100 p-1 rounded-full hover:bg-gray-200">
                    <Minus size={12} />
                  </button>
                  <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="bg-orange-500 text-white p-1 rounded-full hover:bg-orange-600">
                    <Plus size={12} />
                  </button>
                </div>
              </div>
            ))}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center text-gray-600">
                  <span>Subtotal:</span>
                  <span>₹{getSubTotal()}</span>
                </div>
                <div className="flex justify-between items-center text-gray-600">
                  <span>Delivery Charges:</span>
                  <span>₹{DELIVERY_CHARGE}</span>
                </div>
                <div className="flex justify-between items-center font-bold text-lg border-t pt-2">
                  <span className="text-gray-800">Total:</span>
                  <span className="text-orange-600">₹{getFinalTotal()}</span>
                </div>
              </div>
              {!isMinimumOrderMet() && getSubTotal() > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                  <p className="text-red-600 text-sm text-center">
                    ⚠️ Minimum order ₹150 required. Add ₹{MINIMUM_ORDER - getSubTotal()} more to proceed.
                  </p>
                </div>
              )}
              {cart.length > 0 && (
                <div className="mb-3">
                  {!userLocation && !isLocationLoading && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                      <p className="text-blue-700 text-sm text-center mb-3">
                        📍 We need your location to check delivery availability
                      </p>
                      <button onClick={getUserLocation} className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
                        <Navigation size={16} />
                        Get My Location
                      </button>
                    </div>
                  )}
                  {isLocationLoading && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-3">
                      <p className="text-yellow-700 text-sm text-center">
                        📍 Getting your location...
                      </p>
                    </div>
                  )}
                  {locationError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                      <p className="text-red-600 text-sm text-center mb-2">❌ {locationError}</p>
                      <button onClick={getUserLocation} className="w-full bg-red-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-red-600 transition-all">
                        Try Again
                      </button>
                    </div>
                  )}
                  {userLocation && isWithinDeliveryArea === false && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                      <p className="text-red-600 text-sm text-center">
                        ❌ Sorry! You are outside our delivery area (3.5km radius).
                      </p>
                    </div>
                  )}
                  {userLocation && isWithinDeliveryArea === true && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                      <p className="text-green-600 text-sm text-center">
                        ✅ Great! You're in our delivery area.
                      </p>
                    </div>
                  )}
                </div>
              )}
              <button disabled={!canPlaceOrder()} className={`w-full py-3 rounded-xl font-semibold transition-all ${canPlaceOrder() ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>
                {cart.length === 0 ? 'Add Items to Cart' : !userLocation ? 'Get Location to Order' : isWithinDeliveryArea === false ? 'Outside Delivery Area' : !isMinimumOrderMet() ? `Minimum ₹${MINIMUM_ORDER} Required` : 'Place Order'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  </div>
);

export default CartSidebar;
const MenuItemCard = ({ item, addToCart }) => (
  <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-4 mb-3">
    <div className="flex justify-between items-start">
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800 text-sm mb-1">{item.name}</h3>
        {item.special ? (
          <p className="text-orange-600 font-medium text-xs mb-2">{item.special}</p>
        ) : (
          <div className="flex gap-3 mb-2">
            {item.price100 && (
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-500">100g:</span>
                <span className="font-semibold text-orange-600">₹{item.price100}</span>
              </div>
            )}
            {item.price250 && (
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-500">250g:</span>
                <span className="font-semibold text-orange-600">₹{item.price250}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
    {/* Add special button for special items */}
    {item.special ? (
      <div className="mt-3">
        {/* You can set the price according to your description */}
        {item.name === "Butter Chakali" && (
          <button
            onClick={() => addToCart(item, 'Packet', 60)}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-3 rounded-lg text-xs font-medium hover:from-orange-600 hover:to-red-600 transition-all"
          >
            Add Packet (₹60)
          </button>
        )}
        {item.name === "Chikki" && (
          <>
            <button
              onClick={() => addToCart(item, 'Small Pack', 20)}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-3 rounded-lg text-xs font-medium hover:from-orange-600 hover:to-red-600 transition-all mb-2"
            >
              Add Small Pack (₹20)
            </button>
            <button
              onClick={() => addToCart(item, 'Large Pack', 60)}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-3 rounded-lg text-xs font-medium hover:from-orange-600 hover:to-red-600 transition-all"
            >
              Add Large Pack (₹60)
            </button>
          </>
        )}
      </div>
    ) : (
      <div className="flex gap-2 mt-3">
        {item.price100 && (
          <button onClick={() => addToCart(item, '100g', item.price100)} className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-3 rounded-lg text-xs font-medium hover:from-orange-600 hover:to-red-600 transition-all">
            Add 100g
          </button>
        )}
        {item.price250 && (
          <button onClick={() => addToCart(item, '250g', item.price250)} className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-3 rounded-lg text-xs font-medium hover:from-orange-600 hover:to-red-600 transition-all">
            Add 250g
          </button>
        )}
      </div>
    )}
  </div>
);
export default MenuItemCard;
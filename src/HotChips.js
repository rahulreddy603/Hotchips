import React, { useState } from 'react';
import Header from './Header';
import CategoryFilter from './CategoryFilter';
import MenuItemCardList from './MenuItemCardList';


import BottomNavigation from './BottomNavigation';
import CartSidebar from './CardSideBar';
import ContactSection from './ConatctSection';

const HotChips = () => {
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('menu');
  const [showCart, setShowCart] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState('');
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const [isWithinDeliveryArea, setIsWithinDeliveryArea] = useState(null);

  const STORE_LOCATION = { lat: 18.6298, lng: 73.7997 };
  const MAX_DELIVERY_DISTANCE = 3.5;

  const menuItems = [
    { id: 1, name: 'Salted Potato Chips', price100: 70, price250: 150, category: 'chips' },
    { id: 2, name: 'Spicy Potato Chips', price100: 70, price250: 150, category: 'chips' },
    { id: 3, name: 'Salted Banana Chips', price100: 70, price250: 150, category: 'chips' },
    { id: 4, name: 'Spicy Banana Chips', price100: 70, price250: 150, category: 'chips' },
    { id: 5, name: 'Coconut Banana Chips', price100: 90, price250: 200, category: 'chips' },
    { id: 6, name: 'Palak Chips', price100: 80, price250: 170, category: 'chips' },
    { id: 7, name: 'Karela Chips', price100: 80, price250: 170, category: 'chips' },
    { id: 8, name: 'Panass Chips', price100: 80, price250: 180, category: 'chips' },
    { id: 9, name: 'Chillimilli', price100: 70, price250: 150, category: 'snacks' },
    { id: 10, name: 'Soya Stick', price100: 70, price250: 150, category: 'snacks' },
    { id: 11, name: 'Baaji Sev', price100: 60, price250: 130, category: 'sev' },
    { id: 12, name: 'Zero Number Sev', price100: 60, price250: 130, category: 'sev' },
    { id: 13, name: 'Lasun Sev', price100: 60, price250: 130, category: 'sev' },
    { id: 14, name: 'Pasta', price100: 70, price250: 150, category: 'snacks' },
    { id: 15, name: 'Soya Wati', price100: 70, price250: 150, category: 'snacks' },
    { id: 16, name: 'Batata Chivada', price100: 70, price250: 150, category: 'mixture' },
    { id: 17, name: 'Sabudana Chivada', price100: 70, price250: 150, category: 'mixture' },
    { id: 18, name: 'Mix Farsan', price100: 60, price250: 130, category: 'mixture' },
    { id: 19, name: 'Lasun Farsan', price100: 60, price250: 130, category: 'mixture' },
    { id: 20, name: 'Dial Moth Farsan', price100: 60, price250: 130, category: 'mixture' },
    { id: 21, name: 'Tikhat Bhandag', price100: 60, price250: 130, category: 'mixture' },
    { id: 22, name: 'Sweet Bhandag', price100: 60, price250: 130, category: 'mixture' },
    { id: 23, name: 'Shengadane Laddu', price100: 75, price250: 180, category: 'sweet' },
    { id: 24, name: 'Dry Fruit Laddu', price100: 85, price250: 200, category: 'sweet' },
    { id: 25, name: 'Palak Chakali', price100: 65, price250: 150, category: 'chakali' },
    { id: 26, name: 'Bhajani Chakali', price100: 65, price250: 150, category: 'chakali' },
    { id: 27, name: 'Butter Chakali', price100: null, price250: null, special: '60rs Packets', category: 'chakali' },
    { id: 28, name: 'Chikki', price100: null, price250: null, special: '20 Small Pack - 60 Large Pack', category: 'sweet' }
  ];

  const categories = [
    { id: 'all', name: 'All', icon: '🍽️' },
    { id: 'chips', name: 'Chips', icon: '🥔' },
    { id: 'sev', name: 'Sev', icon: '🍜' },
    { id: 'mixture', name: 'Mixture', icon: '🥣' },
    { id: 'snacks', name: 'Snacks', icon: '🍿' },
    { id: 'sweet', name: 'Sweets', icon: '🍭' },
    { id: 'chakali', name: 'Chakali', icon: '🥨' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const addToCart = (item, size, price) => {
    const cartItem = { id: `${item.id}-${size}`, name: item.name, size, price, quantity: 1 };
    const existingItem = cart.find(c => c.id === cartItem.id);
    if (existingItem) {
      setCart(cart.map(c => c.id === cartItem.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, cartItem]);
    }
  };

  const updateQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const DELIVERY_CHARGE = 50;
  const MINIMUM_ORDER = 150;

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    return distance;
  };

  const getUserLocation = () => {
    setIsLocationLoading(true);
    setLocationError('');
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by this browser');
      setIsLocationLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;
        setUserLocation({ lat: userLat, lng: userLng });
        const distance = calculateDistance(STORE_LOCATION.lat, STORE_LOCATION.lng, userLat, userLng);
        setIsWithinDeliveryArea(distance <= MAX_DELIVERY_DISTANCE);
        setIsLocationLoading(false);
      },
      (error) => {
        let errorMessage = '';
        switch(error.code) {
          case error.PERMISSION_DENIED: errorMessage = "Location access denied."; break;
          case error.POSITION_UNAVAILABLE: errorMessage = "Location information is unavailable."; break;
          case error.TIMEOUT: errorMessage = "Location request timed out."; break;
          default: errorMessage = "An unknown error occurred while getting location."; break;
        }
        setLocationError(errorMessage);
        setIsLocationLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  };

  const getSubTotal = () => cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const getFinalTotal = () => getSubTotal() > 0 ? getSubTotal() + DELIVERY_CHARGE : 0;
  const isMinimumOrderMet = () => getSubTotal() >= MINIMUM_ORDER;
  const canPlaceOrder = () => isMinimumOrderMet() && cart.length > 0 && isWithinDeliveryArea;

  const filteredItems = selectedCategory === 'all' ? menuItems : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="max-w-sm mx-auto bg-gradient-to-br from-orange-50 to-red-50 min-h-screen">
      <Header cart={cart} setShowCart={setShowCart} />
      {activeTab === 'menu' && (
        <>
          <CategoryFilter categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
          <MenuItemCardList filteredItems={filteredItems} selectedCategory={selectedCategory} categories={categories} addToCart={addToCart} />
        </>
      )}
      {activeTab === 'contact' && <ContactSection />}
      {showCart && <CartSidebar cart={cart} setShowCart={setShowCart} updateQuantity={updateQuantity} getSubTotal={getSubTotal} getFinalTotal={getFinalTotal} isMinimumOrderMet={isMinimumOrderMet} canPlaceOrder={canPlaceOrder} userLocation={userLocation} isLocationLoading={isLocationLoading} locationError={locationError} isWithinDeliveryArea={isWithinDeliveryArea} getUserLocation={getUserLocation} DELIVERY_CHARGE={DELIVERY_CHARGE} MINIMUM_ORDER={MINIMUM_ORDER} />}
      <BottomNavigation activeTab={activeTab} setActiveTab={setActiveTab} setShowCart={setShowCart} cart={cart} />
    </div>
  );
};

export default HotChips;
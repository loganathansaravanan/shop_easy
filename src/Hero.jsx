// components/Hero.js (Enhanced Version)
import React, { useState, useEffect } from 'react';

const Hero = ({ onShopNowClick, onCategoryClick, user }) => {
  const [currentOffer, setCurrentOffer] = useState(0);
  
  const offers = [
    "Get 10% off on Electronics",
    "Free shipping on orders over ₹499",
    "Buy 1 Get 1 on selected items",
    "Extra 5% off with credit card"
  ];

  const features = [
    {
      title: "Up to 70% Off",
      description: "On electronics",
      icon: "fa-percentage",
      category: "Electronics",
      color: "from-red-400 to-pink-500"
    },
    {
      title: "Free Delivery",
      description: "On orders above ₹499",
      icon: "fa-shipping-fast",
      category: null,
      color: "from-green-400 to-blue-500"
    },
    {
      title: "Easy Returns",
      description: "10-day return policy",
      icon: "fa-undo-alt",
      category: null,
      color: "from-purple-400 to-indigo-500"
    },
    {
      title: "Secure Payment",
      description: "100% secure",
      icon: "fa-shield-alt",
      category: null,
      color: "from-yellow-400 to-orange-500"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentOffer((prev) => (prev + 1) % offers.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleShopNow = () => {
    if (onShopNowClick) {
      onShopNowClick();
    } else {
      const productsSection = document.getElementById('products-section');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleFeatureClick = (category) => {
    if (category && onCategoryClick) {
      onCategoryClick(category);
    }
    
    const productsSection = document.getElementById('products-section');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-12 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 left-1/3 w-12 h-12 bg-white rounded-full animate-bounce delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-8 md:mb-0">
            {/* Personalized greeting for logged-in users */}
            {user && (
              <div className="mb-2 text-lg opacity-90">
                Welcome back, <span className="font-semibold">{user.fullName}!</span>
              </div>
            )}
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Great Shopping Deals
            </h1>
            <p className="text-xl mb-6 opacity-90">
              Discover amazing products at unbeatable prices. Shop now and save big!
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={handleShopNow}
                className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 hover:scale-105 transform transition duration-300 flex items-center justify-center space-x-2"
              >
                <i className="fas fa-shopping-bag"></i>
                <span>Shop Now</span>
              </button>
              
              <button 
                onClick={() => handleFeatureClick('Electronics')}
                className="bg-transparent border-2 border-white text-white font-semibold py-3 px-6 rounded-lg hover:bg-white hover:text-blue-600 transition duration-300"
              >
                <i className="fas fa-bolt mr-2"></i>
                Flash Deals
              </button>
            </div>
            
            {/* Rotating offers */}
            <div className="mt-6 p-3 bg-black bg-opacity-20 rounded-lg">
              <div className="flex items-center space-x-2">
                <i className="fas fa-gift text-yellow-300"></i>
                <span className="font-semibold">Special Offer: </span>
                <span className="animate-pulse">{offers[currentOffer]}</span>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <button
                  key={index}
                  onClick={() => handleFeatureClick(feature.category)}
                  className={`bg-gradient-to-r ${feature.color} p-4 rounded-lg transition-all duration-300 hover:scale-105 transform shadow-lg hover:shadow-xl`}
                >
                  <i className={`fas ${feature.icon} text-2xl mb-2 text-white`}></i>
                  <div className="text-xl font-bold mb-1">{feature.title}</div>
                  <div className="text-sm opacity-95">{feature.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
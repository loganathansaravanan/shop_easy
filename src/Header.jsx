// components/Header.js
import React, { useState } from "react";

const Header = ({ 
  cartItemsCount, 
  onCartClick, 
  searchQuery, 
  onSearchChange,
  onCategoryClick,
  onLoginClick,
  onWishlistClick,
  user,
  onLogout 
}) => {
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  // Mock search suggestions
  const searchSuggestions = [
    "Samsung Galaxy S21",
    "iPhone 13 Pro",
    "Nike Shoes",
    "MacBook Air",
    "Sony Headphones",
    "Adidas Ultraboost",
  ];

  const categories = [
    { name: "Electronics", icon: "fa-mobile-alt" },
    { name: "Fashion", icon: "fa-tshirt" },
    { name: "Home", icon: "fa-home" },
    { name: "Beauty", icon: "fa-spa" },
    { name: "Appliances", icon: "fa-tv" },
  ];

  const accountMenuItems = [
    { label: "My Profile", icon: "fa-user", action: () => console.log("Profile clicked") },
    { label: "Orders", icon: "fa-shopping-bag", action: () => console.log("Orders clicked") },
    { label: "Wishlist", icon: "fa-heart", action: onWishlistClick },
    { label: "Notifications", icon: "fa-bell", action: () => console.log("Notifications clicked") },
    { label: "Logout", icon: "fa-sign-out-alt", action: onLogout }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log("Search submitted:", searchQuery);
    setShowSearchSuggestions(false);
  };

  const handleSuggestionClick = (suggestion) => {
    onSearchChange(suggestion);
    setShowSearchSuggestions(false);
  };

  const handleSearchFocus = () => {
    if (searchQuery) {
      setShowSearchSuggestions(true);
    }
  };

  const handleSearchInputChange = (e) => {
    onSearchChange(e.target.value);
    setShowSearchSuggestions(e.target.value.length > 0);
  };

  const handleAccountMenuToggle = () => {
    setShowAccountMenu(!showAccountMenu);
  };

  const handleAccountAction = (action) => {
    action();
    setShowAccountMenu(false);
  };

  const filteredSuggestions = searchSuggestions.filter((suggestion) =>
    suggestion.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo + Categories */}
          <div className="flex items-center space-x-10">
            <div className="text-2xl font-bold text-blue-600 cursor-pointer hover:text-blue-700 transition-colors">
              ShopEasy
            </div>

            <div className="hidden md:flex space-x-6">
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => onCategoryClick(category.name)}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center space-x-1"
                >
                  <i className={`fas ${category.icon} text-sm`}></i>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4 relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search for products, brands and more"
                className="w-full py-2 px-4 pr-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={searchQuery}
                onChange={handleSearchInputChange}
                onFocus={handleSearchFocus}
                onBlur={() => setTimeout(() => setShowSearchSuggestions(false), 200)}
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 text-gray-500 hover:text-blue-600 transition-colors"
              >
                <i className="fas fa-search"></i>
              </button>
            </form>

            {/* Search Suggestions */}
            {showSearchSuggestions && filteredSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 z-50 max-h-60 overflow-y-auto">
                {filteredSuggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="px-4 py-3 hover:bg-gray-100 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0"
                    onMouseDown={() => handleSuggestionClick(suggestion)}
                  >
                    <div className="flex items-center space-x-3">
                      <i className="fas fa-search text-gray-400"></i>
                      <span>{suggestion}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-6">
            {/* Account Menu */}
            <div className="relative">
              <button
                className="text-gray-700 hover:text-blue-600 transition-colors"
                onClick={handleAccountMenuToggle}
                onBlur={() => setTimeout(() => setShowAccountMenu(false), 200)}
              >
                <div className="text-center">
                  {user ? (
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
                    </div>
                  ) : (
                    <i className="fas fa-user text-xl"></i>
                  )}
                  <div className="text-xs mt-1">{user ? user.fullName || 'User' : 'Account'}</div>
                </div>
              </button>

              {/* Account Dropdown */}
              {showAccountMenu && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                  {user ? (
                    <>
                      <div className="p-4 border-b border-gray-100">
                        <div className="font-semibold text-gray-800 truncate">{user.fullName || 'User'}</div>
                        <div className="text-sm text-gray-600 truncate">{user.email}</div>
                      </div>
                      
                      <div className="py-2">
                        {accountMenuItems.map((item, index) => (
                          <button
                            key={index}
                            onClick={() => handleAccountAction(item.action)}
                            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                          >
                            <i className={`fas ${item.icon} mr-2 w-4 text-center`}></i>
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-4 border-b border-gray-100">
                        <div className="font-semibold text-gray-800">Welcome!</div>
                        <div className="text-sm text-gray-600">Access account and manage orders</div>
                      </div>
                      
                      <div className="py-2">
                        <button
                          onClick={() => handleAccountAction(onLoginClick)}
                          className="w-full text-left px-4 py-2 text-blue-600 hover:bg-blue-50 transition-colors font-medium"
                        >
                          <i className="fas fa-sign-in-alt mr-2"></i>
                          Login / Sign Up
                        </button>
                      </div>
                      
                      <div className="border-t border-gray-100 py-2">
                        {accountMenuItems.filter(item => item.label !== 'Logout').map((item, index) => (
                          <button
                            key={index}
                            onClick={() => handleAccountAction(item.action)}
                            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                          >
                            <i className={`fas ${item.icon} mr-2 w-4 text-center`}></i>
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Wishlist */}
            <button
              className="text-gray-700 hover:text-blue-600 transition-colors relative"
              onClick={onWishlistClick}
            >
              <div className="text-center">
                <i className="fas fa-heart text-xl"></i>
                <div className="text-xs mt-1">Wishlist</div>
              </div>
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
                3
              </span>
            </button>

            {/* Cart */}
            <button
              className="text-gray-700 hover:text-blue-600 transition-colors relative"
              onClick={onCartClick}
            >
              <div className="text-center">
                <i className="fas fa-shopping-cart text-xl"></i>
                <div className="text-xs mt-1">Cart</div>
              </div>
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium">
                  {cartItemsCount > 99 ? "99+" : cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Categories */}
        <div className="md:hidden mt-4 overflow-x-auto">
          <div className="flex space-x-4 pb-2">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => onCategoryClick(category.name)}
                className="flex-shrink-0 px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition-colors flex items-center space-x-1"
              >
                <i className={`fas ${category.icon} text-xs`}></i>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
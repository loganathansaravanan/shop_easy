// components/Wishlist.js
import React from 'react';

const Wishlist = ({ 
  isOpen, 
  onClose, 
  wishlistItems, 
  onRemoveItem, 
  onAddToCart, 
  user,
  onLoginRequired 
}) => {
  
  const handleAddToCart = (item) => {
    if (!user) {
      onClose();
      onLoginRequired();
      return;
    }
    onAddToCart(item);
  };

  const handleRemoveItem = (itemId) => {
    onRemoveItem(itemId);
  };

  const getTotalItems = () => {
    return wishlistItems.length;
  };

  const getTotalValue = () => {
    return wishlistItems.reduce((total, item) => total + item.price, 0);
  };

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden ${isOpen ? 'block' : 'hidden'}`}>
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300" 
        onClick={onClose}
      ></div>
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b bg-gray-50">
            <div>
              <h2 className="text-xl font-bold text-gray-800">My Wishlist</h2>
              <p className="text-sm text-gray-600 mt-1">
                {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} • ₹{getTotalValue().toLocaleString()}
              </p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-200 rounded-full transition-colors duration-200"
            >
              <i className="fas fa-times text-xl text-gray-600"></i>
            </button>
          </div>
          
          {/* Wishlist Items */}
          <div className="flex-1 overflow-y-auto">
            {wishlistItems.length === 0 ? (
              <div className="text-center py-12 px-4">
                <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <i className="fas fa-heart text-3xl text-gray-300"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Your wishlist is empty</h3>
                <p className="text-gray-500 mb-6">Save your favorite items here for later</p>
                <button
                  onClick={onClose}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="p-4 space-y-4">
                {wishlistItems.map(item => (
                  <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                    <div className="flex space-x-4">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-20 h-20 object-cover rounded-lg flex-shrink-0" 
                      />
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 truncate">{item.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{item.brand}</p>
                        
                        <div className="flex items-center mt-2">
                          <div className="flex text-yellow-400 text-sm">
                            {[...Array(5)].map((_, i) => (
                              <i 
                                key={i} 
                                className={`fas fa-star ${i < Math.floor(item.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                              ></i>
                            ))}
                          </div>
                          <span className="text-sm text-gray-500 ml-1">({item.rating})</span>
                        </div>
                        
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-gray-900">₹{item.price.toLocaleString()}</span>
                            {item.originalPrice > item.price && (
                              <span className="text-sm text-gray-500 line-through">₹{item.originalPrice.toLocaleString()}</span>
                            )}
                            {item.discount > 0 && (
                              <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
                                {item.discount}% OFF
                              </span>
                            )}
                          </div>
                          
                          {!item.inStock && (
                            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                              Out of Stock
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex space-x-2 mt-4">
                      <button 
                        onClick={() => handleAddToCart(item)}
                        disabled={!item.inStock}
                        className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
                          item.inStock 
                            ? 'bg-blue-600 text-white hover:bg-blue-700' 
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                      
                      <button 
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                        title="Remove from wishlist"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Footer Actions */}
          {wishlistItems.length > 0 && (
            <div className="border-t bg-gray-50 p-4">
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    wishlistItems.forEach(item => {
                      if (item.inStock) {
                        onAddToCart(item);
                      }
                    });
                  }}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <i className="fas fa-shopping-cart"></i>
                  <span>Add All to Cart</span>
                </button>
                
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to clear your entire wishlist?')) {
                      wishlistItems.forEach(item => onRemoveItem(item.id));
                    }
                  }}
                  className="px-4 py-3 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors duration-200"
                >
                  <i className="fas fa-trash-alt"></i>
                </button>
              </div>
              
              <button
                onClick={onClose}
                className="w-full mt-3 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
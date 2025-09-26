// components/Cart.js
import React from 'react';

const Cart = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  onRemoveItem, 
  onUpdateQuantity, 
  total, 
  user,
  onLoginRequired 
}) => {
  
  const shippingCharge = total > 499 ? 0 : 99;
  const finalTotal = total + shippingCharge;
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    onUpdateQuantity(itemId, newQuantity);
  };

  const handleProceedToCheckout = () => {
    if (!user) {
      onClose();
      onLoginRequired();
      return;
    }
    
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    
    // Simulate checkout process
    alert(`Proceeding to checkout with ${itemCount} items. Total: ₹${finalTotal.toLocaleString()}`);
    // Here you would typically redirect to checkout page
  };

  const handleContinueShopping = () => {
    onClose();
  };

  const getSavings = () => {
    return cartItems.reduce((savings, item) => {
      return savings + ((item.originalPrice - item.price) * item.quantity);
    }, 0);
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
              <h2 className="text-xl font-bold text-gray-800">Shopping Cart</h2>
              <p className="text-sm text-gray-600 mt-1">
                {itemCount} {itemCount === 1 ? 'item' : 'items'} • ₹{total.toLocaleString()}
              </p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-200 rounded-full transition-colors duration-200"
            >
              <i className="fas fa-times text-xl text-gray-600"></i>
            </button>
          </div>
          
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto">
            {cartItems.length === 0 ? (
              <div className="text-center py-12 px-4">
                <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <i className="fas fa-shopping-cart text-3xl text-gray-300"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Your cart is empty</h3>
                <p className="text-gray-500 mb-6">Add some amazing products to your cart</p>
                <button
                  onClick={handleContinueShopping}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="p-4 space-y-4">
                {cartItems.map(item => (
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
                          </div>
                          
                          {item.discount > 0 && (
                            <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
                              Save {item.discount}%
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button 
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-l-lg transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        
                        <span className="w-12 h-10 flex items-center justify-center border-l border-r border-gray-300 font-medium">
                          {item.quantity}
                        </span>
                        
                        <button 
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-r-lg transition-colors"
                        >
                          +
                        </button>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </div>
                        {item.originalPrice > item.price && (
                          <div className="text-xs text-green-600">
                            Saved ₹{((item.originalPrice - item.price) * item.quantity).toLocaleString()}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex space-x-2 mt-3">
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="flex-1 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors duration-200 flex items-center justify-center space-x-2"
                      >
                        <i className="fas fa-trash"></i>
                        <span>Remove</span>
                      </button>
                      
                      <button className="p-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                        <i className="fas fa-heart"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Checkout Section */}
          {cartItems.length > 0 && (
            <div className="border-t bg-gray-50 p-6">
              {/* Savings Summary */}
              {getSavings() > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between text-green-700">
                    <span className="font-medium">Total Savings</span>
                    <span className="font-bold">₹{getSavings().toLocaleString()}</span>
                  </div>
                </div>
              )}
              
              {/* Price Breakdown */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({itemCount} items)</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shippingCharge === 0 ? 'FREE' : `₹${shippingCharge}`}</span>
                </div>
                
                {shippingCharge > 0 && total < 499 && (
                  <div className="text-sm text-blue-600">
                    Add ₹{(499 - total).toLocaleString()} more for FREE shipping!
                  </div>
                )}
                
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount</span>
                    <span>₹{finalTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              {/* Checkout Button */}
              <button 
                onClick={handleProceedToCheckout}
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2 shadow-lg"
              >
                <i className="fas fa-lock"></i>
                <span>Proceed to Checkout</span>
              </button>
              
              {/* Security Message */}
              <div className="text-center mt-3">
                <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                  <i className="fas fa-shield-alt"></i>
                  <span>100% Secure Checkout • SSL Protected</span>
                </div>
              </div>
              
              {/* Continue Shopping */}
              <button
                onClick={handleContinueShopping}
                className="w-full mt-4 py-3 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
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

export default Cart;
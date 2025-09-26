// components/ProductCard.js (Updated)
import React, { useState } from 'react';

const ProductCard = ({ product, onAddToCart, onAddToWishlist, isInWishlist, user }) => {
  const { id, name, price, originalPrice, discount, image, rating, inStock } = product;
  const [isWishlisted, setIsWishlisted] = useState(isInWishlist);

  const handleWishlistClick = () => {
    if (!user) {
      // This will trigger login modal through the parent component
      onAddToWishlist(product);
      return;
    }
    
    if (isWishlisted) {
      // Remove from wishlist logic would go here
      console.log('Remove from wishlist:', product.id);
    } else {
      onAddToWishlist(product);
    }
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = () => {
    onAddToCart(product);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden product-card transition duration-300 hover:shadow-lg">
      <div className="relative">
        <img src={image} alt={name} className="w-full h-48 object-cover" />
        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
          {discount}% OFF
        </div>
        
        <button 
          onClick={handleWishlistClick}
          className={`absolute top-2 right-2 p-2 rounded-full ${
            isWishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-600'
          } shadow-md hover:scale-110 transition-transform`}
        >
          <i className={`fas ${isWishlisted ? 'fa-heart' : 'fa-heart'}`}></i>
        </button>
        
        {!inStock && (
          <div className="absolute inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1 truncate">{name}</h3>
        
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <i 
                key={i} 
                className={`fas fa-star ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
              ></i>
            ))}
          </div>
          <span className="text-gray-600 text-sm ml-1">({rating})</span>
        </div>
        
        <div className="flex items-center mb-3">
          <span className="text-xl font-bold text-gray-900">₹{price.toLocaleString()}</span>
          <span className="text-sm text-gray-500 line-through ml-2">₹{originalPrice.toLocaleString()}</span>
        </div>
        
        <button 
          className={`w-full py-2 rounded-lg font-medium transition duration-300 ${
            inStock 
              ? 'bg-blue-600 text-white hover:bg-blue-700' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          onClick={handleAddToCart}
          disabled={!inStock}
        >
          {inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;     
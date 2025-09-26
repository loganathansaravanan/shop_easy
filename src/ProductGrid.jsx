// components/ProductGrid.js (Updated)
import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, onAddToCart, onAddToWishlist, wishlist, user }) => {
  return (
    <div className="flex-1">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Products</h2>
        <div className="text-gray-600">{products.length} products found</div>
      </div>
      
      {products.length === 0 ? (
        <div className="text-center py-12">
          <i className="fas fa-search text-5xl text-gray-300 mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-600">No products found</h3>
          <p className="text-gray-500">Try changing your search or filter criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart}
              onAddToWishlist={onAddToWishlist}
              isInWishlist={wishlist.some(item => item.id === product.id)}
              user={user}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
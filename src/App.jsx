// App.js (updated)
import React, { useState, useEffect } from 'react';
import Header from './Header';
import Hero from './Hero';
import ProductGrid from './ProductGrid';
import Sidebar from './Sidebar';
import Cart from './Cart';
import Footer from './Footer';
import LoginModal from './LoginModal';
import Wishlist from './Wishlist';


// Complete product data
const productsData = [
  // Electronics
  {
    id: 1,
    name: "Samsung Galaxy S21",
    price: 69999,
    originalPrice: 79999,
    discount: 12,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.5,
    category: "Electronics",
    inStock: true,
    brand: "Samsung",
    description: "Flagship smartphone with amazing camera and performance"
  },
  {
    id: 2,
    name: "Apple MacBook Air M2",
    price: 99990,
    originalPrice: 119990,
    discount: 16,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.7,
    category: "Electronics",
    inStock: true,
    brand: "Apple",
    description: "Powerful laptop with M2 chip for professionals"
  },
  {
    id: 3,
    name: "Sony WH-1000XM4 Headphones",
    price: 24990,
    originalPrice: 29990,
    discount: 16,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.6,
    category: "Electronics",
    inStock: true,
    brand: "Sony",
    description: "Industry-leading noise cancellation headphones"
  },
  {
    id: 4,
    name: "iPhone 13 Pro",
    price: 119990,
    originalPrice: 129990,
    discount: 7,
    image: "https://images.unsplash.com/photo-1695822822491-d92cee704368?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://images.unsplash.com/photo-1632661674596-618e45e56c53?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.8,
    category: "Electronics",
    inStock: true,
    brand: "Apple",
    description: "Professional camera system with cinematic mode"
  },
  {
    id: 5,
    name: "Dell XPS 13 Laptop",
    price: 84990,
    originalPrice: 94990,
    discount: 10,
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.4,
    category: "Electronics",
    inStock: true,
    brand: "Dell",
    description: "Ultra-thin laptop with infinity edge display"
  },
  {
    id: 6,
    name: "iPad Air 5th Gen",
    price: 54900,
    originalPrice: 59900,
    discount: 8,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.6,
    category: "Electronics",
    inStock: true,
    brand: "Apple",
    description: "Powerful tablet with M1 chip and colorful design"
  },
  {
    id: 7,
    name: "Samsung 4K Smart TV",
    price: 45999,
    originalPrice: 59999,
    discount: 23,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.3,
    category: "Electronics",
    inStock: true,
    brand: "Samsung",
    description: "Crystal clear 4K resolution with smart features"
  },
  {
    id: 8,
    name: "Canon EOS R6 Camera",
    price: 189990,
    originalPrice: 219990,
    discount: 13,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.7,
    category: "Electronics",
    inStock: true,
    brand: "Canon",
    description: "Professional mirrorless camera for photography"
  },

  // Fashion
  {
    id: 9,
    name: "Nike Air Max 270",
    price: 12999,
    originalPrice: 15999,
    discount: 18,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.3,
    category: "Fashion",
    inStock: true,
    brand: "Nike",
    description: "Comfortable running shoes with air cushioning"
  },
  {
    id: 10,
    name: "Adidas Ultraboost 22",
    price: 15999,
    originalPrice: 18999,
    discount: 15,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.4,
    category: "Fashion",
    inStock: false,
    brand: "Adidas",
    description: "Premium running shoes with boost technology"
  },
  {
    id: 11,
    name: "Levi's 511 Slim Jeans",
    price: 2999,
    originalPrice: 3999,
    discount: 25,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.2,
    category: "Fashion",
    inStock: true,
    brand: "Levi's",
    description: "Classic slim fit jeans for everyday wear"
  },
  {
    id: 12,
    name: "Puma Cotton T-Shirt",
    price: 999,
    originalPrice: 1499,
    discount: 33,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.0,
    category: "Fashion",
    inStock: true,
    brand: "Puma",
    description: "Comfortable cotton t-shirt for casual wear"
  },
  {
    id: 13,
    name: "Zara Denim Jacket",
    price: 3999,
    originalPrice: 4999,
    discount: 20,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.1,
    category: "Fashion",
    inStock: true,
    brand: "Zara",
    description: "Trendy denim jacket for fashion enthusiasts"
  },
  {
    id: 14,
    name: "Ray-Ban Aviator Sunglasses",
    price: 12999,
    originalPrice: 15999,
    discount: 18,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.3,
    category: "Fashion",
    inStock: true,
    brand: "Ray-Ban",
    description: "Classic aviator sunglasses with UV protection"
  },
  {
    id: 15,
    name: "H&M Winter Jacket",
    price: 3499,
    originalPrice: 4999,
    discount: 30,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.2,
    category: "Fashion",
    inStock: true,
    brand: "H&M",
    description: "Warm winter jacket for cold weather"
  },
  {
    id: 16,
    name: "Under Armour Sports Shorts",
    price: 1999,
    originalPrice: 2999,
    discount: 33,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.1,
    category: "Fashion",
    inStock: true,
    brand: "Under Armour",
    description: "Breathable sports shorts for workouts"
  },

  // Home & Kitchen
  {
    id: 17,
    name: "Philips Air Fryer",
    price: 8999,
    originalPrice: 11999,
    discount: 25,
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.5,
    category: "Home",
    inStock: true,
    brand: "Philips",
    description: "Healthy cooking with less oil technology"
  },
  {
    id: 18,
    name: "IKEA Study Table",
    price: 5999,
    originalPrice: 7999,
    discount: 25,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.3,
    category: "Home",
    inStock: true,
    brand: "IKEA",
    description: "Modern study table with storage space"
  },
  {
    id: 19,
    name: "Milton Water Bottle",
    price: 499,
    originalPrice: 799,
    discount: 37,
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.4,
    category: "Home",
    inStock: true,
    brand: "Milton",
    description: "BPA-free stainless steel water bottle"
  },

  // Beauty
  {
    id: 20,
    name: "L'Oreal Hair Serum",
    price: 899,
    originalPrice: 1299,
    discount: 30,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.2,
    category: "Beauty",
    inStock: true,
    brand: "L'Oreal",
    description: "Professional hair serum for smooth hair"
  },
  {
    id: 21,
    name: "Maybelline Lipstick Set",
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.3,
    category: "Beauty",
    inStock: true,
    brand: "Maybelline",
    description: "Set of 6 trendy lipstick shades"
  },

  // Appliances
  {
    id: 22,
    name: "LG Refrigerator",
    price: 34990,
    originalPrice: 42990,
    discount: 18,
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.4,
    category: "Appliances",
    inStock: true,
    brand: "LG",
    description: "Double door refrigerator with smart features"
  },
  {
    id: 23,
    name: "Samsung Washing Machine",
    price: 28990,
    originalPrice: 34990,
    discount: 17,
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.5,
    category: "Appliances",
    inStock: true,
    brand: "Samsung",
    description: "Front load washing machine with eco bubble"
  },
  {
    id: 24,
    name: "Whirlpool Microwave",
    price: 8990,
    originalPrice: 11990,
    discount: 25,
    image: "https://images.unsplash.com/photo-1613743983303-b3e89f8a2b80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    rating: 4.2,
    category: "Appliances",
    inStock: true,
    brand: "Whirlpool",
    description: "Convection microwave with multiple cooking modes"
  }
];

function App() {
  const [products, setProducts] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [user, setUser] = useState(null);

  // Check if user is already logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Filter products based on search and category
  useEffect(() => {
    let filtered = productsData;
    
    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    // Sort products
    if (sortBy === 'price-low') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    }
    
    setProducts(filtered);
  }, [searchQuery, selectedCategory, sortBy]);

  const addToCart = (product) => {
    // Check if user is logged in
    if (!user) {
      setIsLoginOpen(true);
      return;
    }

    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCart(cart.map(item => 
      item.id === productId 
        ? { ...item, quantity: newQuantity } 
        : item
    ));
  };

  const addToWishlist = (product) => {
    // Check if user is logged in
    if (!user) {
      setIsLoginOpen(true);
      return;
    }

    if (!wishlist.find(item => item.id === product.id)) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlist(wishlist.filter(item => item.id !== productId));
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearchQuery(''); // Clear search when category is selected
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
    setCart([]); // Clear cart on logout
    setWishlist([]); // Clear wishlist on logout
  };

  return (
    <div className="min-h-screen bg-gray-100">
      
<Header 
  cartItemsCount={getCartItemsCount()} 
  onCartClick={() => setIsCartOpen(true)}
  searchQuery={searchQuery}
  onSearchChange={setSearchQuery}
  onCategoryClick={handleCategoryClick}
  onLoginClick={() => setIsLoginOpen(true)}
  onWishlistClick={() => setIsWishlistOpen(true)}
  user={user}
  onLogout={handleLogout}
/>
      
       <Hero 
        // onShopNowClick={handleShopNowClick}
        // onCategoryClick={handleFeatureClick}
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <Sidebar 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
          
          <ProductGrid 
            products={products}
            onAddToCart={addToCart}
            onAddToWishlist={addToWishlist}
            wishlist={wishlist}
            user={user}
          />
        </div>
      </div>

      <Wishlist
  isOpen={isWishlistOpen}
  onClose={() => setIsWishlistOpen(false)}
  wishlistItems={wishlist}
  onRemoveItem={removeFromWishlist}
  onAddToCart={addToCart}
  user={user}
  onLoginRequired={() => {
    setIsWishlistOpen(false);
    setIsLoginOpen(true);
  }}
/>
      
      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
        total={getCartTotal()}
        user={user}
        onLoginRequired={() => {
          setIsCartOpen(false);
          setIsLoginOpen(true);
        }}
      />
      
      <Wishlist
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlist}
        onRemoveItem={removeFromWishlist}
        onAddToCart={addToCart}
        user={user}
        onLoginRequired={() => {
          setIsWishlistOpen(false);
          setIsLoginOpen(true);
        }}
      />
      
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
      
      <Footer />
    </div>
  );
}

export default App;
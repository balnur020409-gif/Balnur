import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from './components/home';
import PostDetailPage from './components/PostDetailPage';
import Categories from './components/Categories';
import Cart from './components/Cart';
import Login from './components/Login';
import Register from './components/Register';
import Header from './components/Header';
import Footer from './components/Footer';

import './style/style.css';

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('myCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem('myCart', JSON.stringify(cart));
  }, [cart]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const addToCart = (product) => {
    setCart((prevCart) => {
      const isExist = prevCart.find(item => item.id === product.id);
      if (isExist) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });

    alert(`${product.title} қосылды!`);
  };

  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  return (
    <div className="App">

      <Header 
        cartCount={cartCount} 
        user={user} 
        onLogout={handleLogout} 
      />

      <Routes>
        {/* Главная */}
        <Route 
          path="/" 
          element={
            <Home 
              addToCart={addToCart} 
              cartCount={cartCount} 
              user={user} 
              setUser={setUser} 
            />
          } 
        />

        {/* 🔥 ВАЖНО: динамический роут */}
        <Route 
          path="/post/:id" 
          element={<PostDetailPage addToCart={addToCart} />} 
        />

        {/* Корзина */}
        <Route 
          path="/cart" 
          element={<Cart cart={cart} setCart={setCart} />} 
        />

        {/* Авторизация */}
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        {/* Дополнительно */}
        <Route path="/categories" element={<Categories />} />
        <Route path="/auth" element={<Navigate to="/login" />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
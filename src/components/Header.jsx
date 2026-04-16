import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import menuIcon from '../assets/images/menu-btn (3).svg'; 

const Header = ({ cartCount, user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await axios.get('https://621a91c96fd2860b.mokky.dev/categories');
        setCategories(response.data);
      } catch (error) {
        console.error("Категорияларды жүктеу қатесі:", error);
      }
    }
    fetchCategories();
  }, []);

  return (
    <header className="header-wrapper">
      <div className="top-black-bar">

        <div className="header-left">
          <div className="menu-container">
            <img 
              src={menuIcon} 
              alt="menu" 
              className="menu-btn-img"
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
            />
            
            {isMenuOpen && (
              <div className="dropdown-menu">
                <Link to="/" onClick={() => setIsMenuOpen(false)}>Басты бет</Link>
                <hr />
                {categories.map((cat) => (
                  <Link 
                    key={cat.id} 
                    to={`/?cat=${cat.name}`} 
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/" className="logo">
            <h1>SPORT NEWS</h1>
          </Link>
        </div>

        <nav className="nav-menu">
          <Link to="/" className="nav-item">ALL</Link>
          
          {user ? (
            <div className="user-profile">
              <span className="username">{user.email}</span>
              <button onClick={onLogout} className="logout-btn">
                ШЫҒУ
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="nav-item">КІРУ</Link>
              <Link to="/register" className="nav-item register-btn">РЕГИСТРАЦИЯ</Link>
            </div>
          )}

          <Link to="/cart" className="nav-cart-btn">
            САҚТАЛҒАНДАР ({cartCount})
          </Link>
        </nav>

      </div>

      <div className="gray-title-bar">
        <h2>ВСЕ НОВОСТИ ТАҢДАУЛЫ</h2>
      </div>
    </header>
  );
};

export default Header;
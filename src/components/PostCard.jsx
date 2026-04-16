import React from 'react';
import { useNavigate } from 'react-router-dom'; // Жаңа импорт

const PostCard = ({ item, addToCart }) => {
  const navigate = useNavigate(); // Навигация функциясы

  return (
    // Карточканы басқанда детальды бетке өту (id арқылы)
    <div className="post-card" onClick={() => navigate(`/post/${item.id}`)} style={{ cursor: 'pointer' }}>
      <div className="post-img-wrapper">
        <img 
          src={item.imageUrl} 
          alt={item.title} 
          onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'; }}
        />
      </div>
      <div className="post-info">
        <h3>{item.title}</h3>
        <p className="post-category">{item.category}</p>
        <span className="post-date">{item.date}</span>
        
        <button 
          onClick={(e) => {
            e.stopPropagation(); // МАҢЫЗДЫ: Түймені басқанда карточканың onClick-і істеп кетпеуі үшін
            addToCart(item);
          }}
          className="cart-btn"
        >
          ❤ Сақтау
        </button>
      </div>
    </div>
  );
};

export default PostCard;
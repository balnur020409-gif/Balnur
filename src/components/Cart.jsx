import React from 'react';
import PostCard from './PostCard';

const Cart = ({ cart, setCart }) => {
    // Өшіру функциясы: таңдалған ID-ден басқаларын қалдыру
    const removeFromCart = (id) => {
        const updatedCart = cart.filter(item => item.id !== id);
        setCart(updatedCart);
    };

    return (
        <div className="container" style={{ marginTop: '20px' }}>
            <h1 className="glitch-text">Менің сақталған жаңалықтарым</h1>
            
            {/* cartItems орнына App.js-тен келген cart айнымалысын қолданамыз */}
            {cart.length === 0 ? (
                <div className="error-container">
                    <p>Сіз әлі ештеңе сақтамадыңыз...</p>
                </div>
            ) : (
                <div className="news-grid">
                    {cart.map((item) => (
                        <div key={item.id} className="cart-item-wrapper" style={{ border: '1px solid #333', padding: '10px', borderRadius: '8px' }}>
                            {/* PostCard-қа item-ді және қажет болса басқа проптарды береміз */}
                            <PostCard item={item} />
                            
                            <button
                                onClick={() => removeFromCart(item.id)}
                                style={{ 
                                    background: '#ff4d4d', 
                                    color: 'white', 
                                    border: 'none', 
                                    padding: '10px', 
                                    cursor: 'pointer', 
                                    width: '100%',
                                    marginTop: '10px',
                                    fontWeight: 'bold',
                                    borderRadius: '4px'
                                }}
                            >
                                Өшіру
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Cart;
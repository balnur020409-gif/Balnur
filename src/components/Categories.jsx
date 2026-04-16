import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom'; // useSearchParams қосылды

const Categories = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    
    // URL-ден қазіргі таңдалған санатты аламыз (немесе 'all')
    const currentCat = searchParams.get('cat') || 'all';

    const categories = [
        { id: 'all', name: 'Все' },
        { id: 'Футбол', name: 'Футбол' },
        { id: 'Спорт', name: 'Спорт' },
        { id: 'Экипировка', name: 'Экипировка' },
        { id: 'Трансферы', name: 'Трансферы' }
    ];

    return (
        <div className="categories-filter-row" style={{ 
            display: 'flex', 
            gap: '12px', 
            justifyContent: 'center', 
            padding: '20px',
            flexWrap: 'wrap' // Мобильді нұсқада сыйып тұруы үшін
        }}>
            {categories.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => cat.id === 'all' ? navigate('/') : navigate(`/?cat=${cat.id}`)}
                    className={`filter-btn ${currentCat === cat.id ? 'active' : ''}`}
                    style={{
                        padding: '8px 16px',
                        borderRadius: '20px',
                        border: '1px solid #ddd',
                        cursor: 'pointer',
                        // Таңдаулы санаттың стилін inline түрде де қосуға болады:
                        backgroundColor: currentCat === cat.id ? '#000' : '#fff',
                        color: currentCat === cat.id ? '#fff' : '#000',
                        transition: 'all 0.3s ease'
                    }}
                >
                    {cat.name}
                </button>
            ))}
        </div>
    );
};

export default Categories;
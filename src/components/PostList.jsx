import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PostCard from './PostCard';

const PostList = ({ addToCart }) => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const selectedCategory = searchParams.get('category') || 'Все';
    const categories = ['Все', 'Футбол', 'Спорт', 'Экипировка', 'Трансферы'];

    useEffect(() => {
        // Mokky базасынан деректерді алу
        fetch('https://974b6448a3ed4a2f.mokky.dev/posts')
            .then((res) => res.json())
            .then((data) => {
                // Күн бойынша сұрыптау
                const sortedData = data.sort((a, b) => {
                    const dateA = new Date(a.date.split('.').reverse().join('-'));
                    const dateB = new Date(b.date.split('.').reverse().join('-'));
                    return dateB - dateA;
                });
                setPosts(sortedData);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Деректерді жүктеу қатесі:", err);
                setLoading(false);
            });
    }, []);

    const handleCategoryChange = (cat) => {
        if (cat === 'Все') {
            setSearchParams({});
        } else {
            setSearchParams({ category: cat });
        }
    };

    const filteredPosts = posts.filter((post) => {
        if (selectedCategory === 'Все') return true;
        return post.category === selectedCategory;
    });

    if (loading) {
        return <h2 className="loading-text">Жүктелуде...</h2>;
    }

    return (
        <div className="news-container">
            {/* Категориялар бөлімі */}
            <div className="category-container">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => handleCategoryChange(cat)}
                        className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Жаңалықтар торы */}
            <div className="news-grid">
                {filteredPosts.length > 0 ? (
                    filteredPosts.map((post) => (
                        <div
                            key={post.id}
                            className="post-item"
                            style={{ cursor: 'pointer' }}
                            onClick={() => navigate(`/post/${post.id}`)} // Жаңалықтың ішіне өту
                        >
                            <PostCard 
                                item={post} 
                                addToCart={addToCart} 
                            />
                        </div>
                    ))
                ) : (
                    <p className="no-news">Бұл категорияда жаңалықтар жоқ</p>
                )}
            </div>
        </div>
    );
};

export default PostList;
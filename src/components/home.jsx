import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PostCard from './PostCard';

const Home = ({ addToCart }) => { 
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();

    const categoryQuery = searchParams.get('cat');

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);

                let fetchUrl = 'https://974b6448a3ed4a2f.mokky.dev/posts';

                if (categoryQuery && categoryQuery !== 'all') {
                    fetchUrl += `?category=${categoryQuery}`;
                }

                const res = await fetch(fetchUrl);

                if (!res.ok) {
                    throw new Error('Ошибка загрузки');
                }

                const data = await res.json();

                setPosts(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Жүктеу қатесі:", err);
                setPosts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [categoryQuery]);

    return (
        <div className="home-container">
            <h2 style={{ textAlign: 'center', margin: '30px 0', textTransform: 'uppercase' }}>
                {categoryQuery && categoryQuery !== 'all' 
                    ? `Санат: ${categoryQuery}` 
                    : 'Барлық жаңалықтар'}
            </h2>

            {loading ? (
                <h3 style={{ textAlign: 'center', color: '#666' }}>Жүктелуде...</h3>
            ) : (
                <div className="posts-grid" style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
                    gap: '25px', 
                    padding: '0 20px 40px' 
                }}>
                    {posts.length > 0 ? (
                        posts.map(item => (
                            <PostCard 
                                key={item.id} 
                                item={item} 
                                addToCart={addToCart} 
                            />
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', gridColumn: '1 / -1', marginTop: '50px' }}>
                            <p style={{ fontSize: '1.2rem', color: '#888' }}>
                                Кешіріңіз, бұл категорияда әзірге жаңалықтар жоқ.
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;
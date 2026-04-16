import React, { useState, useEffect } from 'react';
import '../style/style.css'; 

const Comments = ({ postId }) => {
    const [comments, setComments] = useState([]);
    const [userComment, setUserComment] = useState("");
    const [userName, setUserName] = useState("");

    // 1. Пікірлерді сенің ЖЕКЕ базаңнан алу
    useEffect(() => {
        if (postId) {
            fetch(`https://974b6448a3ed4a2f.mokky.dev/comments?postId=${postId}`)
                .then(res => res.json())
                .then(data => {
                    setComments(Array.isArray(data) ? data : []);
                })
                .catch(err => {
                    console.error("Пікірлерді жүктеу қатесі:", err);
                    setComments([]);
                });
        }
    }, [postId]);

    // 2. Жаңа пікірді сенің ЖЕКЕ базаңа жіберу
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!userComment || !userName) return alert("Атыңызды және пікіріңізді жазыңыз!");

        const newComment = {
            postId: postId,
            name: userName,
            text: userComment,
            date: new Date().toLocaleString()
        };

        try {
            const res = await fetch('https://974b6448a3ed4a2f.mokky.dev/comments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newComment)
            });
            
            if (res.ok) {
                const data = await res.json();
                setComments(prev => [...prev, data]); // Тізімге жаңа пікірді қосу
                setUserComment("");
                setUserName("");
            }
        } catch (err) {
            console.error("Пікір жіберу қатесі:", err);
        }
    };

    return (
        <div className="comments-container">
            <h3 className="comments-header">Пікірлер ({comments.length})</h3>

            <form onSubmit={handleSubmit} className="comments-form">
                <input
                    className="comments-input"
                    type="text"
                    placeholder="Атыңыз"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                />
                <textarea
                    className="comments-textarea"
                    placeholder="Пікіріңізді жазыңыз..."
                    value={userComment}
                    onChange={(e) => setUserComment(e.target.value)}
                    required
                />
                <button type="submit" className="comments-button">Жіберу</button>
            </form>

            <div className="comments-list">
                {comments.length > 0 ? (
                    comments.map(c => (
                        <div key={c.id} className="comment-card">
                            <div className="comment-info">
                                <strong className="comment-user">{c.name}</strong>
                                <span className="comment-time">{c.date}</span>
                            </div>
                            <p className="comment-content">{c.text}</p>
                        </div>
                    ))
                ) : (
                    <p className="no-comments">Әзірге пікірлер жоқ.</p>
                )}
            </div>
        </div>
    );
};

export default Comments;
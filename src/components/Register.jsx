import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = ({ setUser }) => { // setUser проп ретінде алынды
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(''); // Қателерді көрсету үшін
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password || !name) {
            setError("Барлық жолақтарды толтырыңыз!");
            return;
        }

        try {
            // 1. Пайдаланушының бар-жоғын тексеру (f4df811b78214c5f сілтемесімен)
            const checkUser = await axios.get(
                `https://f4df811b78214c5f.mokky.dev/users?email=${email}`
            );

            if (checkUser.data.length > 0) {
                setError("Мұндай Email тіркелген!");
                return;
            }

            // 2. Жаңа пайдаланушыны тіркеу
            const response = await axios.post(
                'https://f4df811b78214c5f.mokky.dev/users',
                {
                    email,
                    name,
                    password,
                    photo: null
                }
            );

            // 3. Мәліметтерді сақтау
            const userData = response.data;
            localStorage.setItem('user', JSON.stringify(userData));

            // 4. Глобалды күйді жаңарту (Header үшін)
            if (setUser) {
                setUser(userData);
            }
            window.dispatchEvent(new Event("storage"));
            window.dispatchEvent(new Event("local-user-updated"));

            alert("Тіркелу сәтті аяқталды!");
            navigate('/'); // Тіркелген соң басты бетке бағыттау

        } catch (error) {
            console.error("Тіркелу қатесі:", error);
            setError("Тіркелу кезінде қате кетті. Қайталап көріңіз.");
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleRegister}>
                <h2>Тіркелу</h2>

                {error && (
                    <p style={{
                        color: '#ff4d4d',
                        backgroundColor: 'rgba(255, 77, 77, 0.1)',
                        padding: '10px',
                        borderRadius: '8px',
                        marginBottom: '10px',
                        fontSize: '14px',
                        textAlign: 'center'
                    }}>
                        {error}
                    </p>
                )}

                <input
                    type="text"
                    placeholder="Атыңыз"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" className="auth-btn">Тіркелу</button>
                
                <p style={{ marginTop: '15px', textAlign: 'center', fontSize: '14px' }}>
                    Аккаунтыңыз бар ма? <span 
                        onClick={() => navigate('/login')} 
                        style={{ color: '#e20613', cursor: 'pointer', fontWeight: 'bold' }}
                    >Киру</span>
                </p>
            </form>
        </div>
    );
};

export default Register;
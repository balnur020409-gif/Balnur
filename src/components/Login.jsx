import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        const savedUserRaw = localStorage.getItem('user');

        if (!savedUserRaw) {
            setError("Пользователь не найден. Зарегистрируйтесь!");
            return;
        }

        try {
            const savedUser = JSON.parse(savedUserRaw);

            if (savedUser.email === email && savedUser.password === password) {
                alert("Вход выполнен успешно!");

                if (setUser) {
                    setUser(savedUser);
                }

                window.dispatchEvent(new Event("local-user-updated"));
                navigate('/');
            } else {
                setError("Қате! Email немесе пароль дұрыс емес.");
            }
        } catch (err) {
            setError("Ошибка данных. Попробуйте перерегистрироваться.");
            console.error(err);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleLogin}>
                <h2>Вход</h2>

                {error && (
                    <p className="auth-error">
                        {error}
                    </p>
                )}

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

                <button type="submit" className="auth-btn">
                    Войти
                </button>
            </form>
        </div>
    );
};

export default Login;
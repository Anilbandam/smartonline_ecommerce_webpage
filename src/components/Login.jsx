
import axios from 'axios';

import '../css/Login.css';

import { useContext, useState } from 'react';

import { change } from '../context/AuthContext';

import { Link, useNavigate } from 'react-router-dom';

function Login() {

    const navigate = useNavigate();

    const { setLoggedin, setUserdata } = useContext(change);

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const loginpage = async (event) => {

        event.preventDefault();

        setError('');

        if (!username.trim() || !password) {

            setError('Please enter username and password');
            return;

        }

        try {

            setLoading(true);

            const resp = await axios.post(
                'http://127.0.0.1:8000/accounts/login/',
                {
                    username: username.trim(),
                    password: password
                }
            );

            if (!resp.data.access) {

                setError('Access token not received');
                return;

            }

            localStorage.setItem('token', resp.data.access);

            localStorage.setItem('username', username.trim());

            setLoggedin(true);

            setUserdata(username.trim());

            navigate('/view', { replace: true });

        }

        catch (err) {

            console.log(err);

            if (err.response) {

                setError(
                    err.response.data.detail ||
                    err.response.data.message ||
                    'Invalid username or password'
                );

            }

            else {

                setError('Unable to connect to server');

            }

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-page">

            <div className="login-circle circle-one"></div>
            <div className="login-circle circle-two"></div>
            <div className="login-circle circle-three"></div>

            <div className="login">

                <div className="login-icon">
                    <span>✦</span>
                </div>

                <h1>Welcome Back!</h1>

                <p className="login-subtitle">
                    Login to continue your shopping journey
                </p>

                <form onSubmit={loginpage}>

                    <div className="input-group">

                        <label htmlFor="username">Username</label>

                        <div className="input-box">

                            <span className="input-icon">👤</span>

                            <input
                                id="username"
                                type="text"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => {
                                    setUsername(e.target.value);
                                    setError('');
                                }}
                                autoComplete="username"
                                required
                            />

                        </div>

                    </div>

                    <div className="input-group">

                        <label htmlFor="password">Password</label>

                        <div className="input-box">

                            <span className="input-icon">🔒</span>

                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setError('');
                                }}
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? '🙈' : '👁'}
                            </button>

                        </div>

                    </div>

                    {error && (
                        <div className="login-error">
                            ⚠ {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login Now →'}
                    </button>

                </form>

                <div className="register-section">

                    <p>Don't have an account?</p>

                    <Link to="/reg" className="register-link">
                        Create an Account
                    </Link>

                </div>

                <div className="login-footer">
                    Secure Login • OnlineShopping
                </div>

            </div>

        </div>

    );
}

export default Login;

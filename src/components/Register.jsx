
import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import '../css/Login.css';

function Register() {

    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const registerUser = async (e) => {

        e.preventDefault();

        setError('');
        setSuccess('');

        try {

            setLoading(true);

            const resp = await axios.post(
                'http://127.0.0.1:8000/accounts/register/',
                {
                    username: username.trim(),
                    email: email.trim(),
                    password: password
                }
            );

            setSuccess('Registration successful!');

            setTimeout(() => {
                navigate('/');
            }, 1000);

        }

        catch (err) {

            console.log(err);

            setError(
                JSON.stringify(err.response?.data || 'Registration failed')
            );

        }

        finally {

            setLoading(false);

        }
    };

    return (

        <div className="login-page">

            <div className="login">

                <h1>Create Account</h1>

                <p className="login-subtitle">
                    Register to start shopping
                </p>

                <form onSubmit={registerUser}>

                    <div className="input-group">
                        <label>Username</label>

                        <div className="input-box">
                            <input
                                type="text"
                                placeholder="Enter username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Email</label>

                        <div className="input-box">
                            <input
                                type="email"
                                placeholder="Enter email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Password</label>

                        <div className="input-box">
                            <input
                                type="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {error && <div className="login-error">{error}</div>}

                    {success && <p>{success}</p>}

                    <button
                        className="login-btn"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Registering...' : 'Register'}
                    </button>

                </form>

                <div className="register-section">
                    <p>Already have an account?</p>
                    <Link to="/">Login</Link>
                </div>

            </div>

        </div>

    );
}

export default Register;

import React, { useState } from 'react';
// import axios from 'axios';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
//             const response = await axios.post('http://localhost:8080/api/v1/users/login', formData);
            const response = await api.post('http://localhost:8080/api/v1/users/login', formData);
            // Store the token
            localStorage.setItem('token', response.data.token);
            setMessage('Login successful!');
            // Redirect to profile page
            navigate('/profile');
        } catch (error) {
            setMessage('Login failed. Please check your credentials.');
            console.error('Login error:', error);
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username:</label>
                    <input type="text" name="username" value={formData.username} onChange={handleChange} required />
                </div>
                <div>
                    <label>Password:</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} required />
                </div>
                <button type="submit">Login</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
};

export default Login;
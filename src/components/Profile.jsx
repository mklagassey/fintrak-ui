import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/api/v1/users/profile');
                setUser(response.data);
            } catch (err) {
                setError('Failed to fetch profile. Please log in again.');
                console.error('Profile fetch error:', err);
            }
        };

        fetchProfile();
    }, []); // The empty array means this effect runs once on mount

    if (error) {
        return <div>{error}</div>;
    }

    if (!user) {
        return <div>Loading profile...</div>;
    }

    return (
        <div>
            <h2>Profile</h2>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>User ID:</strong> {user.id}</p>
        </div>
    );
};

export default Profile;
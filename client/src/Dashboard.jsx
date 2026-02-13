import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserData = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                navigate('/');
                return;
            }

            try {
                const res = await axios.get('http://localhost:3000/profile', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                setUser(res.data.user);
            } catch (err) {
                console.error(err);
                localStorage.removeItem('token');
                navigate('/');
            }
        };

        fetchUserData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    if (!user) return <h2>Loading...</h2>;

    return (
        <div style={{ padding: '20px' }}>
            <h1>Welcome, {user.name}! 👋</h1>
            <p>Email: {user.email}</p>
            <p>User ID: {user._id}</p>

            <button onClick={handleLogout} style={{ marginTop: '20px', padding: '10px' }}>
                Logout
            </button>
        </div>
    );
};

export default Dashboard;
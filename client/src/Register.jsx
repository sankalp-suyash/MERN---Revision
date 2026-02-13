import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      // 1. Send data to Backend
      await axios.post('http://localhost:3000/user', {
        name,
        email,
        password
      });

      alert('Registration Successful! Please Login.');
      
      // 2. Redirect to Login Page
      navigate('/');

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Registration Failed');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Register New Account</h2>
      <form onSubmit={handleRegister}>
        <input 
          type="text" 
          placeholder="Full Name" 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />
        <input 
          type="email" 
          placeholder="Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />
        <button type="submit">Register</button>
      </form>
      
      <p>Already have an account? <Link to="/">Login here</Link></p>
    </div>
  );
};

export default Register;
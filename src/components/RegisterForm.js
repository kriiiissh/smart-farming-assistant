import React, { useState } from 'react';
import './RegisterForm.css';

export default function RegisterForm({ onRegister }) {
  const [form, setForm] = useState({ name: '', age: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setSuccess(data.message);
        setForm({ name: '', age: '', email: '', password: '' });
        // Redirect to login after successful registration
        setTimeout(() => {
          if (onRegister) onRegister();
        }, 1500);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-form-container">
      <div className="register-form">
        <h2>Create Account</h2>
        <p className="form-subtitle">Join our farmer community</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input 
              id="name"
              name="name" 
              type="text"
              placeholder="Enter your full name" 
              value={form.name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input 
              id="age"
              name="age" 
              type="number" 
              placeholder="Enter your age" 
              value={form.age} 
              onChange={handleChange} 
              min="1"
              max="120"
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              id="email"
              name="email" 
              type="email" 
              placeholder="Enter your email" 
              value={form.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              id="password"
              name="password" 
              type="password" 
              placeholder="Create a password (min 6 characters)" 
              value={form.password} 
              onChange={handleChange} 
              minLength="6"
              required 
            />
          </div>

          <button type="submit" disabled={isLoading} className="submit-btn">
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="form-footer">
          <p>Already have an account? <button type="button" onClick={() => onRegister && onRegister()} className="link-btn">Sign In</button></p>
        </div>
      </div>
    </div>
  );
}
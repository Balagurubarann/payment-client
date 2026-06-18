import React, { useContext, useState } from 'react';
import { AppContext } from '../AppContext/AppContext';
import { toast } from 'react-toastify';
import { assets } from '../assets/assets';

const Login = () => {
  const { setShowLogin, setToken, setUser } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const validEmail = 'admin@example.com';
  const validPassword = 'password123';

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === validEmail && password === validPassword) {
      const dummyUser = { name: 'Admin', email };
      setUser(dummyUser);
      setToken('local-token');
      localStorage.setItem('user', JSON.stringify(dummyUser));
      localStorage.setItem('token', 'local-token');
      toast.success(`Welcome ${dummyUser.name}`);
      setShowLogin(false);
    } else {
      toast.error('Invalid credentials');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="form-container">
      <form className="form" onSubmit={handleSubmit}>
        <h1 className="login-header">Login</h1>
        <p className="form-p">Please enter your credentials to sign in.</p>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button type="submit">Login</button>

        {/* Close button */}
        <img onClick={() => setShowLogin(false)} src={assets.crossIcon} alt="Close Icon" />
      </form>
    </div>
  );
};

export default Login;

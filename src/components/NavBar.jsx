import React, { useContext } from 'react';
import { ShoppingCart, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../AppContext/AppContext';
import { assets } from '../assets/assets';

const NavBar = ({ onSearchChange }) => {
  const { user, setShowLogin, getCartCount, logOut } = useContext(AppContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    onSearchChange(e.target.value);
  };

  return (
    <ul className='navbar-items'>
      <div className="nav-left">
        <li>
          <Link to={'/'}>
            <img src={assets.aivagam} alt="" className='logo-img' />
          </Link>
        </li>
        <li className='list-btn'>
          <Link to={'/orders'}>
            <button>My Orders</button>
          </Link>
        </li>
        <li className='search-box'>
          <img className="search-img" src={assets.seacrhImg} alt='' />
          <input
            type='text'
            placeholder='Search here...'
            onChange={handleChange}
          />
        </li>
      </div>

      <div className="nav-right">
        <li className='list-btn'>
          {user ? <p>Hi, {user.name}</p> : <button onClick={() => setShowLogin(true)}>Sign in</button>}
        </li>
        <li className='cart'>
          <button onClick={() => navigate('/mycart')} className='cart-btn'>
            <ShoppingCart size={25} />
            <span>{getCartCount()}</span>
          </button>
        </li>
        {user &&
          <li>
            <button title='log out' className='logout-btn' onClick={logOut}><LogOut size={20} /></button>
          </li>}
      </div>
    </ul>
  );
};

export default NavBar;

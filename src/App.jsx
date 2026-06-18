import React, { useContext } from 'react'
import { Routes, Route } from 'react-router-dom';
import Homepage from './components/Homepage';
import Cart from './components/Cart';
import CheckoutPage from './components/CheckoutPage';
import Login from './components/Login';
import { AppContext } from './AppContext/AppContext';
import { ToastContainer } from 'react-toastify';
import Orders from './pages/Orders'; 


const App = () => {
  const {showLogin} = useContext(AppContext);

  return (
    <div>
      <ToastContainer position="bottom-right"/>
      {showLogin && <Login/>}
      <Routes>
        <Route path='/' element={<Homepage/>}/>
        <Route path="/orders" element={<Orders />} />
        <Route path='/mycart' element= {<Cart/>}/>
        <Route path='/checkout' element= {<CheckoutPage/>}/>
      </Routes>
    </div>
  )
}

export default App;
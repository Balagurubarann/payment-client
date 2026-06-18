import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { Frown, Minus, Plus } from 'lucide-react';
import { AppContext } from '../AppContext/AppContext';
import NavBar from './NavBar';
import { useState } from 'react';
import { toast } from 'react-toastify';


const Cart = () => {
    const {user, inCart, increaseQuantity, decreaseQuantity, totalAmount, setShowLogin} = useContext(AppContext);
    const navigate = useNavigate()
    const [showForm, setShowForm] = useState(false)
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        address: ''
      })

const onClickHandler = () =>{
  if(!user){
    toast.error("Enter login details to proceed")
    setShowLogin(true)
  }else{
    setShowForm(true)
  }
}

const handleFormSubmit = (e) =>{
    e.preventDefault();
    console.log('Form Data:', formData)
    navigate('/checkout', {state: formData}) 

}


  return (
    <div >
        <NavBar/>
        <div style={{padding: '1rem'}}>
        <h3>My Cart</h3>

        {inCart.length !== 0 ? (
            <ul className='cart-layout'>
                {inCart.map((item, index) =>(
                    <li key={index} style={{display: 'flex', alignItems: 'center'}} className='mycart'>
                        <img src={item.image} alt={item.name}
                        style={{width: '80px', height:'80px', borderRadius: '8px', objectFit:'cover'}}/>
                        <div >
                        <strong className='items'>{item.name}</strong>  
                        <strong className='items' >Qty: {item.quantity}  </strong>
                        <p className='items'>${item.price * item.quantity}</p>
                        </div>
                        <div className='cart-quants'>
                        <button className='icon-btn minus' onClick={() => decreaseQuantity(item.id)}><Minus/></button>
                        <button className='icon-btn plus' onClick={() => increaseQuantity(item.id)}><Plus/></button>
                        </div>
                    </li>
                ))}
                    <p>Total: ${totalAmount}</p>
                    <button onClick={() => onClickHandler()} className='checkout-btn'>Checkout</button>
            </ul>
        ): (
            <p>Your cart is empty <Frown className='frown' />!</p>
        )}

        {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setShowForm(false)}>
              &times;
            </button>
            <h3>Enter your details</h3>
            <form onSubmit={handleFormSubmit}>
              <input className="input-style"type="text"placeholder="Full Name"value={formData.fullName}
              onChange={(e) =>setFormData({ ...formData, fullName: e.target.value})} required/>
              <input className="input-style"type="tel" placeholder="Phone Number"value={formData.phone}
              onChange={(e) =>setFormData({ ...formData, phone: e.target.value })}required/>
              <textarea className="input-style"placeholder="Shipping Address"value={formData.address}
              onChange={(e) =>setFormData({ ...formData, address: e.target.value })} required/>
              <button type="submit" className="checkoutbtn">
                Proceed to Checkout
              </button>
            </form>
          </div>
        </div>
        )}
        </div>
        </div>
  )
}

export default Cart
import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../AppContext/AppContext';
import '../components/Checkout.css'
import { useLocation, useNavigate } from 'react-router-dom';
import NavBar from './NavBar';
import { Check, Pencil } from 'lucide-react';
import { toast } from 'react-toastify';
import { PaymentForm, CreditCard, GooglePay } from 'react-square-web-payments-sdk';
import axios from 'axios';

const CheckoutPage = () => {
  const { inCart, clearCart, shippingDetails, setShippingDetails } = useContext(AppContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);
  const { fullName, phone, address } = shippingDetails;

  const totalAmount = inCart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Shipping and redirect logic
  const backToHome = () => {
    toast.info("Redirecting to homepage...", { position: "bottom-right", autoClose: 2800 });
    setTimeout(() => navigate("/"), 3000);
  };
  const clearShoppingDetails = () => {
    setShippingDetails({ fullName: '', phone: '', address: '' });
    localStorage.removeItem('shippingDetails');
  };

  const finalizeOrder = (paymentMethod) => {
    const orderDetails = {
      items: inCart,
      total: totalAmount,
      shipping: { fullName, phone, address },
      date: new Date().toISOString(),
      status: "Processing",
      id: `ORD${Math.floor(Math.random() * 1000000)}`,
      paymentMethod: paymentMethod || 'Unknown'
    };
    const existingOrders = JSON.parse(localStorage.getItem("userOrders")) || [];
    const updatedOrders = [orderDetails, ...existingOrders];
    localStorage.setItem("userOrders", JSON.stringify(updatedOrders));
    clearCart();
    clearShoppingDetails();

    navigate("/orders", { state: orderDetails });
  };


  // Payment processing via Square
  const handlePayment = async (token, method) => {
    try {
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/pay`, {
        sourceId: token,
        amount: Math.round(totalAmount * 100),
      });
      if (response.data.status === "COMPLETED") {
        toast.success("Payment successful!", { autoClose: 2500 });
        finalizeOrder(method);  // Pass the method here
      } else {
        toast.error("Payment failed.", { autoClose: 2500 });
      }
    } catch (err) {
      console.error(err);
      toast.error("Payment error.");
    }
  };


  const createPaymentRequest = () => ({
    countryCode: "US",
    currencyCode: "USD",
    total: { amount: totalAmount.toFixed(2), label: "Total" }
  });

  // Shipping details from navigation state
  useEffect(() => {
    if (location.state) {
      const { fullName, phone, address } = location.state;
      setShippingDetails({ fullName: fullName || '', phone: phone || '', address: address || '' });
    }
  }, [location.state]);

  return (
    <div>
      <NavBar />
      <div className="checkout-container">
        <h1>Checkout</h1>

        {inCart.length === 0 ? (
          <p>No items in Cart</p>
        ) : (
          <>
            <div className="shipping-details">
              <div className='shipping-header'>
                <h3>Shipping Details</h3>
                {!editMode ? (
                  <Pencil size={20} onClick={() => setEditMode(true)} />
                ) : (
                  <Check size={28} onClick={() => {
                    if (!fullName || !phone || !address) {
                      alert('Please fill all fields.');
                      return;
                    }
                    setEditMode(false);
                  }} />
                )}
              </div>
              {editMode ? (
                <div className="shipping-form">
                  <input type="text" placeholder="Full Name" value={fullName} onChange={e => setShippingDetails(prev => ({ ...prev, fullName: e.target.value }))} />
                  <input type="text" placeholder="Phone" value={phone} onChange={e => setShippingDetails(prev => ({ ...prev, phone: e.target.value }))} />
                  <textarea placeholder="Address" value={address} onChange={e => setShippingDetails(prev => ({ ...prev, address: e.target.value }))}></textarea>
                </div>
              ) : (
                <div>
                  <p><strong>Name:</strong> {fullName}</p>
                  <p><strong>Phone:</strong> {phone}</p>
                  <p><strong>Address:</strong> {address}</p>
                </div>
              )}
            </div>

            <ul className="cart-list">
              {inCart.map((item, idx) => (
                <li key={idx}>{item.name} × {item.quantity} = ${(item.price * item.quantity).toFixed(2)}</li>
              ))}
            </ul>

            <h3>Total: ${totalAmount.toFixed(2)}</h3>

            <div className="checkout-container">
              <h2 className="payment-heading">Choose Payment Method</h2>
              <PaymentForm
                applicationId={import.meta.env.VITE_SQUARE_APP_ID}
                locationId={import.meta.env.VITE_SQUARE_LOC_ID}
                cardTokenizeResponseReceived={(tokenResult) => {
                  const paymentMethod = tokenResult.details?.method;
                  handlePayment(tokenResult.token, paymentMethod);
                }}
                createPaymentRequest={createPaymentRequest}
              >
                <div className="payment-options">
                  <div className="payment-option">
                    <CreditCard>Pay ${totalAmount.toFixed(2)}</CreditCard>
                  </div>
                  <div className="payment-divider">or</div>
                  <div className="gpay-button-wrapper">
                    <GooglePay />
                  </div>
                </div>
              </PaymentForm>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
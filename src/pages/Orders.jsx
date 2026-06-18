import React, { useEffect, useState } from 'react';
import NavBar from '../components/NavBar';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("userOrders")) || [];
    setOrders(savedOrders);
  }, []);

  return (
    <div>
      <NavBar />
      <div className="orders-container">
        <h2 className="orders-heading">My Orders</h2>

        {orders.length === 0 ? (
          <p className="no-orders">You have no past orders.</p>
        ) : (
          orders.map(order => (
            <div className="order-card" key={order.id}>
              <h3>Order ID: {order.id}</h3>
              <p><strong>Date:</strong> {new Date(order.date).toLocaleString()}</p>
              <p><strong>Items:</strong> {order.items.map(item => `${item.name} × ${item.quantity}`).join(', ')}</p>
              <p><strong>Total:</strong> ${order.total}</p>
              <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
              <p><strong>Status:</strong> {order.status}</p>
              <hr />
              <p><strong>Name:</strong> {order.shipping.fullName}</p>
              <p><strong>Phone:</strong> {order.shipping.phone}</p>
              <p><strong>Address:</strong> {order.shipping.address}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;

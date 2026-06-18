import React, { useContext, useState } from 'react';
import '../index.css';
import { AppContext } from '../AppContext/AppContext';
import NavBar from './NavBar';
import { products } from '../assets/assets';

const Homepage = () => {
  const { addToCart } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <NavBar onSearchChange={setSearchTerm} />
      <div className='image-container'>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div className='image' key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <h3>Price: ${product.price}</h3>
              <button onClick={() => addToCart(product)} className='add-cart'>
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <h2 style={{ textAlign: 'center', color: 'red' }}>
            No products found for "{searchTerm}"
          </h2>
        )}
      </div>
    </div>
  );
};

export default Homepage;

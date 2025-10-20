import React from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './index.css';

const App = () => {
  return (
    <div className="container">
      <h1>🛍️ Redux Toolkit Shopping Cart</h1>
      <div className="main">
        <ProductList />
        <Cart />
      </div>
    </div>
  );
};

export default App;

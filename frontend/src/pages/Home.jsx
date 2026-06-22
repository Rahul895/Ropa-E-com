import React, { useState, useEffect } from 'react';
import Productcard from '../components/Productcard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/products');

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const data = await response.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const scrollToProducts = () => {
    document
      .getElementById('featured-products')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-container">
      <div className="home-banner">
        <h1>Welcome to Ropa</h1>

        <p>
          Discover fashion that speaks your style. From everyday essentials to
          trend-setting looks, Ropa brings quality, comfort, and confidence
          together in one seamless shopping experience.
        </p>

        <button className="btn" onClick={scrollToProducts}>
          Shop Now
        </button>
      </div>

      <div id="featured-products">
        <h2>Featured Products</h2>

        {loading ? (
          <div>Loading...</div>
        ) : products.length > 0 ? (
          <div className="products-grid">
            {products.map((product) => (
              <Productcard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div>No products found.</div>
        )}
      </div>
    </div>
  );
};

export default Home;
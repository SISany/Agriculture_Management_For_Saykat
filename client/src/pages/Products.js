import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { categoryImages, getProductImage } from '../services/images';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [organic, setOrganic] = useState(false);
  const { user } = useAuth();

  const categories = ['vegetables', 'fruits', 'grains', 'dairy', 'meat', 'other'];

  useEffect(() => {
    fetchProducts();
  }, [category, organic]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {};
      if (category) params.category = category;
      if (organic) params.organic = true;
      if (search) params.search = search;
      
      const { data } = await productAPI.getAll(params);
      setProducts(data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Fresh Products</h1>
        <p className="page-subtitle">Discover farm-fresh produce directly from local farmers</p>
      </div>

      <div className="products-controls">
        <form onSubmit={handleSearch} className="search-box">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </form>
        
        <select
          className="form-control"
          style={{ width: 'auto', minWidth: '150px' }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
          ))}
        </select>
        
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={organic}
            onChange={(e) => setOrganic(e.target.checked)}
          />
          Organic Only
        </label>
      </div>

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=200&fit=crop" alt="No products" style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', marginBottom: '1rem' }} />
          <h3>No products found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-3">
          {products.map(product => (
            <div className="card product-card" key={product._id} style={{ overflow: 'hidden' }}>
              <div style={{ height: '200px', overflow: 'hidden' }}>
                <img 
                  src={product.image || getProductImage(product.name, product.category)} 
                  alt={product.name} 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    transition: 'transform 0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
              </div>
              <div className="product-info">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="product-category">{product.category}</span>
                  {product.organic && <span className="organic-badge">Organic</span>}
                </div>
                <h3 className="product-name">{product.name}</h3>
                <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.5rem' }}>
                  {product.description.substring(0, 80)}...
                </p>
                <div className="product-price">
                  ₹{product.price} <span className="product-unit">/ {product.unit}</span>
                </div>
                <div className="product-meta">
                  <span>📍 {product.farmer?.farmLocation || 'Local'}</span>
                  <span>📦 {product.quantity} {product.unit} available</span>
                </div>
                <div className="product-meta">
                  <span>👨‍🌾 {product.farmer?.farmName || product.farmer?.name}</span>
                  <Link to={`/farmer/${product.farmer?._id}`} style={{ color: '#2d7a3a', textDecoration: 'none', fontWeight: '500' }}>
                    View Farm →
                  </Link>
                </div>
                {user?.role === 'consumer' && (
                  <button className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: '0.5rem' }}>
                    Contact Farmer
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;

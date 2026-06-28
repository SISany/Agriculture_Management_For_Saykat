import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productAPI, authAPI } from '../services/api';
import { getProductImage } from '../services/images';

const FarmerProfile = () => {
  const { id } = useParams();
  const [farmer, setFarmer] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFarmerData = async () => {
      try {
        const [farmersRes, productsRes] = await Promise.all([
          authAPI.getFarmers(),
          productAPI.getAll({ farmer: id })
        ]);
        
        const farmerData = farmersRes.data.find(f => f._id === id);
        setFarmer(farmerData);
        setProducts(productsRes.data);
      } catch (error) {
        console.error('Failed to fetch farmer data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFarmerData();
  }, [id]);

  if (loading) return <div className="loading">Loading farmer profile...</div>;
  if (!farmer) return <div className="loading">Farmer not found</div>;

  return (
    <div className="page-container">
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="profile-header">
          <img 
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=150&h=150&fit=crop" 
            alt="Farm" 
            style={{ 
              width: '120px', 
              height: '120px', 
              borderRadius: '50%', 
              objectFit: 'cover',
              border: '4px solid #4caf50'
            }} 
          />
          <div className="profile-info">
            <span className="profile-badge">✓ Verified Farmer</span>
            <h1>{farmer.farmName || farmer.name}</h1>
            <p>📍 {farmer.farmLocation || 'Location not specified'}</p>
            <p>📱 {farmer.phone || 'Contact via chat'}</p>
            {farmer.farmSize && <p>acreage: {farmer.farmSize}</p>}
          </div>
        </div>
        
        {farmer.description && (
          <div style={{ marginTop: '1rem' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>About the Farm</h3>
            <p style={{ color: '#666' }}>{farmer.description}</p>
          </div>
        )}
        
        {farmer.crops && farmer.crops.length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>Specialties</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {farmer.crops.map((crop, idx) => (
                <span key={idx} style={{ 
                  background: '#e8f5e9', 
                  color: '#2d7a3a', 
                  padding: '0.3rem 0.8rem', 
                  borderRadius: '20px',
                  fontSize: '0.85rem'
                }}>
                  {crop}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <h2 style={{ marginBottom: '1rem' }}>Products from {farmer.farmName || farmer.name}</h2>
      
      {products.length === 0 ? (
        <div className="empty-state">
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=150&h=150&fit=crop" alt="No products" style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', marginBottom: '1rem' }} />
          <h3>No products listed yet</h3>
        </div>
      ) : (
        <div className="grid grid-3">
          {products.map(product => (
            <div className="card product-card" key={product._id} style={{ overflow: 'hidden' }}>
              <div style={{ height: '180px', overflow: 'hidden' }}>
                <img 
                  src={product.image || getProductImage(product.name, product.category)} 
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.5rem' }}>
                  {product.description.substring(0, 100)}...
                </p>
                <div className="product-price">
                  ₹{product.price} <span className="product-unit">/ {product.unit}</span>
                </div>
                <div className="product-meta">
                  <span>📦 {product.quantity} {product.unit} available</span>
                  {product.organic && <span className="organic-badge">Organic</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FarmerProfile;

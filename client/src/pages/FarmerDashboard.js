import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { getProductImage } from '../services/images';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const FarmerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '', description: '', category: 'vegetables',
    price: '', quantity: '', unit: 'kg', organic: false, location: ''
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const [statsRes, productsRes] = await Promise.all([
        productAPI.getDashboard(),
        productAPI.getFarmerProducts()
      ]);
      setStats(statsRes.data);
      setProducts(productsRes.data);
    } catch (error) {
      console.error('Failed to fetch dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await productAPI.update(editingProduct._id, formData);
      } else {
        await productAPI.create(formData);
      }
      setShowModal(false);
      setEditingProduct(null);
      setFormData({ name: '', description: '', category: 'vegetables', price: '', quantity: '', unit: 'kg', organic: false, location: '' });
      fetchDashboard();
    } catch (error) {
      console.error('Failed to save product:', error);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      quantity: product.quantity,
      unit: product.unit,
      organic: product.organic,
      location: product.location
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(id);
        fetchDashboard();
      } catch (error) {
        console.error('Failed to delete product:', error);
      }
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  const categoryChartData = {
    labels: stats?.categoryStats?.map(c => c._id) || [],
    datasets: [{
      data: stats?.categoryStats?.map(c => c.totalQuantity) || [],
      backgroundColor: ['#4caf50', '#ff9800', '#2196f3', '#9c27b0', '#f44336', '#607d8b']
    }]
  };

  const categoryDoughnutData = {
    labels: stats?.categoryStats?.map(c => c._id) || [],
    datasets: [{
      data: stats?.categoryStats?.map(c => c.count) || [],
      backgroundColor: ['#4caf50', '#ff9800', '#2196f3', '#9c27b0', '#f44336', '#607d8b']
    }]
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Welcome back, {user.name}!</h1>
        <p className="page-subtitle">Manage your farm products and track performance</p>
      </div>

      <div className="dashboard-stats">
        <div className="card stat-card">
          <div className="stat-icon green">📦</div>
          <div className="stat-value">{stats?.totalProducts || 0}</div>
          <div className="stat-label">Total Products</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon orange">✅</div>
          <div className="stat-value">{stats?.availableProducts || 0}</div>
          <div className="stat-label">Available</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon blue">💰</div>
          <div className="stat-value">₹{stats?.totalValue?.toLocaleString() || 0}</div>
          <div className="stat-label">Inventory Value</div>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <h3 className="section-title">📊 Quantity by Category</h3>
          {stats?.categoryStats?.length > 0 ? (
            <Bar data={categoryChartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
          ) : (
            <p style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>No data yet</p>
          )}
        </div>
        <div className="card">
          <h3 className="section-title">📈 Products by Category</h3>
          {stats?.categoryStats?.length > 0 ? (
            <Doughnut data={categoryDoughnutData} />
          ) : (
            <p style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>No data yet</p>
          )}
        </div>
      </div>

      <div className="dashboard-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>My Products</h2>
          <button className="btn btn-primary" onClick={() => { setEditingProduct(null); setFormData({ name: '', description: '', category: 'vegetables', price: '', quantity: '', unit: 'kg', organic: false, location: '' }); setShowModal(true); }}>
            + Add Product
          </button>
        </div>

        {products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🌾</div>
            <h3>No products yet</h3>
            <p>Start by adding your first product</p>
          </div>
        ) : (
          <div className="grid grid-3">
            {products.map(product => (
              <div className="card" key={product._id} style={{ overflow: 'hidden' }}>
                <div style={{ height: '160px', overflow: 'hidden' }}>
                  <img 
                    src={product.image || getProductImage(product.name, product.category)} 
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <span className="product-category">{product.category}</span>
                    {product.organic && <span className="organic-badge">Organic</span>}
                  </div>
                  <h3 style={{ margin: '0.5rem 0' }}>{product.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: '#666' }}>{product.description.substring(0, 60)}...</p>
                  <div className="product-price" style={{ margin: '0.5rem 0' }}>
                    ₹{product.price} <span className="product-unit">/ {product.unit}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#666' }}>Stock: {product.quantity} {product.unit}</p>
                  <div className="product-actions">
                    <button className="btn btn-primary btn-sm" onClick={() => handleEdit(product)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(product._id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Product Name</label>
                <input type="text" name="name" className="form-control" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" className="form-control" rows="3" value={formData.description} onChange={handleInputChange} required />
              </div>
              <div className="grid grid-2">
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" className="form-control" value={formData.category} onChange={handleInputChange}>
                    <option value="vegetables">Vegetables</option>
                    <option value="fruits">Fruits</option>
                    <option value="grains">Grains</option>
                    <option value="dairy">Dairy</option>
                    <option value="meat">Meat</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Unit</label>
                  <select name="unit" className="form-control" value={formData.unit} onChange={handleInputChange}>
                    <option value="kg">Kilogram (kg)</option>
                    <option value="g">Gram (g)</option>
                    <option value="lb">Pound (lb)</option>
                    <option value="piece">Piece</option>
                    <option value="dozen">Dozen</option>
                    <option value="litre">Litre</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-2">
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input type="number" name="price" className="form-control" value={formData.price} onChange={handleInputChange} required min="0" step="0.01" />
                </div>
                <div className="form-group">
                  <label>Quantity</label>
                  <input type="number" name="quantity" className="form-control" value={formData.quantity} onChange={handleInputChange} required min="0" />
                </div>
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" name="location" className="form-control" value={formData.location} onChange={handleInputChange} placeholder="e.g., Nashik, Maharashtra" />
              </div>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input type="checkbox" name="organic" checked={formData.organic} onChange={handleInputChange} />
                  This is an organic product
                </label>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                {editingProduct ? 'Update Product' : 'Add Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmerDashboard;

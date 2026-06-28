import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    role: 'consumer', phone: '', address: '',
    farmName: '', farmLocation: '', farmSize: '', crops: '', description: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const data = { ...formData };
      delete data.confirmPassword;
      if (data.crops) data.crops = data.crops.split(',').map(c => c.trim());
      await register(data);
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="card auth-card" style={{ maxWidth: '500px' }}>
        <h1 className="auth-title">Join AgriLink</h1>
        <p className="auth-subtitle">Create your account</p>
        
        {error && <div style={{ color: '#f44336', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <>
              <div className="form-group">
                <label>Account Type</label>
                <select name="role" className="form-control" value={formData.role} onChange={handleChange}>
                  <option value="consumer">Consumer - Buy fresh produce</option>
                  <option value="farmer">Farmer - Sell your products</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
              </div>
              
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
              </div>
              
              <div className="form-group">
                <label>Password</label>
                <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required minLength="6" />
              </div>
              
              <div className="form-group">
                <label>Confirm Password</label>
                <input type="password" name="confirmPassword" className="form-control" value={formData.confirmPassword} onChange={handleChange} required />
              </div>
              
              <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={() => setStep(2)}>
                Continue
              </button>
            </>
          )}
          
          {step === 2 && (
            <>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} />
              </div>
              
              <div className="form-group">
                <label>Address</label>
                <input type="text" name="address" className="form-control" value={formData.address} onChange={handleChange} />
              </div>
              
              {formData.role === 'farmer' && (
                <>
                  <hr style={{ margin: '1rem 0' }} />
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Farm Information</h3>
                  
                  <div className="form-group">
                    <label>Farm Name</label>
                    <input type="text" name="farmName" className="form-control" value={formData.farmName} onChange={handleChange} />
                  </div>
                  
                  <div className="form-group">
                    <label>Farm Location</label>
                    <input type="text" name="farmLocation" className="form-control" value={formData.farmLocation} onChange={handleChange} />
                  </div>
                  
                  <div className="form-group">
                    <label>Farm Size</label>
                    <input type="text" name="farmSize" className="form-control" placeholder="e.g., 5 acres" value={formData.farmSize} onChange={handleChange} />
                  </div>
                  
                  <div className="form-group">
                    <label>Crops (comma separated)</label>
                    <input type="text" name="crops" className="form-control" placeholder="e.g., Tomatoes, Corn, Wheat" value={formData.crops} onChange={handleChange} />
                  </div>
                  
                  <div className="form-group">
                    <label>Description</label>
                    <textarea name="description" className="form-control" rows="3" value={formData.description} onChange={handleChange} />
                  </div>
                </>
              )}
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={loading}>
                  {loading ? 'Creating...' : 'Create Account'}
                </button>
              </div>
            </>
          )}
        </form>
        
        <p className="auth-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

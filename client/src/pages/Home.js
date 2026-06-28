import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { categoryImages, featureImages, heroImage } from '../services/images';

const Home = () => {
  const { user } = useAuth();

  const features = [
    { img: featureImages.fresh, title: 'Fresh from Farm', desc: 'Get directly sourced fresh produce from verified farmers' },
    { img: featureImages.supply, title: 'Transparent Supply Chain', desc: 'Track your food from farm to table with full transparency' },
    { img: featureImages.chat, title: 'Direct Communication', desc: 'Chat directly with farmers about their products' },
    { img: featureImages.analytics, title: 'Smart Analytics', desc: 'Farmers get insights on their products and sales' }
  ];

  const categories = [
    { name: 'Vegetables', image: categoryImages.vegetables },
    { name: 'Fruits', image: categoryImages.fruits },
    { name: 'Grains', image: categoryImages.grains },
    { name: 'Dairy', image: categoryImages.dairy },
    { name: 'Meat', image: categoryImages.meat },
    { name: 'Organic', image: categoryImages.other }
  ];

  return (
    <div>
      <section className="hero" style={{ 
        backgroundImage: `linear-gradient(rgba(30, 86, 39, 0.85), rgba(30, 86, 39, 0.9)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '500px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <h1 style={{ fontSize: '3rem', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>Farm Fresh to Your Table</h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px' }}>Connecting farmers directly with consumers for a healthier, sustainable food supply chain</p>
        <div className="hero-buttons">
          <Link to="/products" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '0.8rem 2rem' }}>
            Browse Products
          </Link>
          {!user && (
            <Link to="/register" className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '0.8rem 2rem' }}>
              Become a Seller
            </Link>
          )}
        </div>
      </section>

      <section className="page-container">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#1e5627', fontSize: '2rem' }}>Shop by Category</h2>
        <div className="grid grid-3">
          {categories.map((cat, idx) => (
            <Link to={`/products?category=${cat.name.toLowerCase()}`} key={idx} 
              style={{ 
                textDecoration: 'none', 
                borderRadius: '16px', 
                overflow: 'hidden',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                position: 'relative',
                height: '220px'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)'; }}
            >
              <img src={cat.image} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ 
                position: 'absolute', 
                bottom: 0, 
                left: 0, 
                right: 0, 
                background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                padding: '2rem 1.5rem 1.5rem',
                color: 'white'
              }}>
                <h3 style={{ margin: 0, fontSize: '1.3rem', fontWeight: '600' }}>{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-container" style={{ background: '#f9faf9', padding: '3rem 2rem', marginTop: '2rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#1e5627', fontSize: '2rem' }}>Why Choose AgriLink?</h2>
        <div className="grid grid-2">
          {features.map((feature, idx) => (
            <div className="card" key={idx} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '1.5rem' }}>
              <img src={feature.img} alt={feature.title} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
              <div>
                <h3 style={{ marginBottom: '0.5rem', color: '#1e5627' }}>{feature.title}</h3>
                <p style={{ color: '#666', margin: 0 }}>{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-container" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2 style={{ marginBottom: '1rem', color: '#1e5627', fontSize: '2rem' }}>Ready to Start?</h2>
        <p style={{ marginBottom: '1.5rem', color: '#666', maxWidth: '500px', margin: '0 auto 1.5rem' }}>
          Join thousands of farmers and consumers who are already benefiting from our platform
        </p>
        <Link to="/register" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '0.8rem 2rem' }}>
          Get Started Today
        </Link>
      </section>

      <footer style={{ background: '#1e5627', color: 'white', padding: '2rem', textAlign: 'center' }}>
        <p>© 2026 AgriLink. Intelligent Supply Chain Management from Farm to Consumer.</p>
      </footer>
    </div>
  );
};

export default Home;

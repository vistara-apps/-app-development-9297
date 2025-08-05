import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Shield, TrendingUp, Users } from 'lucide-react';

function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Your Personal Guide to Crypto & DeFi</h1>
          <p>
            Learn crypto fundamentals and participate in DeFi activities safely with 
            step-by-step guidance from industry experts.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/lessons" className="btn btn-primary">
              Start Learning
            </Link>
            <Link to="/guides" className="btn btn-secondary">
              Explore Guides
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Everything You Need to Master DeFi</h2>
          
          <div className="grid grid-cols-2">
            <div className="card feature-card">
              <div className="feature-icon">
                <BookOpen size={32} />
              </div>
              <h3 className="feature-title">Crypto 101 Lessons</h3>
              <p className="feature-description">
                Bite-sized educational content covering cryptocurrency fundamentals, 
                blockchain technology, wallets, and trading basics.
              </p>
              <Link to="/lessons" className="btn btn-primary" style={{ marginTop: '16px' }}>
                View Lessons
              </Link>
            </div>

            <div className="card feature-card">
              <div className="feature-icon">
                <Shield size={32} />
              </div>
              <h3 className="feature-title">Wallet Setup Guide</h3>
              <p className="feature-description">
                Step-by-step guides to setting up secure crypto wallets with 
                recommended options and security best practices.
              </p>
              <Link to="/guides" className="btn btn-primary" style={{ marginTop: '16px' }}>
                Setup Wallet
              </Link>
            </div>

            <div className="card feature-card">
              <div className="feature-icon">
                <TrendingUp size={32} />
              </div>
              <h3 className="feature-title">DeFi Project Guides</h3>
              <p className="feature-description">
                Curated recommendations for top DeFi and NFT projects with 
                risk assessments and participation instructions.
              </p>
              <Link to="/guides" className="btn btn-primary" style={{ marginTop: '16px' }}>
                Explore Projects
              </Link>
            </div>

            <div className="card feature-card">
              <div className="feature-icon">
                <Users size={32} />
              </div>
              <h3 className="feature-title">Interactive Tutorials</h3>
              <p className="feature-description">
                Step-by-step instructions for participating in DeFi activities 
                with interactive walkthroughs and safety tips.
              </p>
              <Link to="/tutorials" className="btn btn-primary" style={{ marginTop: '16px' }}>
                Start Tutorial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 0', background: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Ready to Start Your DeFi Journey?</h2>
          <p style={{ fontSize: '18px', marginBottom: '32px', color: '#6b7280' }}>
            Join thousands of users who are safely exploring the world of decentralized finance.
          </p>
          <Link to="/subscription" className="btn btn-primary" style={{ fontSize: '18px', padding: '16px 32px' }}>
            Get Premium Access
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BookOpen } from 'lucide-react';

function Header() {
  const location = useLocation();

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <BookOpen size={32} color="white" />
            <h1 style={{ color: 'white', fontSize: '24px', fontWeight: '700' }}>
              Defi Maestro
            </h1>
          </div>
          
          <ul className="nav-links">
            <li>
              <Link 
                to="/" 
                className={location.pathname === '/' ? 'active' : ''}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/lessons" 
                className={location.pathname === '/lessons' ? 'active' : ''}
              >
                Lessons
              </Link>
            </li>
            <li>
              <Link 
                to="/guides" 
                className={location.pathname === '/guides' ? 'active' : ''}
              >
                Guides
              </Link>
            </li>
            <li>
              <Link 
                to="/tutorials" 
                className={location.pathname === '/tutorials' ? 'active' : ''}
              >
                Tutorials
              </Link>
            </li>
            <li>
              <Link 
                to="/subscription" 
                className={location.pathname === '/subscription' ? 'active' : ''}
              >
                Subscription
              </Link>
            </li>
          </ul>

          <ConnectButton />
        </nav>
      </div>
    </header>
  );
}

export default Header;
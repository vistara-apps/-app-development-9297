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
          <Link to="/" className="nav-brand">
            <BookOpen size={32} />
            <span>DeFi Maestro</span>
          </Link>
          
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

          <div className="nav-actions">
            <ConnectButton />
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;

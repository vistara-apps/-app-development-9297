import React, { useState } from 'react';
import { Shield, TrendingUp, AlertTriangle, ExternalLink } from 'lucide-react';
import PaywallOverlay from '../components/PaywallOverlay';
import { useUser } from '../context/UserContext';

function GuidesPage() {
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const { hasPaidAccess, isConnected } = useUser();

  const guides = [
    {
      id: 'metamask-setup',
      title: 'MetaMask Wallet Setup',
      description: 'Complete guide to installing and securing your MetaMask wallet',
      category: 'Wallet Setup',
      riskLevel: 'Low',
      isPremium: false,
      content: {
        overview: 'MetaMask is one of the most popular cryptocurrency wallets that allows you to interact with the Ethereum blockchain and DeFi applications.',
        steps: [
          'Download MetaMask from the official website (metamask.io)',
          'Install the browser extension or mobile app',
          'Create a new wallet or import an existing one',
          'Secure your seed phrase in a safe location',
          'Set up additional security features like password protection'
        ],
        recommendations: [
          'Never share your seed phrase with anyone',
          'Use a hardware wallet for large amounts',
          'Enable transaction confirmations for security',
          'Keep your browser and extension updated'
        ],
        risks: [
          'Phishing websites trying to steal your seed phrase',
          'Malicious browser extensions',
          'Loss of seed phrase means permanent loss of funds'
        ]
      }
    },
    {
      id: 'uniswap-guide',
      title: 'Uniswap Trading Guide',
      description: 'Learn how to trade tokens on Uniswap safely and efficiently',
      category: 'DeFi Protocol',
      riskLevel: 'Medium',
      isPremium: true,
      content: {
        overview: 'Uniswap is a decentralized exchange that allows you to trade cryptocurrencies directly from your wallet without intermediaries.',
        steps: [
          'Connect your wallet to Uniswap (app.uniswap.org)',
          'Ensure you have ETH for gas fees',
          'Select the tokens you want to swap',
          'Review the transaction details and slippage',
          'Confirm the transaction in your wallet'
        ],
        recommendations: [
          'Start with small amounts to test the process',
          'Check token contracts to avoid scams',
          'Set appropriate slippage tolerance (0.5-3%)',
          'Monitor gas fees and trade during low congestion'
        ],
        risks: [
          'High gas fees during network congestion',
          'Slippage causing worse prices than expected',
          'Fake tokens with similar names',
          'MEV (Maximum Extractable Value) attacks'
        ]
      }
    },
    {
      id: 'yield-farming-aave',
      title: 'Yield Farming on AAVE',
      description: 'Comprehensive guide to earning yield on AAVE protocol',
      category: 'Yield Farming',
      riskLevel: 'Medium',
      isPremium: true,
      content: {
        overview: 'AAVE is a leading DeFi lending protocol where you can earn interest by supplying cryptocurrencies or borrow against your deposits.',
        steps: [
          'Visit the AAVE app and connect your wallet',
          'Choose assets to supply for lending',
          'Approve token spending (one-time transaction)',
          'Supply your tokens to start earning interest',
          'Monitor your positions and health factor'
        ],
        recommendations: [
          'Understand liquidation risks before borrowing',
          'Diversify across multiple assets',
          'Keep health factor above 2.0 for safety margin',
          'Monitor interest rates and market conditions'
        ],
        risks: [
          'Smart contract vulnerabilities',
          'Liquidation risk when borrowing',
          'Interest rate fluctuations',
          'Protocol governance changes'
        ]
      }
    }
  ];

  const handleGuideClick = (guide) => {
    if (guide.isPremium && !hasPaidAccess(guide.id)) {
      if (!isConnected) {
        alert('Please connect your wallet to access premium content.');
        return;
      }
      setSelectedGuide(guide);
      setShowPaywall(true);
    } else {
      setSelectedGuide(guide);
    }
  };

  const handlePaymentSuccess = () => {
    setShowPaywall(false);
  };

  const getRiskBadge = (riskLevel) => {
    const colors = {
      Low: { bg: '#d1fae5', color: '#065f46' },
      Medium: { bg: '#fef3c7', color: '#92400e' },
      High: { bg: '#fee2e2', color: '#991b1b' }
    };
    
    return (
      <span 
        style={{
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600',
          backgroundColor: colors[riskLevel].bg,
          color: colors[riskLevel].color
        }}
      >
        {riskLevel} Risk
      </span>
    );
  };

  if (selectedGuide) {
    return (
      <div style={{ padding: '40px 0', minHeight: '100vh', background: 'white' }}>
        <div className="container">
          <button 
            className="btn btn-secondary" 
            onClick={() => setSelectedGuide(null)}
            style={{ marginBottom: '24px' }}
          >
            ← Back to Guides
          </button>
          
          <div className="card">
            <div style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '24px', marginBottom: '32px' }}>
              <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '16px', color: '#1f2937' }}>
                {selectedGuide.title}
              </h1>
              
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
                <span style={{ 
                  padding: '4px 12px', 
                  backgroundColor: '#f3f4f6', 
                  borderRadius: '20px', 
                  fontSize: '14px', 
                  fontWeight: '500' 
                }}>
                  {selectedGuide.category}
                </span>
                {getRiskBadge(selectedGuide.riskLevel)}
                {selectedGuide.isPremium && (
                  <span className="premium-badge">PREMIUM</span>
                )}
              </div>
              
              <p style={{ fontSize: '16px', color: '#6b7280' }}>
                {selectedGuide.content.overview}
              </p>
            </div>
            
            <div className="lesson-content">
              <h2>Step-by-Step Instructions</h2>
              <ol style={{ paddingLeft: '20px', marginBottom: '24px' }}>
                {selectedGuide.content.steps.map((step, index) => (
                  <li key={index} style={{ marginBottom: '8px', color: '#4b5563' }}>
                    {step}
                  </li>
                ))}
              </ol>
              
              <h2>💡 Best Practices</h2>
              <ul style={{ paddingLeft: '20px', marginBottom: '24px' }}>
                {selectedGuide.content.recommendations.map((rec, index) => (
                  <li key={index} style={{ marginBottom: '8px', color: '#4b5563' }}>
                    {rec}
                  </li>
                ))}
              </ul>
              
              <h2>⚠️ Risk Considerations</h2>
              <ul style={{ paddingLeft: '20px' }}>
                {selectedGuide.content.risks.map((risk, index) => (
                  <li key={index} style={{ marginBottom: '8px', color: '#dc2626' }}>
                    {risk}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {showPaywall && (
          <PaywallOverlay
            contentId={selectedGuide.id}
            onClose={() => setShowPaywall(false)}
            onPaymentSuccess={handlePaymentSuccess}
            price="$3"
          />
        )}
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 0', minHeight: '100vh', background: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1 className="section-title">DeFi Project Guides</h1>
          <p style={{ fontSize: '18px', color: '#6b7280' }}>
            Curated guides for top DeFi protocols with risk assessments and step-by-step instructions
          </p>
        </div>

        <div className="grid grid-cols-2">
          {guides.map((guide) => (
            <div 
              key={guide.id}
              className="card"
              style={{ cursor: 'pointer', position: 'relative' }}
              onClick={() => handleGuideClick(guide)}
            >
              {guide.isPremium && !hasPaidAccess(guide.id) && (
                <div style={{ position: 'absolute', top: '16px', right: '16px' }}>
                  <span className="premium-badge">PREMIUM</span>
                </div>
              )}
              
              <div className="feature-icon" style={{ marginBottom: '16px' }}>
                {guide.category === 'Wallet Setup' ? <Shield size={24} /> : <TrendingUp size={24} />}
              </div>
              
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px', color: '#1f2937' }}>
                {guide.title}
              </h3>
              
              <p style={{ color: '#6b7280', marginBottom: '16px', lineHeight: '1.5' }}>
                {guide.description}
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ 
                  padding: '4px 12px', 
                  backgroundColor: '#f3f4f6', 
                  borderRadius: '20px', 
                  fontSize: '12px', 
                  fontWeight: '500' 
                }}>
                  {guide.category}
                </span>
                {getRiskBadge(guide.riskLevel)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GuidesPage;
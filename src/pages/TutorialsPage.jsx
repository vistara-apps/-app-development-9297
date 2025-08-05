import React, { useState } from 'react';
import { PlayCircle, CheckCircle, Clock, Award } from 'lucide-react';
import PaywallOverlay from '../components/PaywallOverlay';
import { useUser } from '../context/UserContext';

function TutorialsPage() {
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [showPaywall, setShowPaywall] = useState(false);
  const { hasPaidAccess, isConnected } = useUser();

  const tutorials = [
    {
      id: 'first-swap',
      title: 'Your First Token Swap',
      description: 'Learn how to swap tokens on a decentralized exchange safely',
      estimatedTime: '20 min',
      isPremium: false,
      steps: [
        {
          title: 'Connect Your Wallet',
          content: 'First, connect your MetaMask or other Web3 wallet to the decentralized exchange.',
          tips: ['Make sure you have some ETH for gas fees', 'Only connect to official websites']
        },
        {
          title: 'Select Tokens to Swap',
          content: 'Choose the token you want to swap from and the token you want to receive.',
          tips: ['Double-check token contracts', 'Be aware of price impact for large trades']
        },
        {
          title: 'Set Slippage Tolerance',
          content: 'Configure how much price movement you\'re willing to accept.',
          tips: ['0.5% for stable coins', '1-3% for most tokens', 'Higher slippage for volatile tokens']
        },
        {
          title: 'Review and Confirm',
          content: 'Review all transaction details before confirming the swap.',
          tips: ['Check the exchange rate', 'Verify gas fees', 'Ensure you have enough balance']
        },
        {
          title: 'Monitor Transaction',
          content: 'Wait for the transaction to be confirmed on the blockchain.',
          tips: ['Check transaction status on Etherscan', 'Don\'t panic if it takes time during high congestion']
        }
      ]
    },
    {
      id: 'liquidity-provision',
      title: 'Providing Liquidity',
      description: 'Learn how to provide liquidity to earn fees and rewards',
      estimatedTime: '35 min',
      isPremium: true,
      steps: [
        {
          title: 'Understand Liquidity Pools',
          content: 'Learn what liquidity pools are and how they work in DeFi.',
          tips: ['Pools contain two tokens in specific ratios', 'LPs earn trading fees', 'Understand impermanent loss']
        },
        {
          title: 'Choose a Pool',
          content: 'Select a suitable liquidity pool based on your risk tolerance.',
          tips: ['Higher APY often means higher risk', 'Consider pool composition', 'Check historical performance']
        },
        {
          title: 'Add Liquidity',
          content: 'Deposit your tokens into the selected liquidity pool.',
          tips: ['You need both tokens in the pair', 'Approve token spending first', 'Start with smaller amounts']
        },
        {
          title: 'Monitor Your Position',
          content: 'Track your liquidity position and earnings over time.',
          tips: ['Check for impermanent loss', 'Monitor pool health', 'Consider rebalancing periodically']
        }
      ]
    },
    {
      id: 'yield-staking',
      title: 'Staking for Yield',
      description: 'Step-by-step guide to staking tokens for passive income',
      estimatedTime: '25 min',
      isPremium: true,
      steps: [
        {
          title: 'Research Staking Options',
          content: 'Understand different staking mechanisms and their risks.',
          tips: ['Native staking vs liquid staking', 'Lock-up periods', 'Slashing risks']
        },
        {
          title: 'Choose Staking Platform',
          content: 'Select a reputable staking platform or validator.',
          tips: ['Check platform security', 'Compare staking rewards', 'Read terms and conditions']
        },
        {
          title: 'Stake Your Tokens',
          content: 'Deposit your tokens into the staking contract.',
          tips: ['Understand unbonding periods', 'Keep some tokens liquid', 'Monitor validator performance']
        },
        {
          title: 'Claim Rewards',
          content: 'Regularly claim your staking rewards or compound them.',
          tips: ['Factor in gas costs', 'Consider auto-compounding', 'Track for tax purposes']
        }
      ]
    }
  ];

  const handleTutorialClick = (tutorial) => {
    if (tutorial.isPremium && !hasPaidAccess(tutorial.id)) {
      if (!isConnected) {
        alert('Please connect your wallet to access premium content.');
        return;
      }
      setSelectedTutorial(tutorial);
      setShowPaywall(true);
    } else {
      setSelectedTutorial(tutorial);
      setCurrentStep(0);
      setCompletedSteps(new Set());
    }
  };

  const handleStepComplete = (stepIndex) => {
    setCompletedSteps(prev => new Set([...prev, stepIndex]));
    if (stepIndex < selectedTutorial.steps.length - 1) {
      setCurrentStep(stepIndex + 1);
    }
  };

  const handlePaymentSuccess = () => {
    setShowPaywall(false);
    setCurrentStep(0);
    setCompletedSteps(new Set());
  };

  const progress = selectedTutorial ? (completedSteps.size / selectedTutorial.steps.length) * 100 : 0;

  if (selectedTutorial) {
    const isCompleted = completedSteps.size === selectedTutorial.steps.length;

    return (
      <div style={{ padding: '40px 0', minHeight: '100vh', background: 'white' }}>
        <div className="container">
          <button 
            className="btn btn-secondary" 
            onClick={() => setSelectedTutorial(null)}
            style={{ marginBottom: '24px' }}
          >
            ← Back to Tutorials
          </button>
          
          <div className="card">
            <div style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '24px', marginBottom: '32px' }}>
              <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '16px', color: '#1f2937' }}>
                {selectedTutorial.title}
              </h1>
              
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Clock size={16} />
                  <span>{selectedTutorial.estimatedTime}</span>
                </div>
                {selectedTutorial.isPremium && (
                  <span className="premium-badge">PREMIUM</span>
                )}
                {isCompleted && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981' }}>
                    <Award size={16} />
                    <span>Completed!</span>
                  </div>
                )}
              </div>
              
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
                {completedSteps.size} of {selectedTutorial.steps.length} steps completed
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '32px' }}>
              {/* Steps Navigation */}
              <div style={{ flex: '0 0 200px' }}>
                <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Steps</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedTutorial.steps.map((step, index) => (
                    <div 
                      key={index}
                      style={{
                        padding: '12px',
                        borderRadius: '8px',
                        border: `2px solid ${
                          currentStep === index ? '#667eea' : 
                          completedSteps.has(index) ? '#10b981' : '#e5e7eb'
                        }`,
                        backgroundColor: currentStep === index ? '#f0f4ff' : 'white',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onClick={() => setCurrentStep(index)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {completedSteps.has(index) ? (
                          <CheckCircle size={20} color="#10b981" />
                        ) : (
                          <div style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            border: `2px solid ${currentStep === index ? '#667eea' : '#e5e7eb'}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '12px',
                            fontWeight: '600',
                            color: currentStep === index ? '#667eea' : '#9ca3af'
                          }}>
                            {index + 1}
                          </div>
                        )}
                        <span style={{
                          fontSize: '14px',
                          fontWeight: '500',
                          color: currentStep === index ? '#667eea' : '#4b5563'
                        }}>
                          {step.title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Step Content */}
              <div style={{ flex: 1 }}>
                {!isCompleted ? (
                  <div>
                    <h2 style={{ marginBottom: '16px', color: '#1f2937' }}>
                      Step {currentStep + 1}: {selectedTutorial.steps[currentStep].title}
                    </h2>
                    
                    <p style={{ marginBottom: '24px', color: '#4b5563', lineHeight: '1.6' }}>
                      {selectedTutorial.steps[currentStep].content}
                    </p>
                    
                    <div style={{ marginBottom: '24px' }}>
                      <h4 style={{ marginBottom: '12px', color: '#1f2937' }}>💡 Tips:</h4>
                      <ul style={{ paddingLeft: '20px' }}>
                        {selectedTutorial.steps[currentStep].tips.map((tip, index) => (
                          <li key={index} style={{ marginBottom: '8px', color: '#4b5563' }}>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <button 
                      className="btn btn-success"
                      onClick={() => handleStepComplete(currentStep)}
                      disabled={completedSteps.has(currentStep)}
                    >
                      {completedSteps.has(currentStep) ? 'Completed' : 'Mark as Complete'}
                    </button>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '40px' }}>
                    <Award size={64} color="#10b981" style={{ margin: '0 auto 24px' }} />
                    <h2 style={{ marginBottom: '16px', color: '#1f2937' }}>
                      Congratulations! 🎉
                    </h2>
                    <p style={{ marginBottom: '24px', color: '#4b5563' }}>
                      You've successfully completed the "{selectedTutorial.title}" tutorial. 
                      You're now ready to apply what you've learned in the real world!
                    </p>
                    <button 
                      className="btn btn-primary"
                      onClick={() => setSelectedTutorial(null)}
                    >
                      Explore More Tutorials
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {showPaywall && (
          <PaywallOverlay
            contentId={selectedTutorial.id}
            onClose={() => setShowPaywall(false)}
            onPaymentSuccess={handlePaymentSuccess}
            price="$4"
          />
        )}
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 0', minHeight: '100vh', background: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1 className="section-title">Interactive Tutorials</h1>
          <p style={{ fontSize: '18px', color: '#6b7280' }}>
            Step-by-step interactive guides to master DeFi activities safely
          </p>
        </div>

        <div className="grid grid-cols-3">
          {tutorials.map((tutorial) => (
            <div 
              key={tutorial.id}
              className="card"
              style={{ cursor: 'pointer', position: 'relative' }}
              onClick={() => handleTutorialClick(tutorial)}
            >
              {tutorial.isPremium && !hasPaidAccess(tutorial.id) && (
                <div style={{ position: 'absolute', top: '16px', right: '16px' }}>
                  <span className="premium-badge">PREMIUM</span>
                </div>
              )}
              
              <div className="feature-icon" style={{ marginBottom: '16px' }}>
                <PlayCircle size={24} />
              </div>
              
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px', color: '#1f2937' }}>
                {tutorial.title}
              </h3>
              
              <p style={{ color: '#6b7280', marginBottom: '16px', lineHeight: '1.5' }}>
                {tutorial.description}
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b7280' }}>
                  <Clock size={16} />
                  <span>{tutorial.estimatedTime}</span>
                </div>
                <span style={{ 
                  padding: '4px 12px', 
                  backgroundColor: '#f3f4f6', 
                  borderRadius: '20px', 
                  fontSize: '12px', 
                  fontWeight: '500' 
                }}>
                  {tutorial.steps.length} Steps
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TutorialsPage;
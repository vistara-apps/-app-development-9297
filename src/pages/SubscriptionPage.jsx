import React from 'react';
import { Check, Star, Zap } from 'lucide-react';
import { useUser } from '../context/UserContext';

function SubscriptionPage() {
  const { subscriptionTier, upgradeSubscription, isConnected } = useUser();

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Get started with basic crypto education',
      features: [
        'Access to basic lessons',
        'Wallet setup guides',
        'Community support',
        'Limited content library'
      ],
      buttonText: 'Current Plan',
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$19',
      period: 'month',
      description: 'Unlock all content and advanced features',
      features: [
        'All lessons and tutorials',
        'Advanced DeFi guides',
        'Interactive walkthroughs',
        'Risk assessment tools',
        'Priority support',
        'Early access to new content',
        'Personalized content generation',
        'Portfolio tracking tools'
      ],
      buttonText: 'Upgrade Now',
      popular: true
    }
  ];

  const handleSubscribe = async (planId) => {
    if (!isConnected) {
      alert('Please connect your wallet first.');
      return;
    }

    if (planId === 'premium') {
      // In a real app, integrate with Stripe or other payment processor
      // For demo purposes, we'll simulate the upgrade
      const confirmed = window.confirm(
        'This would normally redirect to a payment processor. Simulate upgrade?'
      );
      
      if (confirmed) {
        upgradeSubscription('premium');
        alert('Successfully upgraded to Premium! 🎉');
      }
    }
  };

  return (
    <div style={{ padding: '80px 0', minHeight: '100vh', background: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <h1 className="section-title">Choose Your Plan</h1>
          <p style={{ fontSize: '18px', color: '#6b7280', maxWidth: '600px', margin: '0 auto' }}>
            Start your DeFi journey with our free plan or unlock everything with Premium access
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '32px',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className="card"
              style={{
                position: 'relative',
                padding: '48px 32px',
                textAlign: 'center',
                border: plan.popular ? '3px solid #667eea' : '1px solid #e5e7eb',
                transform: plan.popular ? 'scale(1.05)' : 'none'
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  padding: '8px 24px',
                  borderRadius: '24px',
                  fontSize: '14px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Star size={16} />
                  Most Popular
                </div>
              )}

              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px', color: '#1f2937' }}>
                  {plan.name}
                </h3>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '48px', fontWeight: '700', color: '#1f2937' }}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span style={{ fontSize: '18px', color: '#6b7280' }}>
                      /{plan.period}
                    </span>
                  )}
                </div>
                <p style={{ color: '#6b7280', fontSize: '16px' }}>
                  {plan.description}
                </p>
              </div>

              <ul style={{ 
                listStyle: 'none', 
                padding: 0, 
                marginBottom: '32px',
                textAlign: 'left'
              }}>
                {plan.features.map((feature, index) => (
                  <li key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px', 
                    marginBottom: '12px',
                    color: '#4b5563'
                  }}>
                    <Check size={20} color="#10b981" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`btn ${
                  subscriptionTier === plan.id 
                    ? 'btn-secondary' 
                    : plan.popular 
                      ? 'btn-primary' 
                      : 'btn-secondary'
                }`}
                onClick={() => handleSubscribe(plan.id)}
                disabled={subscriptionTier === plan.id}
                style={{ width: '100%', padding: '16px' }}
              >
                {subscriptionTier === plan.id ? (
                  <span>Current Plan</span>
                ) : (
                  <>
                    {plan.popular && <Zap size={16} />}
                    {plan.buttonText}
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div style={{ marginTop: '80px' }}>
          <h2 style={{ textAlign: 'center', fontSize: '32px', fontWeight: '700', marginBottom: '48px', color: '#1f2937' }}>
            Frequently Asked Questions
          </h2>
          
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="card" style={{ marginBottom: '16px' }}>
              <h4 style={{ marginBottom: '8px', color: '#1f2937' }}>
                What's included in the free plan?
              </h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                The free plan gives you access to basic crypto lessons, wallet setup guides, and community support. 
                It's perfect for getting started with crypto basics.
              </p>
            </div>
            
            <div className="card" style={{ marginBottom: '16px' }}>
              <h4 style={{ marginBottom: '8px', color: '#1f2937' }}>
                Can I cancel my subscription anytime?
              </h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                Yes! You can cancel your premium subscription at any time. You'll retain access to premium content 
                until the end of your billing period.
              </p>
            </div>
            
            <div className="card" style={{ marginBottom: '16px' }}>
              <h4 style={{ marginBottom: '8px', color: '#1f2937' }}>
                Is my crypto wallet information safe?
              </h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                Absolutely. We only use your wallet for authentication and payments. We never store your private keys 
                or have access to your funds. Your wallet connection is completely secure.
              </p>
            </div>
            
            <div className="card">
              <h4 style={{ marginBottom: '8px', color: '#1f2937' }}>
                What payment methods do you accept?
              </h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                We accept cryptocurrency payments through your connected wallet. This includes ETH and other 
                supported tokens on various networks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubscriptionPage;
import React, { useState } from 'react';
import { Lock, CreditCard } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useUser } from '../context/UserContext';

function PaywallOverlay({ onClose, onPaymentSuccess, contentId, price = "$2" }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession } = usePaymentContext();
  const { addPaidContent } = useUser();

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      await createSession(price);
      addPaidContent(contentId);
      onPaymentSuccess();
      onClose();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="paywall-overlay" onClick={onClose}>
      <div className="paywall-card" onClick={(e) => e.stopPropagation()}>
        <div className="premium-badge">PREMIUM CONTENT</div>
        
        <Lock size={48} style={{ margin: '16px auto', color: '#6b7280' }} />
        
        <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>
          Unlock This Content
        </h3>
        
        <p style={{ marginBottom: '24px', color: '#6b7280' }}>
          This premium content is available for {price}. 
          Connect your wallet and make a payment to access it instantly.
        </p>
        
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button 
            className="btn btn-secondary" 
            onClick={onClose}
            disabled={isProcessing}
          >
            Cancel
          </button>
          
          <button 
            className="btn btn-primary" 
            onClick={handlePayment}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <div className="loading" />
                Processing...
              </>
            ) : (
              <>
                <CreditCard size={16} />
                Pay {price}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaywallOverlay;
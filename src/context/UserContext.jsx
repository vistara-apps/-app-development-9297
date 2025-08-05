import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const { address, isConnected } = useAccount();
  const [subscriptionTier, setSubscriptionTier] = useState('free');
  const [paidContent, setPaidContent] = useState(new Set());

  useEffect(() => {
    if (isConnected && address) {
      // In a real app, fetch user data from backend
      const savedTier = localStorage.getItem(`subscription_${address}`);
      const savedPaid = localStorage.getItem(`paid_content_${address}`);
      
      if (savedTier) {
        setSubscriptionTier(savedTier);
      }
      if (savedPaid) {
        setPaidContent(new Set(JSON.parse(savedPaid)));
      }
    }
  }, [address, isConnected]);

  const upgradeSubscription = (tier) => {
    setSubscriptionTier(tier);
    if (address) {
      localStorage.setItem(`subscription_${address}`, tier);
    }
  };

  const addPaidContent = (contentId) => {
    setPaidContent(prev => {
      const newSet = new Set([...prev, contentId]);
      if (address) {
        localStorage.setItem(`paid_content_${address}`, JSON.stringify([...newSet]));
      }
      return newSet;
    });
  };

  const hasPaidAccess = (contentId) => {
    return subscriptionTier === 'premium' || paidContent.has(contentId);
  };

  return (
    <UserContext.Provider value={{
      address,
      isConnected,
      subscriptionTier,
      upgradeSubscription,
      addPaidContent,
      hasPaidAccess,
    }}>
      {children}
    </UserContext.Provider>
  );
};
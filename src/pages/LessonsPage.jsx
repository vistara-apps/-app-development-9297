import React, { useState, useEffect } from 'react';
import { Clock, BookOpen, Star } from 'lucide-react';
import PaywallOverlay from '../components/PaywallOverlay';
import { useUser } from '../context/UserContext';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

function LessonsPage() {
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [lessonContent, setLessonContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const { hasPaidAccess, isConnected } = useUser();

  const lessons = [
    {
      id: 'crypto-basics',
      title: 'Cryptocurrency Basics',
      description: 'Understanding what cryptocurrency is and how it works',
      duration: '15 min',
      difficulty: 'beginner',
      isPremium: false
    },
    {
      id: 'blockchain-101',
      title: 'Blockchain Technology 101',
      description: 'Deep dive into blockchain technology and its applications',
      duration: '25 min',
      difficulty: 'beginner',
      isPremium: true
    },
    {
      id: 'wallet-security',
      title: 'Wallet Security Best Practices',
      description: 'How to keep your crypto assets safe and secure',
      duration: '20 min',
      difficulty: 'intermediate',
      isPremium: true
    },
    {
      id: 'defi-introduction',
      title: 'Introduction to DeFi',
      description: 'Understanding decentralized finance and its benefits',
      duration: '30 min',
      difficulty: 'intermediate',
      isPremium: false
    },
    {
      id: 'yield-farming',
      title: 'Yield Farming and Liquidity Mining',
      description: 'Advanced strategies for earning in DeFi protocols',
      duration: '40 min',
      difficulty: 'advanced',
      isPremium: true
    }
  ];

  const generateLessonContent = async (lessonId, lessonTitle) => {
    setIsGenerating(true);
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are an expert crypto and DeFi educator. Create comprehensive, beginner-friendly lesson content that is engaging and educational."
          },
          {
            role: "user",
            content: `Create a detailed lesson about "${lessonTitle}". Include:
            1. Introduction and overview
            2. Key concepts and definitions
            3. Main benefits and use cases
            4. Important considerations and risks
            5. Step-by-step guidance where applicable
            6. Summary and next steps
            
            Make it educational, engaging, and suitable for beginners while being comprehensive.`
          }
        ],
        max_tokens: 2000,
        temperature: 0.7
      });

      setLessonContent(response.choices[0].message.content);
    } catch (error) {
      console.error('Error generating content:', error);
      setLessonContent(getDefaultContent(lessonId));
    } finally {
      setIsGenerating(false);
    }
  };

  const getDefaultContent = (lessonId) => {
    const defaultContent = {
      'crypto-basics': `
        <h2>Understanding Cryptocurrency</h2>
        <p>Cryptocurrency is a digital or virtual currency that uses cryptography for security and operates independently of traditional banking systems.</p>
        
        <h3>Key Features</h3>
        <ul>
          <li><strong>Decentralization:</strong> No central authority controls the currency</li>
          <li><strong>Transparency:</strong> All transactions are recorded on a public ledger</li>
          <li><strong>Security:</strong> Cryptographic protection against fraud</li>
          <li><strong>Global Access:</strong> Available 24/7 worldwide</li>
        </ul>
        
        <h3>Popular Cryptocurrencies</h3>
        <ul>
          <li><strong>Bitcoin (BTC):</strong> The first and most well-known cryptocurrency</li>
          <li><strong>Ethereum (ETH):</strong> Platform for smart contracts and DApps</li>
          <li><strong>Stablecoins:</strong> Cryptocurrencies pegged to stable assets like USD</li>
        </ul>
        
        <h3>Getting Started</h3>
        <p>To begin your crypto journey:</p>
        <ul>
          <li>Choose a reputable exchange or wallet</li>
          <li>Verify your identity (KYC process)</li>
          <li>Start with small amounts</li>
          <li>Learn about security best practices</li>
        </ul>
      `,
      'defi-introduction': `
        <h2>What is DeFi?</h2>
        <p>Decentralized Finance (DeFi) refers to a new financial system built on blockchain technology that aims to recreate traditional financial services in a decentralized manner.</p>
        
        <h3>Core Principles</h3>
        <ul>
          <li><strong>Permissionless:</strong> Anyone can participate without approval</li>
          <li><strong>Transparent:</strong> All code and transactions are public</li>
          <li><strong>Composable:</strong> Different protocols can work together</li>
          <li><strong>Global:</strong> Accessible to anyone with an internet connection</li>
        </ul>
        
        <h3>Popular DeFi Services</h3>
        <ul>
          <li><strong>Lending & Borrowing:</strong> Earn interest or get loans without banks</li>
          <li><strong>Decentralized Exchanges:</strong> Trade tokens directly with others</li>
          <li><strong>Yield Farming:</strong> Earn rewards by providing liquidity</li>
          <li><strong>Staking:</strong> Lock tokens to secure networks and earn rewards</li>
        </ul>
        
        <h3>Risks to Consider</h3>
        <ul>
          <li>Smart contract vulnerabilities</li>
          <li>High volatility and market risks</li>
          <li>Regulatory uncertainty</li>
          <li>Technical complexity</li>
        </ul>
      `
    };
    return defaultContent[lessonId] || '<p>Content coming soon...</p>';
  };

  const handleLessonClick = (lesson) => {
    if (lesson.isPremium && !hasPaidAccess(lesson.id)) {
      if (!isConnected) {
        alert('Please connect your wallet to access premium content.');
        return;
      }
      setSelectedLesson(lesson);
      setShowPaywall(true);
    } else {
      setSelectedLesson(lesson);
      generateLessonContent(lesson.id, lesson.title);
    }
  };

  const handlePaymentSuccess = () => {
    generateLessonContent(selectedLesson.id, selectedLesson.title);
  };

  const getDifficultyBadge = (difficulty) => {
    return (
      <span className={`difficulty-badge difficulty-${difficulty}`}>
        {difficulty}
      </span>
    );
  };

  if (selectedLesson) {
    return (
      <div style={{ padding: '40px 0', minHeight: '100vh', background: 'white' }}>
        <div className="container">
          <button 
            className="btn btn-secondary" 
            onClick={() => setSelectedLesson(null)}
            style={{ marginBottom: '24px' }}
          >
            ← Back to Lessons
          </button>
          
          <div className="card">
            <div style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '24px', marginBottom: '24px' }}>
              <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '16px', color: '#1f2937' }}>
                {selectedLesson.title}
              </h1>
              
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Clock size={16} />
                  <span>{selectedLesson.duration}</span>
                </div>
                {getDifficultyBadge(selectedLesson.difficulty)}
                {selectedLesson.isPremium && (
                  <span className="premium-badge">PREMIUM</span>
                )}
              </div>
            </div>
            
            {isGenerating ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <div className="loading" style={{ margin: '0 auto 16px' }} />
                <p>Generating personalized content...</p>
              </div>
            ) : (
              <div 
                className="lesson-content" 
                dangerouslySetInnerHTML={{ __html: lessonContent || getDefaultContent(selectedLesson.id) }}
              />
            )}
          </div>
        </div>

        {showPaywall && (
          <PaywallOverlay
            contentId={selectedLesson.id}
            onClose={() => setShowPaywall(false)}
            onPaymentSuccess={handlePaymentSuccess}
            price="$5"
          />
        )}
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 0', minHeight: '100vh', background: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1 className="section-title">Crypto 101 Lessons</h1>
          <p style={{ fontSize: '18px', color: '#6b7280' }}>
            Master cryptocurrency and blockchain fundamentals with our comprehensive lesson library
          </p>
        </div>

        <div className="grid grid-cols-2">
          {lessons.map((lesson) => (
            <div 
              key={lesson.id}
              className="card"
              style={{ cursor: 'pointer', position: 'relative' }}
              onClick={() => handleLessonClick(lesson)}
            >
              {lesson.isPremium && !hasPaidAccess(lesson.id) && (
                <div style={{ position: 'absolute', top: '16px', right: '16px' }}>
                  <span className="premium-badge">PREMIUM</span>
                </div>
              )}
              
              <div className="feature-icon" style={{ marginBottom: '16px' }}>
                <BookOpen size={24} />
              </div>
              
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px', color: '#1f2937' }}>
                {lesson.title}
              </h3>
              
              <p style={{ color: '#6b7280', marginBottom: '16px', lineHeight: '1.5' }}>
                {lesson.description}
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b7280' }}>
                  <Clock size={16} />
                  <span>{lesson.duration}</span>
                </div>
                {getDifficultyBadge(lesson.difficulty)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LessonsPage;
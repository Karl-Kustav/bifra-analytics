import React, { useState, useEffect } from 'react';

// Password Gate Component
function PasswordGate({ children }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Beta testers - ADD NEW USERS HERE
  const BETA_USERS = {
    'demo@bifra.ai': 'demo123',
    'test@bifra.ai': 'test123',
    // Add more users as needed:
    // 'newemail@example.com': 'password123',
  };

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (BETA_USERS[email.toLowerCase()] && BETA_USERS[email.toLowerCase()] === password) {
      setAuthenticated(true);
      sessionStorage.setItem('bifra_user', email);
      sessionStorage.setItem('bifra_auth_time', Date.now().toString());
    } else {
      setError('Invalid email or password');
      setPassword('');
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setEmail('');
    setPassword('');
    sessionStorage.removeItem('bifra_user');
    sessionStorage.removeItem('bifra_auth_time');
  };

  // Check if already authenticated
  useEffect(() => {
    const savedUser = sessionStorage.getItem('bifra_user');
    const authTime = sessionStorage.getItem('bifra_auth_time');
    
    // Session expires after 24 hours
    if (savedUser && authTime && BETA_USERS[savedUser]) {
      const hoursSinceAuth = (Date.now() - parseInt(authTime)) / (1000 * 60 * 60);
      if (hoursSinceAuth < 24) {
        setAuthenticated(true);
        setEmail(savedUser);
      } else {
        handleLogout();
      }
    }
  }, []);

  if (authenticated) {
    return (
      <div>
        {/* Logout button in top-right corner */}
        <div style={{
          position: 'fixed',
          top: '16px',
          right: '16px',
          zIndex: 9999
        }}>
          <button
            onClick={handleLogout}
            style={{
              padding: '8px 16px',
              background: '#78716c',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '500',
              borderRadius: '4px'
            }}
          >
            Logout ({email})
          </button>
        </div>
        {children}
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f5f5f4',
      fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '48px',
        border: '1px solid #e7e5e4',
        maxWidth: '400px',
        width: '90%',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        {/* Logo/Brand */}
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <div style={{
            fontSize: '40px',
            fontWeight: '600',
            marginBottom: '8px',
            color: '#1c1917',
            letterSpacing: '-0.02em'
          }}>
            Bifra
          </div>
          <div style={{
            display: 'inline-block',
            padding: '4px 12px',
            background: '#f5f5f4',
            color: '#78716c',
            fontSize: '12px',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Private Beta
          </div>
        </div>

        <p style={{
          color: '#57534e',
          marginBottom: '32px',
          fontSize: '14px',
          textAlign: 'center',
          lineHeight: '1.6'
        }}>
          Welcome to Bifra beta testing.<br/>
          Enter your credentials to continue.
        </p>
        
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '12px',
              fontWeight: '500',
              color: '#44403c',
              marginBottom: '6px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="your@email.com"
              required
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #d6d3d1',
                fontSize: '14px',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#1c1917'}
              onBlur={(e) => e.target.style.borderColor = '#d6d3d1'}
            />
          </div>
          
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              fontSize: '12px',
              fontWeight: '500',
              color: '#44403c',
              marginBottom: '6px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="••••••••"
              required
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #d6d3d1',
                fontSize: '14px',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#1c1917'}
              onBlur={(e) => e.target.style.borderColor = '#d6d3d1'}
            />
          </div>
          
          {error && (
            <div style={{
              padding: '12px',
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#dc2626',
              fontSize: '13px',
              marginBottom: '16px',
              borderRadius: '4px'
            }}>
              {error}
            </div>
          )}
          
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              background: '#1c1917',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'background 0.2s',
              letterSpacing: '0.3px'
            }}
            onMouseOver={(e) => e.target.style.background = '#292524'}
            onMouseOut={(e) => e.target.style.background = '#1c1917'}
          >
            Access Beta
          </button>
        </form>
        
        <div style={{
          marginTop: '32px',
          paddingTop: '24px',
          borderTop: '1px solid #e7e5e4',
          textAlign: 'center'
        }}>
          <p style={{
            fontSize: '12px',
            color: '#78716c',
            lineHeight: '1.6'
          }}>
            Don't have access?<br/>
            <a href="mailto:hello@bifra.ai" style={{ color: '#1c1917', textDecoration: 'none', fontWeight: '500' }}>
              Request beta invite →
            </a>
          </p>
        </div>

        {/* Demo credentials hint */}
        <div style={{
          marginTop: '24px',
          padding: '12px',
          background: '#fafaf9',
          borderRadius: '4px',
          textAlign: 'center'
        }}>
          <p style={{
            fontSize: '11px',
            color: '#a8a29e',
            margin: 0
          }}>
            Demo: demo@bifra.ai / demo123
          </p>
        </div>
      </div>
    </div>
  );
}

// Your main Bifra app component would go here
// For now, placeholder:
function BifraApp() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#f5f5f4',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: '600', marginBottom: '16px' }}>
          Welcome to Bifra Beta! 🌉
        </h1>
        <p style={{ fontSize: '18px', color: '#57534e', marginBottom: '40px' }}>
          Your bridge to better investing starts here.
        </p>
        
        <div style={{
          background: 'white',
          border: '1px solid #e7e5e4',
          padding: '32px',
          marginBottom: '24px'
        }}>
          <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>
            🎯 What to Test
          </h2>
          <ul style={{ lineHeight: '2', color: '#44403c' }}>
            <li>Personalization onboarding (5 questions)</li>
            <li>AI-curated news feed</li>
            <li>Stock search with sentiment analysis</li>
            <li>Portfolio management</li>
            <li>Price alerts</li>
            <li>Investment thesis notes</li>
          </ul>
        </div>

        <div style={{
          background: 'white',
          border: '1px solid #e7e5e4',
          padding: '32px'
        }}>
          <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>
            📝 Give Feedback
          </h2>
          <p style={{ color: '#57534e', marginBottom: '16px' }}>
            We'd love to hear your thoughts! Email us at:
          </p>
          <a 
            href="mailto:feedback@bifra.ai"
            style={{
              display: 'inline-block',
              padding: '12px 24px',
              background: '#1c1917',
              color: 'white',
              textDecoration: 'none',
              fontWeight: '500'
            }}
          >
            Send Feedback
          </a>
        </div>

        {/* Replace this section with your actual Bifra app */}
        <div style={{
          marginTop: '40px',
          padding: '60px',
          background: 'white',
          border: '1px solid #e7e5e4',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '14px', color: '#a8a29e' }}>
            👇 Your full Bifra app will render here 👇<br/>
            Replace this BifraApp component with your actual app code
          </p>
        </div>
      </div>
    </div>
  );
}

// Main App with Password Gate
export default function App() {
  return (
    <PasswordGate>
      <BifraApp />
    </PasswordGate>
  );
}

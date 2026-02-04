# Bifra Beta Deployment Guide

## Deploy to vabaradikal.ee with Password Protection

### Method 1: Vercel (RECOMMENDED - 10 minutes)

#### Step 1: Prepare Your Code

1. Create a new folder on your computer: `bifra-beta`
2. Copy the Bifra app file (bifra.jsx or stocksense-complete.jsx) into it
3. Rename it to: `App.jsx`

#### Step 2: Create package.json

Create a file called `package.json` in the same folder:

```json
{
  "name": "bifra-beta",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "recharts": "^2.10.0",
    "lucide-react": "^0.292.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.0"
  }
}
```

#### Step 3: Create vite.config.js

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

#### Step 4: Create index.html

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Bifra - Beta</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

#### Step 5: Create src/main.jsx

Create a folder called `src` and inside it create `main.jsx`:

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '../App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

#### Step 6: Create src/index.css

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
}
```

#### Step 7: Deploy to Vercel

1. Go to https://vercel.com
2. Sign up with GitHub/Google/Email
3. Click "Add New Project"
4. Import your Git repository (or drag and drop your folder)
5. Vercel will auto-detect React and deploy

#### Step 8: Add Password Protection

**In Vercel Dashboard:**

1. Go to your project settings
2. Click "Environment Variables"
3. Add these variables:

```
ENABLE_PASSWORD_PROTECTION=true
PASSWORD=YourSecurePassword123
```

4. Create a new file in your project: `middleware.js`

```javascript
import { NextResponse } from 'next/server'

export function middleware(request) {
  const authHeader = request.headers.get('authorization')
  
  if (!authHeader || !isValidAuth(authHeader)) {
    return new NextResponse('Authentication required', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Bifra Beta"',
      },
    })
  }
}

function isValidAuth(authHeader) {
  const [type, credentials] = authHeader.split(' ')
  const [user, password] = Buffer.from(credentials, 'base64').toString().split(':')
  return password === process.env.PASSWORD
}

export const config = {
  matcher: '/(.*)',
}
```

5. Redeploy

#### Step 9: Connect Custom Domain

1. In Vercel dashboard → "Domains"
2. Add "vabaradikal.ee"
3. Copy the DNS settings Vercel provides
4. Go to your domain registrar (where you bought vabaradikal.ee)
5. Update DNS records:
   - Type: A Record
   - Name: @ 
   - Value: (Vercel IP - they'll give you this)
6. Wait 5-60 minutes for DNS to propagate

---

### Method 2: Simple Password Gate (EASIER - 5 minutes)

If you want something even simpler, just add password protection directly in your React app:

Create a new file: `PasswordGate.jsx`

```javascript
import React, { useState } from 'react';

export default function PasswordGate({ children }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const CORRECT_PASSWORD = 'BifraTestBeta2026'; // Change this!

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      setAuthenticated(true);
      // Store in session
      sessionStorage.setItem('bifra_auth', 'true');
    } else {
      setError('Incorrect password');
      setPassword('');
    }
  };

  // Check session on mount
  React.useEffect(() => {
    if (sessionStorage.getItem('bifra_auth') === 'true') {
      setAuthenticated(true);
    }
  }, []);

  if (authenticated) {
    return children;
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f5f5f4'
    }}>
      <div style={{
        background: 'white',
        padding: '48px',
        border: '1px solid #e7e5e4',
        maxWidth: '400px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '8px',
          color: '#1c1917'
        }}>
          Bifra Beta
        </h1>
        <p style={{
          color: '#78716c',
          marginBottom: '32px',
          fontSize: '14px'
        }}>
          Enter password to access beta
        </p>
        
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #d6d3d1',
              marginBottom: '16px',
              fontSize: '14px'
            }}
            autoFocus
          />
          
          {error && (
            <p style={{ color: '#dc2626', fontSize: '14px', marginBottom: '16px' }}>
              {error}
            </p>
          )}
          
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              background: '#1c1917',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            Access Beta
          </button>
        </form>
      </div>
    </div>
  );
}
```

Then wrap your main App:

```javascript
import PasswordGate from './PasswordGate';
import BifraApp from './bifra-app';

function App() {
  return (
    <PasswordGate>
      <BifraApp />
    </PasswordGate>
  );
}
```

---

## 🔐 USER MANAGEMENT FOR BETA TESTERS

### Option 1: Simple Password Sharing
- Use one password for all beta testers
- Easy to manage
- Just share: "Password is: BifraTestBeta2026"

### Option 2: Multiple User Accounts

Create `UserAuth.jsx`:

```javascript
import React, { useState } from 'react';

const BETA_USERS = {
  'user1@test.com': 'password123',
  'user2@test.com': 'password456',
  'investor@test.com': 'testpass789'
};

export default function UserAuth({ children }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (BETA_USERS[email] && BETA_USERS[email] === password) {
      setAuthenticated(true);
      sessionStorage.setItem('bifra_user', email);
    } else {
      setError('Invalid credentials');
    }
  };

  React.useEffect(() => {
    const savedUser = sessionStorage.getItem('bifra_user');
    if (savedUser && BETA_USERS[savedUser]) {
      setAuthenticated(true);
      setEmail(savedUser);
    }
  }, []);

  if (authenticated) {
    return children;
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f5f5f4'
    }}>
      <div style={{
        background: 'white',
        padding: '48px',
        border: '1px solid #e7e5e4',
        maxWidth: '400px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '8px'
        }}>
          Bifra Beta
        </h1>
        <p style={{
          color: '#78716c',
          marginBottom: '32px',
          fontSize: '14px'
        }}>
          Enter your beta tester credentials
        </p>
        
        <form onSubmit={handleLogin}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #d6d3d1',
              marginBottom: '12px',
              fontSize: '14px'
            }}
          />
          
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #d6d3d1',
              marginBottom: '16px',
              fontSize: '14px'
            }}
          />
          
          {error && (
            <p style={{ color: '#dc2626', fontSize: '14px', marginBottom: '16px' }}>
              {error}
            </p>
          )}
          
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              background: '#1c1917',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Sign In
          </button>
        </form>
        
        <p style={{
          marginTop: '24px',
          fontSize: '12px',
          color: '#78716c',
          textAlign: 'center'
        }}>
          Don't have access? Contact us for beta invite.
        </p>
      </div>
    </div>
  );
}
```

To add new users, just add them to the `BETA_USERS` object.

---

## 📧 BETA INVITE EMAIL TEMPLATE

```
Subject: You're Invited to Bifra Beta 🌉

Hi [Name],

You've been selected to test Bifra - the AI-powered investment app that bridges market chaos to clarity.

🔗 Access: https://vabaradikal.ee
🔐 Password: [BifraTestBeta2026]

What to test:
✅ Personalization onboarding (5 questions)
✅ AI news feed
✅ Stock search with sentiment analysis
✅ Portfolio management
✅ Price alerts

We'd love your feedback on:
- Is the onboarding clear?
- Does the news feed feel personalized?
- Is the design intuitive?
- Any bugs or issues?

Reply to this email with thoughts or use the feedback button in the app.

Thanks for helping us build something great!

Best,
[Your Name]
Bifra Team
```

---

## 🎯 QUICK START CHECKLIST

- [ ] Create project folder structure
- [ ] Add all necessary files (package.json, etc.)
- [ ] Choose password protection method
- [ ] Deploy to Vercel
- [ ] Connect vabaradikal.ee domain
- [ ] Test password protection
- [ ] Invite first beta users
- [ ] Set up feedback collection

---

## 🆘 TROUBLESHOOTING

**Issue:** Domain not working
**Fix:** DNS can take 24-48 hours. Use Vercel's temporary URL first.

**Issue:** Password gate not showing
**Fix:** Make sure PasswordGate wraps your entire app in main.jsx

**Issue:** App not loading
**Fix:** Check browser console (F12) for errors. Usually missing dependencies.

**Issue:** Can't deploy to Vercel
**Fix:** Make sure all files are in correct structure. Try uploading as ZIP.

---

## 📞 NEED HELP?

If you get stuck:
1. Check Vercel documentation
2. Make sure all files are in the right folders
3. Test locally first with `npm run dev`
4. Check browser console for errors

---

Ready to deploy! 🚀
```

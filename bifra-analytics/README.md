# Bifra Analytics - Deployment Instructions

## 🚀 Deploy to Vercel with Custom Domain (vabaradikal.ee)

### Step 1: Download These Files

You need all these files in a folder called `bifra-analytics`:

```
bifra-analytics/
├── package.json
├── vite.config.js
├── index.html
├── App.jsx
├── src/
│   ├── main.jsx
│   └── index.css
└── README.md (this file)
```

### Step 2: Create Vercel Account

1. Go to https://vercel.com
2. Click "Sign Up"
3. Sign up with GitHub, GitLab, or Email (GitHub recommended)
4. Complete registration

### Step 3: Deploy to Vercel

**Option A: Via GitHub (Recommended)**

1. Create a GitHub account if you don't have one
2. Create a new repository called `bifra-analytics`
3. Upload all your files to GitHub
4. In Vercel dashboard, click "Add New Project"
5. Click "Import Git Repository"
6. Select your `bifra-analytics` repo
7. Vercel will auto-detect settings - just click "Deploy"
8. Wait 2-3 minutes for deployment

**Option B: Direct Upload (Faster for testing)**

1. In Vercel dashboard, click "Add New Project"
2. Click "Browse" or drag & drop your `bifra-analytics` folder
3. Vercel will auto-detect React/Vite
4. Click "Deploy"
5. Wait 2-3 minutes

### Step 4: Connect vabaradikal.ee Domain

1. After deployment, go to your project in Vercel
2. Click "Settings" → "Domains"
3. Type `vabaradikal.ee` and click "Add"
4. Vercel will show you DNS settings

**DNS Configuration:**

You need to update your domain's DNS records. Go to where you registered vabaradikal.ee (your domain registrar):

**Add these DNS records:**

```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

```
Type: CNAME  
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

5. Save DNS changes
6. Wait 5-60 minutes for DNS to propagate
7. Your site will be live at https://vabaradikal.ee

### Step 5: Verify Deployment

1. Visit https://vabaradikal.ee
2. You should see the Bifra Analytics login screen
3. Test login with demo credentials:
   - Email: `demo@bifra.ai`
   - Password: `demo123`

### Step 6: Add Beta Testers

To add new beta testers:

1. Open `App.jsx` in your project
2. Find the `BETA_USERS` object (around line 10)
3. Add new users:

```javascript
const BETA_USERS = {
  'demo@bifra.ai': 'demo123',
  'test@bifra.ai': 'test123',
  'newtester@email.com': 'theirpassword',  // Add here
};
```

4. Save and redeploy:
   - If using GitHub: Commit and push changes (Vercel auto-deploys)
   - If direct upload: Re-upload folder to Vercel

### Step 7: Send Beta Invites

Email template for beta testers:

```
Subject: You're invited to Bifra Analytics Beta! 🌉

Hi [Name],

You've been selected to test Bifra Analytics - AI-powered stock analytics.

🔗 Access: https://vabaradikal.ee
📧 Email: [their@email.com]
🔐 Password: [theirpassword]

What to test:
✅ Personalization onboarding
✅ AI news feed
✅ Stock search & sentiment analysis
✅ Portfolio management
✅ Price alerts

Please reply with any feedback or issues!

Thanks,
[Your Name]
Bifra Analytics Team
```

---

## 🔧 Troubleshooting

### Domain not working?
- DNS can take up to 48 hours to propagate
- In the meantime, use the Vercel URL: `your-project.vercel.app`
- Check DNS settings are correct in your domain registrar

### Login not working?
- Check browser console (F12) for errors
- Make sure email/password match exactly
- Passwords are case-sensitive

### App not loading?
- Check Vercel deployment logs in dashboard
- Make sure all files are uploaded
- Verify package.json is correct

### Need to update the app?
- Edit files locally
- Re-upload to Vercel (or commit to GitHub)
- Vercel automatically rebuilds and deploys

---

## 📊 Managing Your Beta

### View Analytics
- Vercel dashboard shows visits, performance
- See how many users are accessing

### Update Content
- Edit App.jsx to change app features
- Redeploy to push changes live

### Monitor Feedback
- Have testers email you directly
- Or add a feedback form in the app

---

## 🎯 Next Steps After Beta

1. Collect feedback from testers
2. Fix bugs and improve UX
3. Get real domain (bifra.ai)
4. Launch publicly
5. Add payment integration

---

## 🆘 Need Help?

**Vercel Documentation:**
- https://vercel.com/docs
- https://vercel.com/docs/concepts/projects/domains

**Common Questions:**
- How to update app? → Re-upload files or push to GitHub
- How to add users? → Edit BETA_USERS in App.jsx
- Domain not working? → Wait for DNS (24-48 hours max)

---

**You're ready to launch! 🚀**

Good luck with your beta!

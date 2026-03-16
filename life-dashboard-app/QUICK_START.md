# 🚀 Quick Start Guide

## The Fastest Path to Your Live Dashboard

### Option A: GitHub Desktop (Easiest - No Command Line)

1. **Download GitHub Desktop**
   - Go to https://desktop.github.com
   - Download and install

2. **Create New Repository**
   - Open GitHub Desktop
   - File → New Repository
   - Name: `life-dashboard`
   - Make sure "Initialize with README" is UNCHECKED
   - Create it

3. **Add Files to Folder**
   - GitHub Desktop will show your local folder
   - Copy ALL files from this project into that folder:
     - package.json
     - vite.config.js
     - index.html
     - src/ (entire folder)
     - .gitignore
     - vercel.json
     - README.md

4. **Commit & Push**
   - GitHub Desktop should detect changes
   - Click "Commit to main"
   - Add message: "Initial commit"
   - Click "Push origin"

5. **Deploy to Vercel**
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Select your `life-dashboard` repo
   - Click "Import"
   - Click "Deploy"

✅ **DONE!** Your app is live!

---

### Option B: Command Line (Advanced)

```bash
# 1. Install Node.js if needed: https://nodejs.org

# 2. Clone this project
git clone https://github.com/YOUR-USERNAME/life-dashboard.git
cd life-dashboard

# 3. Install dependencies
npm install

# 4. Test locally
npm run dev
# Opens http://localhost:3000

# 5. Deploy to Vercel
# Go to https://vercel.com/new
# Connect your GitHub repo
# Deploy!
```

---

## What Happens After Deployment?

✅ Your dashboard gets a live URL (e.g., `life-dashboard-abc123.vercel.app`)  
✅ You can access it from any device  
✅ Data saves locally in your browser  
✅ Works offline!  

---

## Accessing Your App

- **Computer:** Visit the Vercel URL
- **Phone:** Open same URL on mobile
- **Bookmark:** Save to home screen for quick access

---

**Questions?** Read the full README.md for detailed instructions!

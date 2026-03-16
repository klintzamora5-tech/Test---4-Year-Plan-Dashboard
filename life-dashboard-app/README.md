# ⚔️ The Knave's Dominion - Life Dashboard

Your personal life management system with streaks, goals, daily tasks, and progress tracking.

## Features

✨ **Streak Tracking** - Daily activity tracking per category  
⭐ **Goal Priorities** - High/Medium/Low goal classification  
📅 **Due Dates** - Set deadlines for goals  
⚡ **Smart Templates** - Quick goal creation from templates  
📅 **Daily Tasks** - Recurring daily habits tied to goals  
🏆 **Achievement Archive** - Celebrate completed goals  
📊 **Progress Bars** - Overall + category progress tracking  
🔄 **Undo Feature** - 5-second undo on goal completion  

## Deployment Instructions

### Prerequisites
- GitHub account (free: https://github.com/signup)
- Vercel account (free: https://vercel.com/signup)

---

## Step 1: Upload to GitHub

1. **Go to https://github.com/new** and create a new repository
   - Name it: `life-dashboard`
   - Click **Create repository**

2. **Clone the repository** to your computer
   ```bash
   git clone https://github.com/YOUR-USERNAME/life-dashboard.git
   cd life-dashboard
   ```

3. **Copy all project files** into this folder:
   - `package.json`
   - `vite.config.js`
   - `index.html`
   - `src/` folder (with all files)
   - `.gitignore`

4. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: Life Dashboard"
   git push origin main
   ```

---

## Step 2: Deploy to Vercel

1. **Go to https://vercel.com/new**
2. **Click "Import Git Repository"**
3. **Select your `life-dashboard` repository**
4. **Click Import**
5. **Vercel will auto-detect settings**
   - Framework: React
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. **Click Deploy**

✅ **Done!** Your dashboard is now live!

---

## Step 3: Access Your App

- **Desktop:** Visit the Vercel URL (something like `life-dashboard-abc123.vercel.app`)
- **Mobile:** Open same URL on phone (works perfectly!)
- **Bookmark it:** Save to home screen for quick access

---

## Local Development

Want to develop locally first?

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Visits http://localhost:3000 automatically
```

---

## Data Storage

Your dashboard data is **saved locally** in your browser's storage.

- ✅ Works offline
- ✅ Data syncs across devices (same browser)
- ⚠️ Clearing browser cache deletes data
- 💡 Tip: Export your data regularly

---

## Troubleshooting

**"npm: command not found"**
- Install Node.js from https://nodejs.org

**"git: command not found"**
- Install Git from https://git-scm.com

**Vercel deployment failed**
- Check that all files are in the repository
- Verify `package.json` exists
- Try redeploying from Vercel dashboard

---

## Need Help?

If you run into issues:
1. Check the error message
2. Verify all files are in the correct folders
3. Make sure GitHub and Vercel are connected

---

**Enjoy building your dominion!** 🔥⚔️

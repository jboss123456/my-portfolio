# 📈 My Portfolio Tracker — Setup Guide

Your personal, password-protected stock portfolio tracker with live prices.

---

## 🚀 HOW TO DEPLOY (Takes about 5–10 minutes, no coding needed)

### Step 1 — Create a free account on Render
1. Go to **https://render.com**
2. Click **"Get Started for Free"**
3. Sign up with your Google or GitHub account

### Step 2 — Upload your code to GitHub
1. Go to **https://github.com** and create a free account if you don't have one
2. Click the **"+"** button in the top right → **"New repository"**
3. Name it `my-portfolio` and click **"Create repository"**
4. On the next page, click **"uploading an existing file"**
5. Upload ALL the files from the `portfolio-app` folder:
   - `server.js`
   - `package.json`
   - The `public` folder (with `index.html` inside)
6. Click **"Commit changes"**

### Step 3 — Deploy on Render
1. Go back to **https://render.com** and click **"New +"** → **"Web Service"**
2. Connect your GitHub account and select your `my-portfolio` repository
3. Fill in these settings:
   - **Name:** my-portfolio-tracker
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Scroll down to **"Environment Variables"** and add:
   - Key: `PORTFOLIO_PASSWORD` → Value: `YourPasswordHere` (pick anything you want)
   - Key: `SESSION_SECRET` → Value: any random string like `abc123xyz789`
5. Click **"Create Web Service"**

### Step 4 — Get your link
- Render will give you a URL like `https://my-portfolio-tracker.onrender.com`
- Bookmark that link — that's your personal tracker!
- Go to it, enter your password, and you're in 🎉

---

## 🔒 CHANGING YOUR PASSWORD
In Render, go to your service → **Environment** → change the `PORTFOLIO_PASSWORD` value → click Save.

## 📱 USING ON YOUR PHONE
Just open the link in Safari or Chrome on your phone. It works on mobile!

## ⚠️ FREE PLAN NOTE
On Render's free plan, the server "sleeps" after 15 minutes of inactivity. The first time you open it after it sleeps, it takes about 30 seconds to wake up. After that it's instant. To avoid this, upgrade to Render's $7/month plan.

---

## ✅ WHAT YOU GET
- 🔒 Password-protected — only you can access it
- 📈 Live stock prices updating every 60 seconds
- 📅 Today's change — how much you made/lost just today
- 🏆 All-time profit — total gains since you bought
- 📊 Charts — bar chart and pie chart with your share counts
- 📱 Works on phone and computer

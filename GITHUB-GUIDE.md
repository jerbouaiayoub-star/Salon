# 📦 Complete Guide: Save Your Project to GitHub

## 🎯 What We're Going to Do

1. Prepare your project (make sure sensitive info is protected)
2. Create a GitHub account (if you don't have one)
3. Save your project locally with Git
4. Upload your project to GitHub
5. Verify everything worked

**Time needed:** 15-20 minutes

---

## ⚠️ BEFORE WE START - IMPORTANT!

Your `.env.local` file contains your **SECRET Supabase credentials**. We need to make sure it's NOT uploaded to GitHub (it's already protected, but let's verify).

---

## STEP 1: Check Your Project is Protected

Open Terminal and run these commands ONE AT A TIME:

```bash
# Go to your project folder
cd /Users/aj/Desktop/cursortest/Booker

# Check if .gitignore exists (this protects sensitive files)
cat .gitignore | grep "env"
```

**What you should see:** Lines containing `.env` - this means your secrets are protected! ✅

---

## STEP 2: Create a GitHub Account (if you don't have one)

1. Go to: **https://github.com**
2. Click **"Sign up"** (top right)
3. Enter your email
4. Create a password
5. Choose a username (like: `yourname-dev`)
6. Verify you're human (do the puzzle)
7. Check your email and click the verification link

**✅ Done? Great! Now you have a GitHub account.**

---

## STEP 3: Create a New Repository on GitHub

1. Go to: **https://github.com**
2. Click the **"+"** icon (top right corner)
3. Click **"New repository"**
4. Fill in:
   - **Repository name:** `luxury-salon-booking` (or any name you want)
   - **Description:** "A beautiful booking system for my salon"
   - **Public or Private:** Choose **Private** (keeps your code private)
   - **DO NOT** check "Initialize with README" (leave it unchecked)
5. Click **"Create repository"**

**✅ Done!** GitHub will show you a page with instructions. Keep that page open!

---

## STEP 4: Save Your Project Locally with Git

Open Terminal and run these commands **ONE AT A TIME**:

### 4a. Go to your project folder
```bash
cd /Users/aj/Desktop/cursortest/Booker
```

### 4b. Initialize Git (starts tracking your files)
```bash
git init
```
**What this does:** Tells Git "start watching this folder for changes"

### 4c. Add all your files
```bash
git add .
```
**What this does:** Tells Git "I want to save all these files"

**Note:** The `.gitignore` file automatically prevents `.env.local` from being added!

### 4d. Save your files with a message
```bash
git commit -m "Initial commit: Luxury salon booking system"
```
**What this does:** Creates a "snapshot" of your project with a description

### 4e. Set the main branch name
```bash
git branch -M main
```
**What this does:** Names your main branch "main" (GitHub's standard)

---

## STEP 5: Connect Your Project to GitHub

Now we'll upload your code to GitHub!

### 5a. Tell Git where to upload
```bash
git remote add origin https://github.com/YOUR-USERNAME/luxury-salon-booking.git
```

**⚠️ IMPORTANT:** Replace `YOUR-USERNAME` with your actual GitHub username!

Example: If your username is `john-smith`, the command would be:
```bash
git remote add origin https://github.com/john-smith/luxury-salon-booking.git
```

### 5b. Upload your code
```bash
git push -u origin main
```

**What happens next:**
- GitHub will ask for your username → Type it and press Enter
- GitHub will ask for your password → **DO NOT use your GitHub password!**

---

## STEP 6: Authentication (GitHub Personal Access Token)

GitHub doesn't accept regular passwords anymore. You need a "Personal Access Token":

### 6a. Create a Token
1. Go to: **https://github.com/settings/tokens**
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: "Salon Booking Project"
4. Check the box next to **"repo"** (this gives full repository access)
5. Scroll down and click **"Generate token"**
6. **COPY THE TOKEN IMMEDIATELY!** (You won't see it again)
   - It looks like: `ghp_xxxxxxxxxxxxxxxxxxxx`

### 6b. Use the Token
When Terminal asks for password, **paste your token** (not your GitHub password!)

**✅ Done!** Your code is now on GitHub!

---

## STEP 7: Verify Everything Worked

1. Go to: **https://github.com/YOUR-USERNAME/luxury-salon-booking**
2. You should see all your files!
3. Check that `.env.local` is **NOT** there (good - it's secret!)

**✅ SUCCESS!** Your project is safely on GitHub!

---

## 📝 What Just Happened?

1. **Git** saved your project locally on your computer
2. **GitHub** stored a copy online (backup + sharing)
3. Your **secret credentials** stayed on your computer only
4. You can now work from anywhere and sync your code

---

## 🔄 Future Updates - How to Save Changes

Whenever you make changes to your project:

```bash
# 1. Go to your project
cd /Users/aj/Desktop/cursortest/Booker

# 2. Add changes
git add .

# 3. Save with a message describing what you changed
git commit -m "Added new feature"

# 4. Upload to GitHub
git push
```

---

## 🆘 Common Problems & Solutions

### Problem: "git: command not found"
**Solution:** Install Git:
```bash
brew install git
```
Or download from: https://git-scm.com/download/mac

### Problem: "Permission denied"
**Solution:** Make sure you're using your Personal Access Token, not your password

### Problem: "Repository not found"
**Solution:** Check your username is correct in the GitHub URL

### Problem: Token expired
**Solution:** Create a new token at: https://github.com/settings/tokens

---

## ✅ Checklist

- [ ] .gitignore protects .env.local
- [ ] GitHub account created
- [ ] Repository created on GitHub
- [ ] Git initialized locally
- [ ] Files committed
- [ ] Connected to GitHub
- [ ] Code pushed successfully
- [ ] Verified on GitHub website
- [ ] .env.local NOT visible on GitHub

---

## 🎉 Congratulations!

Your luxury salon booking system is now safely saved on GitHub!

**Next:** See NEXT-STEPS.md to learn what to do now!

# 🎯 Git Commands Cheat Sheet

Quick reference for the commands you'll use most often!

---

## 📍 Navigate to Your Project

```bash
cd /Users/aj/Desktop/cursortest/Booker
```

**What it does:** Goes to your project folder

---

## 💾 Save Your Changes to GitHub

### The 3-Step Process:

#### 1. Add your changes
```bash
git add .
```
**What it does:** Marks all changed files to be saved

#### 2. Commit with a message
```bash
git commit -m "Describe what you changed"
```
**What it does:** Saves a snapshot with a description

**Examples of good messages:**
- `git commit -m "Added contact form"`
- `git commit -m "Fixed booking date bug"`
- `git commit -m "Updated salon hours"`
- `git commit -m "Changed color scheme"`

#### 3. Push to GitHub
```bash
git push
```
**What it does:** Uploads your changes to GitHub

### All in one command:
```bash
git add . && git commit -m "Your message here" && git push
```

---

## 📊 Check Your Status

```bash
git status
```

**What it does:** Shows which files changed

**What you'll see:**
- Red files = changed but not added
- Green files = added and ready to commit
- Nothing = all changes saved!

---

## 🕐 See Your History

```bash
git log
```

**What it does:** Shows all your previous saves

**To exit:** Press `q`

---

## 🔄 Get Latest Changes (from GitHub)

```bash
git pull
```

**What it does:** Downloads changes from GitHub

**When to use:** If you work from multiple computers

---

## 🌿 Branches (Advanced - Skip for Now)

### See all branches
```bash
git branch
```

### Create new branch
```bash
git branch feature-name
```

### Switch to branch
```bash
git checkout feature-name
```

### Create and switch in one command
```bash
git checkout -b feature-name
```

---

## 🆘 Undo Commands (Be Careful!)

### Undo last commit (keep changes)
```bash
git reset --soft HEAD~1
```

### Discard all local changes (⚠️ DANGEROUS!)
```bash
git reset --hard
```

**Warning:** This deletes your changes permanently!

---

## 🔍 Other Useful Commands

### See what changed in files
```bash
git diff
```

### See who changed what
```bash
git blame filename.tsx
```

### Search commits
```bash
git log --grep="search term"
```

---

## 🎯 Daily Workflow

This is what you'll do most often:

```bash
# 1. Go to project
cd /Users/aj/Desktop/cursortest/Booker

# 2. Check what changed
git status

# 3. Save changes
git add .
git commit -m "What I changed"
git push

# Done! ✅
```

---

## 🐛 Fix Common Problems

### Problem: "Your branch is behind"
**Solution:**
```bash
git pull
```

### Problem: "Please tell me who you are"
**Solution:**
```bash
git config --global user.email "your@email.com"
git config --global user.name "Your Name"
```

### Problem: "Permission denied"
**Solution:** Use your Personal Access Token, not password

### Problem: "fatal: remote origin already exists"
**Solution:**
```bash
git remote remove origin
git remote add origin https://github.com/USERNAME/REPO.git
```

---

## 📖 Learning More

Want to master Git?

**Free Resources:**
- GitHub Skills: https://skills.github.com
- Git Tutorial: https://git-scm.com/docs/gittutorial
- Interactive Tutorial: https://learngitbranching.js.org

**YouTube:**
- "Git and GitHub for Beginners"
- "Git Tutorial for Beginners"

---

## 💡 Pro Tips

1. **Commit often!** Save small changes frequently
2. **Write good messages!** Describe what you did
3. **Pull before push!** Avoid conflicts
4. **One feature per commit!** Keep changes organized
5. **Test before committing!** Make sure it works

---

## 🎓 Git Vocabulary

- **Repository (Repo):** Your project folder
- **Commit:** A saved snapshot of your project
- **Push:** Upload to GitHub
- **Pull:** Download from GitHub
- **Branch:** A separate version of your code
- **Merge:** Combine branches together
- **Clone:** Download a repo from GitHub
- **Fork:** Copy someone else's repo

---

## ✅ Quick Reference Card

Print this and keep it near your computer:

```
SAVE CHANGES:
git add .
git commit -m "message"
git push

CHECK STATUS:
git status

SEE HISTORY:
git log

GET UPDATES:
git pull

GO TO PROJECT:
cd /Users/aj/Desktop/cursortest/Booker
```

---

**Bookmark this page!** You'll reference it often. 📌

**Remember:** Git is a skill that gets easier with practice! 💪

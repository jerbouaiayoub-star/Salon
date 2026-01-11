#!/bin/bash

# 🎯 Simple Script to Save Your Project to GitHub
# For beginners - just run this script!

echo "=================================================="
echo "📦 Saving Your Salon Booking Project to GitHub"
echo "=================================================="
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Not in the Booker project directory!"
    echo "Please run: cd /Users/aj/Desktop/cursortest/Booker"
    exit 1
fi

echo "✅ Step 1: Checking if Git is installed..."
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed!"
    echo "Please install Git first: brew install git"
    exit 1
fi
echo "✅ Git is installed!"
echo ""

echo "✅ Step 2: Checking if .env.local is protected..."
if grep -q "\.env" .gitignore; then
    echo "✅ Your secrets are protected!"
else
    echo "⚠️  Adding .env protection..."
    echo ".env.local" >> .gitignore
fi
echo ""

echo "✅ Step 3: Initializing Git (if not already done)..."
if [ ! -d ".git" ]; then
    git init
    echo "✅ Git initialized!"
else
    echo "✅ Git already initialized!"
fi
echo ""

echo "✅ Step 4: Adding all your files..."
git add .
echo ""

echo "✅ Step 5: Saving your files with a message..."
git commit -m "Initial commit: Luxury salon booking system with chic design"
echo ""

echo "✅ Step 6: Setting main branch..."
git branch -M main
echo ""

echo "=================================================="
echo "🎉 Local save complete!"
echo "=================================================="
echo ""
echo "📝 NEXT STEPS:"
echo ""
echo "1. Create a repository on GitHub:"
echo "   - Go to: https://github.com/new"
echo "   - Repository name: luxury-salon-booking"
echo "   - Make it Private"
echo "   - Click 'Create repository'"
echo ""
echo "2. Connect to GitHub (replace YOUR-USERNAME):"
echo "   git remote add origin https://github.com/YOUR-USERNAME/luxury-salon-booking.git"
echo ""
echo "3. Upload your code:"
echo "   git push -u origin main"
echo ""
echo "4. When asked for password, use your Personal Access Token"
echo "   (not your GitHub password!)"
echo ""
echo "📚 Full instructions: Read GITHUB-GUIDE.md"
echo ""

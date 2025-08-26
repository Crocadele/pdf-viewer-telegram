#!/bin/bash

echo "🚀 PDF Viewer Deployment Script"
echo "================================"

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: PDF viewer for Telegram WebApp"
    echo "✅ Git repository initialized"
fi

# Check if remote exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo ""
    echo "🔗 Please create a GitHub repository and add it as remote:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git"
    echo "   git push -u origin main"
    echo ""
    echo "📋 Then deploy to Render:"
    echo "   1. Go to https://render.com"
    echo "   2. Click 'New +' → 'Web Service'"
    echo "   3. Connect your GitHub repository"
    echo "   4. Name: pdf-viewer"
    echo "   5. Environment: Node"
    echo "   6. Build Command: npm install"
    echo "   7. Start Command: npm start"
    echo "   8. Click 'Create Web Service'"
    echo ""
    echo "🌐 Your app will be available at: https://your-app-name.onrender.com"
    echo "📖 Test URL: https://your-app-name.onrender.com?file=https://your-app-name.onrender.com/pdf/sample.pdf"
else
    echo "✅ Git remote already configured"
    echo "📤 Pushing to GitHub..."
    git add .
    git commit -m "Update PDF viewer"
    git push
    echo "✅ Code pushed to GitHub"
    echo ""
    echo "🌐 If deployed on Render, your app should auto-update"
fi

echo ""
echo "🎯 Quick Test Commands:"
echo "======================="
echo "Local test:"
echo "  curl http://localhost:3000/health"
echo ""
echo "PDF endpoint test:"
echo "  curl -I http://localhost:3000/pdf/sample.pdf"
echo ""
echo "📱 For Telegram WebApp testing:"
echo "  Use your Render URL: https://your-app-name.onrender.com?file=https://your-app-name.onrender.com/pdf/sample.pdf" 
#!/bin/bash

# Configuration
REPO_URL="https://github.com/Nathanellevy-DI/SiteTemplate.github.io.git"
COMMIT_MSG="Deploying Premium Template v2.0"

echo "🚀 Starting Deployment Process..."

# 1. Install Dependencies
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# 2. Build the Project
echo "🛠️  Building the project..."
npm run build

# Check if build succeeded
if [ ! -d "dist" ]; then
    echo "❌ Build failed. 'dist' directory not found."
    exit 1
fi

# 3. Initialize Git & Push Source to Main
echo "💾 Initializing Git & Pushing Source Code..."
git init
git branch -M main
if ! git remote | grep -q "origin"; then
    git remote add origin $REPO_URL
else
    git remote set-url origin $REPO_URL
fi

# Add changes
git add .
git commit -m "$COMMIT_MSG"

echo "⬆️  Pushing source code to 'main' branch..."
git push -u origin main

# 4. Deploy to GitHub Pages using gh-pages package
echo "🚀 Deploying build to 'gh-pages' branch..."
# Using npx to run gh-pages without installing it globally
# -d dist specifies the directory to publish
npx gh-pages -d dist -r $REPO_URL

echo "✅ DONE! Your site should be live shortly at:"
echo "👉 https://Nathanellevy-DI.github.io/SiteTemplate.github.io/"
echo "(Note: It may take a few minutes for GitHub Pages to update)"

# KannadaScript Deployment Guide

## Deploy to Vercel

### Step 1: Install Vercel CLI (Optional)
```bash
npm install -g vercel
```

### Step 2: Deploy via Vercel Website (Recommended)

1. Go to [https://vercel.com](https://vercel.com)
2. Sign up or login with your GitHub account
3. Click "Add New" → "Project"
4. Import your GitHub repository: `https://github.com/Abhishekjc19/kannadascript`
5. Configure the project:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build:web`
   - **Output Directory**: `dist-web`
   - **Install Command**: `npm install`
6. Click "Deploy"

### Step 3: Deploy via CLI (Alternative)

```bash
cd c:\kannada_script

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### Step 4: Push to GitHub

Before deploying, push your code to GitHub:

```bash
cd c:\kannada_script

# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - KannadaScript Playground"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/Abhishekjc19/kannadascript.git

# Push to GitHub
git push -u origin main
```

## Your Live URL

After deployment, you'll get a URL like:
- `https://kannadascript.vercel.app`
- Or your custom domain

## Environment Variables

No environment variables needed for this project!

## Files Created for Deployment

✅ `vercel.json` - Vercel configuration
✅ `vite.config.ts` - Already configured
✅ `.gitignore` - Ignores node_modules and build files

## Build Configuration

The project uses:
- **Vite** for bundling
- **TypeScript** compilation
- **Monaco Editor** CDN (no build needed)

## Troubleshooting

If build fails:
1. Check `package.json` has correct scripts
2. Ensure `npm install` works locally
3. Verify `npm run build:web` works locally
4. Check Vercel build logs for errors

## Success! 🎉

Once deployed, your KannadaScript playground will be live and accessible worldwide!

Share your link:
- On LinkedIn
- On GitHub README
- With the Kannada developer community

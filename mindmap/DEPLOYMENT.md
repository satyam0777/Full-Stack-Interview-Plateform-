# 🚀 Deployment Guide

This guide will help you deploy your MERN + SQL Interview Mind Map to various hosting platforms.

## Vercel (Recommended - Easiest)

### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (run from project root)
vercel

# Deploy to production
vercel --prod
```

### Option 2: Deploy via GitHub

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel auto-detects Vite config
6. Click "Deploy"

**Build Settings:**
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

---

## Netlify

### Option 1: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build the project
npm run build

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

### Option 2: Drag & Drop

1. Build your project: `npm run build`
2. Visit [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to the page

### Option 3: GitHub Integration

1. Push to GitHub
2. Visit [netlify.com](https://netlify.com)
3. "Add new site" → "Import from Git"
4. Select repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

---

## GitHub Pages

1. Install `gh-pages` package:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://satyam0777.github.io/mindmap",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/mindmap/' // your repo name
})
```

4. Deploy:
```bash
npm run deploy
```

---

## Render

1. Push to GitHub
2. Visit [render.com](https://render.com)
3. "New" → "Static Site"
4. Connect GitHub repository
5. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
6. Click "Create Static Site"

---

## Cloudflare Pages

1. Push to GitHub
2. Visit [pages.cloudflare.com](https://pages.cloudflare.com)
3. "Create a project"
4. Connect GitHub repository
5. Build settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`

---

## 🔧 Environment Configuration

This app doesn't require environment variables, but if you add backend API calls later:

1. Create `.env` file:
```bash
VITE_API_URL=your_api_url
```

2. Access in code:
```javascript
const API_URL = import.meta.env.VITE_API_URL
```

3. Add to deployment platform's environment variables section

---

## ✅ Pre-Deployment Checklist

- [ ] Test production build locally: `npm run build && npm run preview`
- [ ] Check all links work correctly
- [ ] Verify progress tracking saves/loads properly
- [ ] Test on mobile devices
- [ ] Ensure all 320+ questions display correctly
- [ ] Test zoom/pan functionality
- [ ] Verify hint toggle works
- [ ] Check browser console for errors

---

## 🌐 Custom Domain (Optional)

### Vercel
1. Go to project settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed

### Netlify
1. Site settings → Domain management
2. Add custom domain
3. Follow DNS configuration steps

---

## 📊 Performance Tips

1. **Optimize Images** - If you add images later, use WebP format
2. **Code Splitting** - Already handled by Vite
3. **Lazy Loading** - Consider for future features
4. **CDN** - Vercel/Netlify provide automatic CDN
5. **Compression** - Enabled by default on most platforms

---

## 🔍 Troubleshooting

**Blank page after deployment:**
- Check browser console for errors
- Verify `base` in vite.config.js matches your deployment path
- Ensure all imports use correct paths

**404 on refresh:**
- Add `_redirects` file (Netlify): `/* /index.html 200`
- Add `vercel.json` (Vercel): `{"rewrites": [{"source": "/(.*)", "destination": "/"}]}`

**Build fails:**
- Check Node.js version (use Node 18+)
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for syntax errors in code

---

## 🎉 Post-Deployment

Share your deployed URL:
- Add to your resume
- Share on LinkedIn
- Include in portfolio
- Show during interviews as a real project!

---

**Happy Deploying! 🚀**

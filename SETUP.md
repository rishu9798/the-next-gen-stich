# Quick Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn

## Installation & Running

### Step 1: Navigate to the project directory
```bash
cd nextgen-stitch-presentation
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Start the development server
```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

## Keyboard Shortcuts
- **→** (Right Arrow) - Next slide
- **←** (Left Arrow) - Previous slide

## Building for Production

To create an optimized production build:
```bash
npm run build
```

The build files will be in the `build/` directory, ready to deploy.

## Deployment Options

### Option 1: Static Hosting (Netlify, Vercel, GitHub Pages)
1. Run `npm run build`
2. Upload the `build/` folder to your hosting service

### Option 2: Netlify (Recommended)
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### Option 3: Vercel
```bash
npm install -g vercel
vercel --prod
```

## Customization

### Update Content
Edit `src/data/content.js` to change text, features, and information.

### Modify Colors
Update CSS variables in `src/styles/global.css`:
```css
:root {
  --deep-navy: #0a1628;
  --accent-coral: #ff6b6b;
  --accent-gold: #ffd93d;
  --accent-teal: #4ecdc4;
}
```

### Adjust Animations
Modify animation timings in `src/styles/animations.css`


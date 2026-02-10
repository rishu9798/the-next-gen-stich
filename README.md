# The NextGen Stitch - Premium Presentation

A beautiful, interactive React presentation for The NextGen Stitch uniform manufacturing company.

## Features

- 🎨 **Premium Design** - Modern, professional UI with gradient accents
- 🎯 **Interactive Navigation** - Keyboard shortcuts and clickable controls
- ✨ **Smooth Animations** - Beautiful transitions and micro-interactions
- 📱 **Responsive** - Works on desktop, tablet, and mobile devices
- ⚡ **Fast Performance** - Optimized React components

## Tech Stack

- React 18
- CSS3 with animations
- Modern JavaScript (ES6+)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Navigation

- **Arrow Keys** - Use ← → to navigate between slides
- **Click Controls** - Use the navigation buttons at the bottom
- **Page Dots** - Click any dot to jump to that page

## Project Structure

```
nextgen-stitch-presentation/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Presentation.jsx       # Main presentation component
│   │   ├── pages/
│   │   │   ├── CoverPage.jsx     # Cover slide
│   │   │   ├── WhoWeAre.jsx      # About page
│   │   │   ├── CoreExpertise.jsx # Expertise page
│   │   │   ├── Industries.jsx    # Industries page
│   │   │   ├── ProductPages.jsx  # Product solutions
│   │   │   ├── Process.jsx       # Process page
│   │   │   ├── Strengths.jsx     # Strengths page
│   │   │   ├── Quality.jsx       # Quality page
│   │   │   └── Contact.jsx       # Contact page
│   │   └── Navigation.jsx        # Navigation controls
│   ├── styles/
│   │   ├── global.css           # Global styles
│   │   ├── animations.css       # Animation definitions
│   │   └── pages.css            # Page-specific styles
│   ├── data/
│   │   └── content.js           # Presentation content
│   ├── App.jsx                  # Root component
│   └── index.js                 # Entry point
├── package.json
└── README.md
```

## Customization

### Content
Edit `src/data/content.js` to update text, features, and information.

### Styling
- `src/styles/global.css` - Colors, typography, layout
- `src/styles/animations.css` - Animation effects
- `src/styles/pages.css` - Page-specific styles

### Components
All page components are in `src/components/pages/` for easy modification.

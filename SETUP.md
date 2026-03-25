# 🎯 Goal Manager - Setup & Installation Guide

## System Requirements

Before you start, ensure you have:
- **Node.js**: v14 or higher (download from https://nodejs.org/)
- **npm**: Usually comes with Node.js
- **Git**: (optional, for version control)
- **A code editor**: VS Code, WebStorm, etc.

## Step-by-Step Installation

### 1. Navigate to Project Directory

```bash
cd /home/nitin/Desktop/1stdevops/goal-manager
```

### 2. Install Dependencies

Install all required packages using npm:

```bash
npm install
```

This will install:
- React 18.2.0
- React DOM 18.2.0
- Vite 5.0.8
- Tailwind CSS 3.3.6
- Lucide React 0.263.1
- And other dependencies listed in package.json

### 3. Start Development Server

```bash
npm run dev
```

**Output:**
```
  VITE v5.0.8  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

The browser should automatically open. If not, manually navigate to `http://localhost:5173/`

## Running the Application

### Development Mode
```bash
npm run dev
```
- Hot Module Replacement (HMR) enabled
- Auto-refresh on file changes
- Detailed error messages

### Production Build
```bash
npm run build
```
Creates optimized build in `dist/` folder (~200KB total)

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally

## Troubleshooting

### Node Modules Issues

If you encounter module errors, try:

```bash
# Clear node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Port Already in Use

If port 5173 is already in use, either:
1. Stop the process using that port
2. Or Vite will automatically use the next available port

### Missing Dependencies

If you see missing dependency errors:

```bash
# Reinstall all dependencies
npm install

# Or install a specific package
npm install package-name
```

### Cache Issues

Clear cache and reinstall:

```bash
npm cache clean --force
npm install
```

## Project Structure

```
goal-manager/
│
├── src/
│   ├── components/
│   │   ├── GoalForm.jsx       # Modal form for adding/editing
│   │   ├── GoalList.jsx       # List container
│   │   ├── GoalItem.jsx       # Individual goal card
│   │   └── FilterBar.jsx      # Filter buttons
│   ├── utils/
│   │   └── storage.js         # LocalStorage helpers
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global Tailwind styles
│
├── index.html                 # HTML template
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
├── package.json               # Dependencies list
├── .gitignore                 # Git ignore file
└── README.md                  # Documentation
```

## Features Overview

### ✅ Core Features
- Create, read, update, and delete goals
- Mark goals as completed
- Filter goals by status (All/Pending/Completed)
- Persistent storage using localStorage

### 🎨 UI/UX Features
- Responsive design (mobile to desktop)
- Dark mode toggle with preference saving
- Smooth animations and transitions
- Progress tracking with visual progress bar
- Due date management with status indicators
- Form validation

### 🔧 Technology Features
- React Hooks (useState, useEffect)
- Vite for fast development
- Tailwind CSS for styling
- Lucide React icons
- ES6+ JavaScript

## Development Workflow

### 1. Start Development Server
```bash
npm run dev
```

### 2. Make Changes
Edit files in `src/` directory. Changes will auto-refresh.

### 3. Create Components
- Create new `.jsx` files in `src/components/`
- Import and use in parent components

### 4. Test in Browser
Go to `http://localhost:5173/` to see changes in real-time

### 5. Build for Deployment
```bash
npm run build
```

## Using the Application

### Adding a Goal
1. Click "New Goal" button
2. Enter goal title (required)
3. Add optional description
4. Set optional due date
5. Click "Add Goal"

### Managing Goals
- **Complete**: Click the circle icon
- **Edit**: Click the edit icon (for pending goals only)
- **Delete**: Click the trash icon

### Filtering
- Use filter buttons to show All, Pending, or Completed goals
- View count for each category

### Dark Mode
- Click moon/sun icon in header
- Preference saves automatically

## Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

### Modify Component Styles
Edit `src/index.css` for component classes

### Add New Features
1. Create component in `src/components/`
2. Add state and logic in `App.jsx`
3. Import and integrate

## Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to Netlify

### Deploy to GitHub Pages

1. Add to `vite.config.js`:
```javascript
export default {
  base: '/goal-manager/',
  // ... other config
}
```

2. Build and push to GitHub

## Performance Optimization Tips

1. **Lazy load components** for better initial load
2. **Optimize images** before adding to project
3. **Use production builds** for deployment
4. **Monitor bundle size** with:
```bash
npm install -g vite-plugin-visualizer
```

## Tips & Best Practices

1. **Use meaningful variable names** for clarity
2. **Keep components focused** - one responsibility per component
3. **Use localStorage wisely** - size limits apply
4. **Test on mobile devices** before deployment
5. **Keep dependencies updated** but test carefully

## Common Commands Reference

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm list` | View installed packages |

## Environment Variables

Create `.env` file if needed:
```
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=Goal Manager
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

## Getting Help

1. Check browser console (F12) for errors
2. Review README.md for feature documentation
3. Check component files for inline comments
4. Verify Node.js version: `node --version`
5. Clear cache and reinstall if needed

## Next Steps

1. ✅ Install dependencies (`npm install`)
2. ✅ Start dev server (`npm run dev`)
3. ✅ Explore the app in browser
4. ✅ Try adding some goals
5. ✅ Test different features
6. ✅ Customize to your needs
7. ✅ Deploy when ready!

---

**Happy Goal Tracking! 🚀**

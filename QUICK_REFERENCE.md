# 🚀 Quick Reference Guide

## Installation & Running

```bash
# Navigate to project
cd /home/nitin/Desktop/1stdevops/goal-manager

# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## File Structure Explained

```
src/
├── App.jsx                 # Main component - state management, dark mode, header
├── main.jsx                # React entry point
├── index.css               # Global Tailwind styles
│
├── components/             # Reusable UI components
│   ├── GoalForm.jsx        # Modal to add/edit goals
│   ├── GoalList.jsx        # Container for all goals
│   ├── GoalItem.jsx        # Single goal card
│   └── FilterBar.jsx       # Filter buttons (All/Pending/Completed)
│
└── utils/
    └── storage.js          # LocalStorage helper functions
```

## Key Features

| Feature | Component | How to Use |
|---------|-----------|-----------|
| Add Goal | GoalForm | Click "New Goal" button |
| View Goals | GoalList | Goals display automatically |
| Complete Goal | GoalItem | Click circle icon |
| Edit Goal | GoalForm | Click edit icon |
| Delete Goal | GoalItem | Click trash icon |
| Filter | FilterBar | Click filter buttons |
| Dark Mode | App Header | Click moon/sun icon |
| Progress | App | Shows completion % |

## Component Props

### GoalForm
```javascript
<GoalForm
  onAddGoal={(goalData) => {}}      // Add new goal
  onUpdateGoal={(updatedGoal) => {}} // Update existing goal
  onClose={() => {}}                 // Close modal
  editGoal={null}                    // Goal to edit (null for add)
/>
```

### GoalList
```javascript
<GoalList
  goals={[]}                         // Array of goal objects
  onDelete={(id) => {}}              // Delete callback
  onToggleComplete={(id) => {}}      // Complete/uncomplete callback
  onEdit={(goal) => {}}              // Edit callback
  filter="all"                       // Filter: 'all', 'pending', 'completed'
/>
```

### FilterBar
```javascript
<FilterBar
  filter="all"                       // Current filter
  onFilterChange={(filter) => {}}    // Filter change callback
  completedCount={5}                 // Number of completed goals
  totalCount={10}                    // Total goals
/>
```

## Data Structure

### Goal Object
```javascript
{
  id: "unique_id_1234567890",
  title: "Learn React",
  description: "Master React hooks and components",
  dueDate: "2024-12-31",
  completed: false,
  createdAt: "2024-03-23T10:30:00.000Z"
}
```

## Styling Classes

### Utility Classes (from index.css)
```css
.btn-primary      /* Blue action button */
.btn-secondary    /* Gray secondary button */
.btn-danger       /* Red destructive button */
.btn-success      /* Green success button */
.input-field      /* Form input styling */
.card             /* Card container */
```

## State Management (in App.jsx)

```javascript
const [goals, setGoals] = useState([])              // All goals
const [filter, setFilter] = useState('all')         // Current filter
const [showForm, setShowForm] = useState(false)     // Show/hide form
const [darkMode, setDarkMode] = useState(false)     // Dark mode toggle
const [editGoal, setEditGoal] = useState(null)      // Goal being edited
```

## LocalStorage Keys

```javascript
// Goals array
localStorage.getItem('goals_manager')

// Dark mode preference
localStorage.getItem('darkMode')  // 'true' or 'false'
```

## Common Tasks

### Add a New Component
1. Create file in `src/components/YourComponent.jsx`
2. Import in `App.jsx`
3. Add to JSX with props

### Change Colors
Edit `tailwind.config.js` theme colors

### Modify Styling
Edit `src/index.css` component classes

### Add a New Feature
1. Add state in `App.jsx`
2. Create handler function
3. Pass to component via props
4. Update component to use it

## Dependencies

| Package | Purpose |
|---------|---------|
| react | UI library |
| react-dom | React rendering |
| vite | Build tool |
| tailwindcss | CSS framework |
| lucide-react | Icons |
| postcss | CSS processing |
| autoprefixer | CSS prefixing |

## Browser Console Debugging

```javascript
// Check localStorage
localStorage.getItem('goals_manager')
JSON.parse(localStorage.getItem('goals_manager'))

// Clear all data
localStorage.clear()

// Check dark mode
localStorage.getItem('darkMode')
```

## Keyboard Shortcuts (Vite Dev Server)

- `h` - Show help
- `r` - Restart dev server
- `u` - Show URL
- `o` - Open in browser
- `q` - Quit

## Production Build Info

```
dist/
├── index.html           # ~1KB
├── assets/
│   ├── index-*.js       # ~180KB (gzipped ~60KB)
│   └── index-*.css      # ~15KB (gzipped ~4KB)
└── vite.svg
```

## Vite Configuration

Key settings in `vite.config.js`:
- Client port: 5173
- Auto-open browser: true
- React plugin enabled: true

## Tailwind Configuration

Key settings in `tailwind.config.js`:
- Dark mode: 'class' based
- Content paths: src/**/*.{js,jsx}
- Autoprefixer: enabled via postcss

## Performance Tips

1. Use React DevTools extension for debugging
2. Use `npm run build` to check bundle size
3. Lazy load heavy components
4. Use `useMemo` and `useCallback` for optimization
5. Monitor performance in DevTools

## Deployment Checklist

- [ ] Run `npm run build`
- [ ] Test build with `npm run preview`
- [ ] Check console for errors
- [ ] Test on mobile device
- [ ] Verify localStorage working
- [ ] Check dark mode functionality
- [ ] Deploy dist folder

## Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [Vite Guide](https://vitejs.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)

---

**Keep this handy while developing! 📝**

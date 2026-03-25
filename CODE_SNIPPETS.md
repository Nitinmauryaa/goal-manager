# 📝 Code Snippets & Patterns Reference

This file contains useful code patterns and snippets you can reference or copy for extending the Goal Manager application.

## 🎯 Common Patterns

### Adding a New Handler Function in App.jsx

```javascript
// Pattern: Handler function
const handleNewAction = (data) => {
  // Perform action
  setGoals([...goals, newItemData]);
  // Save to storage
  saveGoalsToStorage(updatedGoals);
};
```

### Creating a New Component

```javascript
// Pattern: Functional component with props
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function NewComponent({ goalId, onAction }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="card p-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        Component Title
      </h3>
      <button
        onClick={() => onAction(goalId)}
        className="btn-primary mt-4"
      >
        Click Me
      </button>
    </div>
  );
}
```

### Using Conditional Rendering

```javascript
// Pattern 1: Ternary operator
{isLoading ? <Spinner /> : <Content />}

// Pattern 2: Logical &&
{user && <UserProfile user={user} />}

// Pattern 3: Switch statement
{
  status === 'loading' && <Spinner />
  status === 'success' && <Content />
  status === 'error' && <Error />
}
```

### Array Operations

```javascript
// Add item
array.push(newItem);
// or
[newItem, ...array]

// Remove item
array.filter(item => item.id !== idToRemove)

// Update item
array.map(item => item.id === id ? {...item, updated: true} : item)

// Find item
const item = array.find(item => item.id === id)
```

### Form Validation Patterns

```javascript
// Pattern: Form validation
const validateForm = (formData) => {
  const errors = {};

  if (!formData.title?.trim()) {
    errors.title = 'Title is required';
  }

  if (formData.title?.length < 3) {
    errors.title = 'Title must be at least 3 characters';
  }

  if (formData.email && !formData.email.includes('@')) {
    errors.email = 'Invalid email address';
  }

  return errors;
};

// Usage
const handleSubmit = (e) => {
  e.preventDefault();
  const errors = validateForm(formData);
  
  if (Object.keys(errors).length === 0) {
    // Form is valid, proceed
  } else {
    setErrors(errors);
  }
};
```

---

## 🔄 State Management Patterns

### Multiple Related States

```javascript
// Instead of:
const [fName, setFName] = useState('');
const [lName, setLName] = useState('');
const [email, setEmail] = useState('');

// Prefer:
const [formData, setFormData] = useState({
  firstName: '',
  lastName: '',
  email: ''
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: value
  }));
};
```

### Complex State Updates

```javascript
// Updating nested state
setState(prevState => ({
  ...prevState,
  user: {
    ...prevState.user,
    name: 'New Name'
  }
}));

// Multiple updates
setState(prevState => {
  const updated = [...prevState.items];
  updated[index].value = newValue;
  return { items: updated };
});
```

### useEffect Patterns

```javascript
// With dependencies
useEffect(() => {
  // This runs when 'goal' changes
  loadGoalDetails(goal.id);
}, [goal]); // Dependency array

// Cleanup function
useEffect(() => {
  const timer = setInterval(() => {
    // Some action
  }, 1000);

  return () => clearInterval(timer); // Cleanup
}, []);

// Multiple useEffect calls
useEffect(() => {
  // Load data
}, []);

useEffect(() => {
  // Save data
}, [goals]); // Runs when goals change
```

---

## 🧩 Component Patterns

### Modal Component Pattern

```javascript
// Modal that appears/disappears
export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
      <div className="fixed inset-1/4 bg-white dark:bg-gray-800 rounded-lg">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold">{title}</h2>
          <button onClick={onClose}>✕</button>
        </div>
        <div className="p-4">
          {children}
        </div>
      </div>
    </div>
  );
}

// Usage
const [showModal, setShowModal] = useState(false);
<Modal isOpen={showModal} onClose={() => setShowModal(false)}>
  Modal content here
</Modal>
```

### List Component Pattern

```javascript
// Generic list component
export default function List({ items, renderItem, emptyMessage, filter }) {
  const filteredItems = filter ? items.filter(filter) : items;

  if (filteredItems.length === 0) {
    return <p className="text-gray-500">{emptyMessage}</p>;
  }

  return (
    <div className="space-y-4">
      {filteredItems.map(item => (
        <div key={item.id}>
          {renderItem(item)}
        </div>
      ))}
    </div>
  );
}

// Usage
<List
  items={goals}
  renderItem={(goal) => <GoalCard goal={goal} />}
  emptyMessage="No goals found"
  filter={(goal) => !goal.completed}
/>
```

### Form Component Pattern

```javascript
// Reusable form input
export default function FormInput({
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">
        {label} {required && '*'}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`input-field ${error ? 'border-red-500' : ''}`}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

// Usage
<FormInput
  label="Goal Title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
  error={errors.title}
  placeholder="Enter goal title"
  required
/>
```

---

## 🎨 Styling Patterns

### Conditional Classes

```javascript
// Option 1: Template literals
className={`p-4 ${isActive ? 'bg-blue-500' : 'bg-gray-200'}`}

// Option 2: Ternary
className={isActive ? 'bg-blue-500' : 'bg-gray-200'}

// Option 3: Object keys (for multiple classes)
className={[
  'p-4',
  isActive && 'bg-blue-500',
  isHovered && 'shadow-lg'
].filter(Boolean).join(' ')}
```

### Dark Mode Class

```javascript
// Apply dark mode
document.documentElement.classList.add('dark');
document.documentElement.classList.remove('dark');

// Check if dark mode
const isDark = document.documentElement.classList.contains('dark');
```

### Responsive Design

```javascript
// Tailwind responsive classes
<div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
  Responsive columns
</div>

<button className="hidden sm:block">
  Show on mobile and up
</button>

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  Grid layout
</div>
```

---

## 💾 LocalStorage Patterns

### Save to LocalStorage

```javascript
// Save any data
const saveData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save:', error);
  }
};

// Usage
saveData('myGoals', goals);
```

### Load from LocalStorage

```javascript
// Load data with fallback
const loadData = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Failed to load:', error);
    return defaultValue;
  }
};

// Usage
const goals = loadData('myGoals', []);
```

### Clear LocalStorage

```javascript
// Clear specific key
localStorage.removeItem('goals_manager');

// Clear everything
localStorage.clear();

// Check storage size (approximate)
const getStorageSize = () => {
  let size = 0;
  for (let key in localStorage) {
    size += localStorage[key].length + key.length;
  }
  return (size / 1024).toFixed(2) + ' KB';
};

console.log('Storage size:', getStorageSize());
```

---

## 🔗 Useful Functions to Add

### Date Helper Functions

```javascript
// Format date nicely
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

// Check if date is overdue
export const isOverdue = (dueDate) => {
  return new Date(dueDate) < new Date();
};

// Get days until due
export const daysUntilDue = (dueDate) => {
  const now = new Date();
  const due = new Date(dueDate);
  const diff = due - now;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

// Format relative time
export const getTimeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return formatDate(date);
};
```

### String Helper Functions

```javascript
// Truncate text
export const truncate = (text, length = 50) => {
  return text.length > length ? text.slice(0, length) + '...' : text;
};

// Capitalize first letter
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Generate slug from text
export const toSlug = (text) => {
  return text.toLowerCase().replace(/\s+/g, '-');
};

// Check if empty/whitespace
export const isEmpty = (value) => {
  return !value || (typeof value === 'string' && !value.trim());
};
```

### Array Helper Functions

```javascript
// Group array by property
export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    (result[item[key]] = result[item[key]] || []).push(item);
    return result;
  }, {});
};

// Sorting utilities
export const sortByDate = (array) => {
  return [...array].sort((a, b) => new Date(a) - new Date(b));
};

export const sortByProperty = (array, prop, ascending = true) => {
  return [...array].sort((a, b) => {
    if (ascending) return a[prop] > b[prop] ? 1 : -1;
    return a[prop] < b[prop] ? 1 : -1;
  });
};

// Remove duplicates
export const removeDuplicates = (array, key) => {
  return [...new Map(array.map(item => [item[key], item])).values()];
};

// Flatten nested arrays
export const flatten = (array) => {
  return array.reduce((flat, item) => {
    return flat.concat(Array.isArray(item) ? flatten(item) : item);
  }, []);
};
```

---

## ✅ Testing Patterns

### Component Testing Snippet

```javascript
// Example test structure
describe('GoalItem', () => {
  test('renders goal title', () => {
    const goal = { id: 1, title: 'Test Goal' };
    // render and assert
  });

  test('calls onDelete when delete button clicked', () => {
    // setup mock
    // render
    // fire click
    // assert mock was called
  });
});
```

---

## 🐛 Error Handling Patterns

### Try-Catch Pattern

```javascript
const handleOperation = async () => {
  try {
    const data = await fetchData();
    setData(data);
  } catch (error) {
    console.error('Error:', error);
    setError(error.message);
  } finally {
    setLoading(false);
  }
};
```

### Error Boundary Pattern

```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong</h1>;
    }
    return this.props.children;
  }
}
```

---

## 📊 Performance Optimization

### useMemo Example

```javascript
// Memoize expensive computation
const filteredAndSortedGoals = useMemo(() => {
  return goals
    .filter(g => g.title.includes(search))
    .sort((a, b) => a.title.localeCompare(b.title));
}, [goals, search]);
```

### useCallback Example

```javascript
// Memoize callback to prevent unnecessary re-renders
const handleDelete = useCallback((id) => {
  setGoals(goals.filter(g => g.id !== id));
}, [goals]);
```

---

## 🎯 Common Customizations

### Change Primary Color

```javascript
// In tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: '#8B5CF6', // Purple
    }
  }
}

// In components, change 'blue' to 'primary'
<button className="bg-primary hover:bg-primary-600">
```

### Add New Status Type

```javascript
// Update Goal object
{
  id: 'uuid',
  title: 'Goal',
  status: 'pending', // Add this
  priority: 'high',   // Add this
}

// Update GoalItem to display
<div className={`badge badge-${goal.priority}`}>
  {goal.priority}
</div>
```

### Store Additional Fields

```javascript
// Extend goal object
{
  id: generateId(),
  title,
  description,
  dueDate,
  completed: false,
  tags: [],           // New
  category: 'work',   // New
  priority: 1,        // New
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
}
```

---

## 💡 Quick Tips

1. **Always use keys in lists** - Helps React identify which items change
2. **Lift state up** - If multiple components need state, move it to parent
3. **Keep components small** - Easier to understand and test
4. **Use propTypes or TypeScript** - Catch errors early
5. **Separate concerns** - UI, logic, and data separately
6. **Comment complex logic** - Help future developers (including yourself!)
7. **Test on mobile** - Responsive design is important
8. **Use browser devtools** - React DevTools extension is helpful

---

## 🔗 Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [Tailwind CSS Components](https://tailwindcss.com/docs)
- [JavaScript Array Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [ES6+ Cheat Sheet](https://es6.io/)

---

**Use these patterns to extend and improve the Goal Manager!** ✨

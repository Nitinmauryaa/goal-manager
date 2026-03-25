# 🎯 Goal Manager - A Modern React Application

A beautiful, fully-featured goal management application built with React, Vite, and Tailwind CSS. Track your goals, mark them as complete, and watch your progress grow!

## ✨ Features

### Core Features
- ✅ **Add Goals** - Create new goals with title, description, and due date
- ✅ **Display Goals** - View all goals in a clean card-based layout
- ✅ **Mark Complete** - Check off goals as you achieve them
- ✅ **Delete Goals** - Remove goals you no longer need
- ✅ **Edit Goals** - Update goal details anytime
- ✅ **Filter Goals** - View All, Completed, or Pending goals
- ✅ **Persistent Storage** - All goals are saved in localStorage

### Extra Features
- 🎨 **Dark Mode** - Toggle between light and dark themes
- 📅 **Due Dates** - Set deadlines for your goals
- 📊 **Progress Tracking** - Visual progress bar showing completion percentage
- 📱 **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- 🔔 **Status Indicators** - See at a glance which goals are overdue or due soon
- ⚡ **Smooth Animations** - Delightful transitions and interactions

### UI Components
- Clean card-based design with hover effects
- Icons from Lucide React for visual appeal
- Form validation with error messages
- Modal dialogs for adding/editing goals
- Progress visualization with animated progress bar
- Filter buttons with goal counts

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3 + PostCSS
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect)
- **Storage**: Browser LocalStorage API
- **Language**: JavaScript (ES6+)

## 📁 Project Structure

```
goal-manager/
├── src/
│   ├── components/
│   │   ├── GoalForm.jsx       # Form for adding/editing goals
│   │   ├── GoalList.jsx       # Container for goal items
│   │   ├── GoalItem.jsx       # Individual goal card component
│   │   └── FilterBar.jsx      # Filter buttons component
│   ├── utils/
│   │   └── storage.js         # LocalStorage utility functions
│   ├── App.jsx                # Main application component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles with Tailwind
├── index.html                 # HTML template
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
├── package.json               # Project dependencies
└── .gitignore                 # Git ignore rules
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory**
```bash
cd /home/nitin/Desktop/1stdevops/goal-manager
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```
The app will open automatically in your browser at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📚 Component Documentation

### App.jsx
Main component that manages:
- Goal state and localStorage persistence
- Filter management
- Dark mode toggle
- Modal visibility for adding/editing goals

### GoalForm.jsx
Modal form component for:
- Adding new goals
- Editing existing goals
- Form validation
- Input handling

### FilterBar.jsx
Display and manage:
- Filter options (All, Pending, Completed)
- Goal counts for each filter
- Active filter highlighting

### GoalList.jsx
Renders:
- List of goals based on selected filter
- Empty state when no goals exist
- Passes callbacks to GoalItem

### GoalItem.jsx
Individual goal card showing:
- Goal title and description
- Due date with remaining days
- Status indicators (overdue, completed, due soon)
- Action buttons (complete, edit, delete)

## 🎨 Styling

The app uses **Tailwind CSS** for styling with:
- Responsive design utilities
- Dark mode support
- Custom component classes in `index.css`
- Smooth transitions and animations

### Custom CSS Classes
- `.btn-primary` - Primary action buttons
- `.btn-secondary` - Secondary action buttons
- `.btn-danger` - Destructive action buttons
- `.btn-success` - Success action buttons
- `.input-field` - Form input styling
- `.card` - Card container styling

## 💾 LocalStorage

Goals are automatically saved to localStorage with the key `goals_manager`.

Each goal object contains:
```javascript
{
  id: "unique_id",
  title: "Goal Title",
  description: "Optional description",
  dueDate: "2024-12-31",
  completed: false,
  createdAt: "ISO timestamp"
}
```

Dark mode preference is saved as `darkMode` boolean value.

## 🎯 Usage Guide

### Adding a Goal
1. Click the "New Goal" button in the header
2. Enter the goal title (required, min 3 characters)
3. Add an optional description
4. Set an optional due date
5. Click "Add Goal"

### Completing a Goal
- Click the circle icon next to a goal to mark it as complete
- Completed goals will show a checkmark and have strikethrough text

### Editing a Goal
- Click the edit icon on a goal card (disabled for completed goals)
- Update the goal details
- Click "Update Goal"

### Deleting a Goal
- Click the trash icon on a goal card
- Confirm deletion

### Filtering Goals
- Use the filter buttons to view:
  - **All**: All goals
  - **Pending**: Incomplete goals only
  - **Completed**: Finished goals only

### Dark Mode
- Click the moon/sun icon in the header to toggle dark mode
- Your preference is saved automatically

### Progress Tracking
- View overall completion percentage
- See "X/Y completed" counter
- Watch the animated progress bar as you complete goals

## 🔧 Utility Functions

### storage.js

#### `getGoalsFromStorage()`
Retrieves all goals from localStorage

#### `saveGoalsToStorage(goals)`
Saves goals array to localStorage

#### `getDarkModePreference()`
Gets dark mode preference from localStorage or system preference

#### `saveDarkModePreference(isDark)`
Saves dark mode preference

#### `generateId()`
Generates a unique ID for new goals

## 🌙 Dark Mode

The app supports system dark mode preference detection:
- On first visit, it checks OS preference
- User preference is saved for future visits
- Smooth transition animations when switching themes

## 📱 Responsive Design

The app is fully responsive:
- **Mobile** (< 640px): Optimized touch targets, stacked layout
- **Tablet** (640px - 1024px): Flexible columns, adjusted spacing
- **Desktop** (> 1024px): Full-width layout, expanded interface

## 🐛 Known Limitations

- Due date validation could be enhanced
- Animation performance on older devices may vary
- LocalStorage has size limits (~5-10MB)

## 🚀 Future Enhancement Ideas

- Task priority levels
- Goal categories/tags
- Recurring goals
- Social sharing
- Goal templates
- Analytics dashboard
- Integration with calendar APIs
- Notification reminders
- Goal collaboration features
- Goal templates library

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 💡 Tips

1. **Use descriptive titles** - Make your goals specific and measurable
2. **Set due dates** - Keep yourself accountable with deadlines
3. **Check regularly** - Review your goals frequently to stay motivated
4. **Break it down** - Create sub-goals for complex objectives
5. **Celebrate wins** - Mark goals as complete to see progress!

## 📞 Support

If you encounter any issues or have suggestions, feel free to create an issue or reach out!

---

**Made with ❤️ • Keep pushing your limits!** 🚀
# goal-manager

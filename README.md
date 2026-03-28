# Expense Tracker - Premium Financial Dashboard

A modern, feature-rich expense tracking web application built with React and Vite. Manage your income, expenses, and financial insights with a clean, professional interface.

## Features

### Core Features
- **Dashboard**: Overview cards showing total balance, income, and expenses
- **Transaction Management**: Add, edit, and delete transactions with categorization
- **Filtering & Search**: Filter by date range, category, and transaction type
- **Charts & Analytics**: 
  - Monthly income vs expense trends
  - Expense breakdown by category
  - Visual insights with charts
- **Dark Mode**: Toggle between light and dark themes
- **Data Persistence**: All data saved to browser LocalStorage

### Advanced Features
- ✨ Premium, minimal design with solid colors
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Smooth animations and transitions
- 🔔 Toast notifications for all actions
- ✅ Form validation with error messages
- 📊 Export transactions to CSV
- 🎯 Keyboard-friendly navigation
- 🧹 Clear all data option with confirmation
- 🔒 Client-side only (no backend required)

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and development server
- **Recharts** - Charts and visualizations
- **Lucide React** - Icons
- **CSS3** - Styling with variables and responsive design
- **LocalStorage API** - Data persistence

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone or download the project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

**Development Mode:**
```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173`

**Production Build:**
```bash
npm run build
```

**Preview Production Build:**
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/           # Layout components (Sidebar, Header)
│   └── ui/               # Reusable UI components (Button, Card, Modal, etc.)
├── context/              # React Context (ToastContext)
├── hooks/                # Custom hooks (useLocalStorage, useTransactions)
├── pages/                # Page components (Dashboard, Transactions, Reports)
├── utils/                # Helper functions and constants
├── App.jsx               # Main App component
├── App.css               # App styles
├── main.jsx              # Entry point
└── global.css            # Global styles and variables

public/                   # Static assets
index.html                # HTML entry point
vite.config.js            # Vite configuration
package.json              # Project dependencies
```

## Usage

### Adding Transactions

1. Click "Add Transaction" button in the Transactions page
2. Fill in the transaction details:
   - Type: Income or Expense
   - Amount: Transaction amount
   - Category: Select a category
   - Title: Short description
   - Date: When the transaction occurred
   - Notes: Optional notes
3. Click "Add Transaction" to save

### Editing Transactions

1. In the Transactions page, click the edit (pencil) icon
2. Modify the details
3. Click "Update Transaction" to save

### Deleting Transactions

1. Click the delete (trash) icon next to the transaction
2. Confirm the deletion

### Filtering Transactions

1. Use the filter options in the Transactions page:
   - **Search**: Find transactions by title or notes
   - **Type**: Filter by Income or Expense
   - **Category**: Filter by transaction category
   - **Date Range**: Filter by start and end date
2. Click "Reset Filters" to clear all filters

### Viewing Reports

1. Navigate to the Reports page
2. View charts and insights:
   - Income vs Expenses pie chart
   - Category breakdown
   - Monthly trends
   - Summary statistics
3. Click "Export CSV" to download all transactions

### Dark Mode

Click the moon/sun icon in the sidebar to toggle dark mode. Your preference is saved automatically.

## Features Overview

### Dashboard
- Real-time overview of financial status
- Recent transactions list
- Quick access to add new transactions

### Transactions
- Complete transaction management
- Advanced filtering and search
- Bulk operations (clear all)
- Form validation
- Empty state handling

### Reports
- Visual insights with charts
- Monthly trends analysis
- Category-wise expense breakdown
- Export data in CSV format
- Financial metrics and ratios

## Customization

### Color Scheme
Edit the CSS variables in `src/global.css` to customize colors:

```css
:root {
  --color-primary: #2563eb;
  --color-success: #10b981;
  --color-danger: #ef4444;
  --color-warning: #f59e0b;
  /* ... more variables */
}
```

### Categories
Modify categories in `src/utils/helpers.js`:

```javascript
export const CATEGORIES = [
  { id: 'food', label: 'Food & Dining', icon: '🍽️' },
  // ... add more categories
]
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lightweight bundle (~200KB minified + gzipped)
- Fast development server with Vite
- Optimized responsive design
- Smooth animations (60fps)

## Data Storage

All data is stored in the browser's LocalStorage:
- No server required
- No external API calls
- Data persists across sessions
- Data is lost if browser storage is cleared (use export before clearing)

## Best Practices

1. **Regular Exports**: Export your data periodically using the CSV export feature
2. **Browser Limitation**: LocalStorage has size limits (~5-10MB). With normal usage, this isn't an issue
3. **Data Backup**: Keep backups of exported CSV files
4. **Clear Data Carefully**: Use the "Clear All" action only when necessary

## Privacy

- 100% client-side application
- No data sent to any server
- No tracking or analytics
- Your data stays in your browser

## Contributing

Feel free to fork, modify, and use this project for your needs!

## License

Open source - feel free to use and modify

## Support

For issues or questions:
1. Check the project structure
2. Review helper functions in `src/utils/helpers.js`
3. Check browser console for errors
4. Verify LocalStorage is enabled in your browser

## Future Enhancements

- Budget tracking and alerts
- Recurring transactions
- Multiple currency support
- Cloud sync option
- Mobile app version
- Advanced analytics
- API integration
- User authentication

---

Built with ❤️ using React and Vite

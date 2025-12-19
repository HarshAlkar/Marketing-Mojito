# Smart Course Finder - Project Documentation

## 📋 Project Overview

**Smart Course Finder** is a clean, professional, and responsive React mini application that helps users quickly find relevant online courses using search and category filters.

## 🛠️ Tech Stack

- **React** with Vite
- **Functional Components** only
- **React Hooks** (useState, useEffect)
- **Plain CSS** (no heavy UI libraries)

## 📁 Project Structure

```
reactIntern/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx          # Search input component
│   │   ├── CategoryFilter.jsx     # Category dropdown filter
│   │   ├── CourseList.jsx         # Course list container
│   │   ├── CourseCard.jsx         # Individual course card
│   │   └── QuoteCard.jsx          # Learning tip card (API integration)
│   ├── data/
│   │   └── courses.json           # Course data (15 courses)
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # Application styles
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Global styles
├── package.json
├── vite.config.js
└── index.html
```

## ✨ Features

### 1. Course Display
- Displays 15 courses from local JSON file
- Each course includes:
  - **id**: Unique identifier
  - **title**: Course name
  - **category**: Frontend, Backend, Design, or Programming
  - **level**: Beginner, Intermediate, or Advanced
  - **duration**: Hours required

### 2. Search Functionality
- Real-time search filtering
- Searches by course title or category
- Case-insensitive search

### 3. Category Filter
- Dropdown filter with options:
  - All
  - Frontend
  - Backend
  - Design
  - Programming
- Works in combination with search

### 4. API Integration
- Fetches motivational quotes from **Quotable API**
- Endpoint: `https://api.quotable.io/random`
- Displays in "Learning Tip" card at the top
- Includes fallback quotes if API fails
- Proper loading and error states

### 5. Level Badges
- Color-coded badges on each course card:
  - 🟢 **Beginner** (Green)
  - 🟠 **Intermediate** (Orange)
  - 🔴 **Advanced** (Pink)

### 6. UI/UX Features
- Clean, modern layout
- Smooth CSS transitions
- Hover effects on course cards (scale and shadow)
- Clear empty state: "No courses found"
- Professional spacing and typography

### 7. Responsive Design
- **Desktop**: Grid layout with multiple columns
- **Tablet**: Adaptive grid
- **Mobile (414px)**: Stacked cards with comfortable spacing
- Fully responsive across all screen sizes

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 📦 Component Details

### App.jsx
- Main container component
- Manages search query and category filter state
- Filters courses based on both search and category
- Uses derived state (no unnecessary re-renders)

### SearchBar.jsx
- Controlled input component
- Real-time search filtering
- Placeholder text for user guidance

### CategoryFilter.jsx
- Dropdown select component
- Filters courses by category
- Includes "All" option to show all courses

### CourseList.jsx
- Renders list of filtered courses
- Displays empty state when no courses match
- Uses grid layout for responsive display

### CourseCard.jsx
- Individual course card component
- Displays course title, level badge, category, and duration
- Color-coded level badges
- Smooth hover transitions

### QuoteCard.jsx
- Fetches motivational quote from Quotable API
- Displays in "Learning Tip" card at top of page
- Includes fallback quotes if API fails
- Handles loading and error states gracefully

## 🎨 Styling

- **Plain CSS** (no frameworks)
- **CSS Grid** for responsive layouts
- **Flexbox** for component alignment
- **Smooth transitions** on interactive elements
- **Color-coded badges** for course levels
- **Gradient background** for quote card
- **Hover effects** with transform and shadow

## 📊 Sample Course Data

The `courses.json` file contains 15 sample courses across 4 categories:
- **Frontend**: 5 courses
- **Backend**: 4 courses
- **Design**: 3 courses
- **Programming**: 3 courses

Each course has different levels (Beginner, Intermediate, Advanced) and durations ranging from 8 to 22 hours.

## 🌐 API Integration

### Quotable API
- **Endpoint**: `https://api.quotable.io/random`
- **Method**: GET
- **Response**: JSON with `content` and `author` fields
- **Fallback**: Static quotes if API fails
- **Timeout**: 8 seconds

### Error Handling
- Network errors handled gracefully
- Fallback quotes displayed if API unavailable
- Loading state shown during fetch
- User-friendly error messages

## 🚢 Deployment

### Deploy to Vercel

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Smart Course Finder"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New Project"
   - Import your repository
   - Vercel auto-detects Vite settings
   - Click "Deploy"

3. **Vercel Auto-Configuration:**
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Deploy to Netlify

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder, OR
   - Connect to GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`

## ✅ Checklist

### Code Quality ✓
- [x] Functional components only
- [x] React hooks (useState, useEffect)
- [x] Meaningful variable names
- [x] Clean, readable code
- [x] No unnecessary complexity
- [x] Proper comments

### Features ✓
- [x] Course list from JSON
- [x] Search by title/category
- [x] Category filter dropdown
- [x] API integration (Quotable)
- [x] Level badges (color-coded)
- [x] Loading/error states
- [x] Empty state message

### UI/UX ✓
- [x] Clean, modern design
- [x] Smooth transitions
- [x] Hover effects
- [x] Professional spacing
- [x] Readable typography
- [x] Learning tip card at top

### Responsiveness ✓
- [x] Desktop layout (grid)
- [x] Tablet layout (adaptive)
- [x] Mobile layout (414px)
- [x] No fixed widths
- [x] Comfortable spacing

### Deployment ✓
- [x] No hardcoded API keys
- [x] Production-ready build
- [x] Deployment instructions included

## 📝 Notes

- The app uses modern React patterns (functional components, hooks)
- All styling is done with plain CSS (no external frameworks)
- API calls include proper error handling and fallbacks
- Search and filter work together seamlessly
- The codebase is production-ready and follows best practices
- No unnecessary dependencies or libraries

## 🎯 Key Highlights

1. **Clean Architecture**: Well-organized component structure
2. **Performance**: Efficient filtering without unnecessary re-renders
3. **User Experience**: Intuitive search and filter combination
4. **Visual Design**: Professional appearance with smooth animations
5. **Reliability**: Fallback mechanisms for API failures
6. **Accessibility**: Semantic HTML and proper labels

---

**Built with ❤️ for internship assignment**


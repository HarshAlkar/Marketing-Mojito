# Course Finder - Project Documentation

## 1. Complete Source Code (File-by-File)

### Folder Structure
```
reactIntern/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── CourseCard.jsx
│   │   ├── CourseList.jsx
│   │   └── QuoteBox.jsx
│   ├── data/
│   │   └── courses.json
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── index.html
```

---

## 2. Sample Course JSON Data

**Location:** `src/data/courses.json`

The JSON file contains 12 sample courses with the following structure:
- `id`: Unique identifier (number)
- `courseName`: Name of the course (string)
- `category`: Course category (string)
- `description`: Short description of the course (string)

**Categories included:**
- Web Development
- Programming
- Data Science
- Design
- Mobile Development
- DevOps
- Security

---

## 3. Public API Used

**API Name:** Type.fit Quotes API

**Endpoint:** `https://type.fit/api/quotes`

**Description:** A free, reliable API that returns an array of motivational quotes. The app randomly selects one quote from the array.

**Data Retrieved:**
- `text`: The quote text
- `author`: The author's name (or "Unknown" if not available)

**Implementation:** The API is called in `QuoteBox.jsx` using `fetch()` inside a `useEffect` hook. It fetches all quotes and randomly selects one when the component mounts. Includes timeout handling (10 seconds) and proper error handling for network issues.

---

## 4. Steps to Deploy on Vercel

### Prerequisites:
1. GitHub account
2. Vercel account (free tier available)

### Deployment Steps:

1. **Build the project locally (optional test):**
   ```bash
   npm run build
   ```

2. **Push code to GitHub:**
   - Create a new repository on GitHub
   - Initialize git (if not already):
     ```bash
     git init
     git add .
     git commit -m "Initial commit: Course Finder app"
     git branch -M main
     git remote add origin <your-github-repo-url>
     git push -u origin main
     ```

3. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"
   - Wait for deployment to complete

4. **Verify Deployment:**
   - Vercel will provide a live URL (e.g., `your-app.vercel.app`)
   - Visit the URL to verify the app works correctly
   - Test search functionality and API integration

### Vercel Configuration (Auto-detected):
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

---

## 5. Final Checklist Before Submission

### Code Quality ✓
- [x] All components are functional components
- [x] Only React hooks (useState, useEffect) are used
- [x] No unnecessary libraries installed
- [x] Clean, readable code with meaningful names
- [x] No linting errors

### Component Structure ✓
- [x] App.jsx - Main layout and state management
- [x] SearchBar.jsx - Controlled input component
- [x] CourseList.jsx - Renders list of courses
- [x] CourseCard.jsx - Single course card component
- [x] QuoteBox.jsx - Displays API data

### Functionality ✓
- [x] Course list displays from local JSON
- [x] Search bar filters by course name (case-insensitive)
- [x] Search bar filters by category (case-insensitive)
- [x] Public API integration (Quotable API)
- [x] API data fetched using fetch() in useEffect
- [x] Loading and error states handled

### UI/UX ✓
- [x] Clean and minimal design
- [x] Search bar at the top
- [x] Courses in card layout
- [x] Quote section is subtle
- [x] Clear spacing and readable typography
- [x] Hover effects on cards

### Responsiveness ✓
- [x] Desktop layout optimized for 1600x900
- [x] Mobile layout optimized for 414px width
- [x] Uses Flexbox/Grid (no fixed widths)
- [x] Mobile-friendly card stacking
- [x] Responsive typography and spacing

### Data Structure ✓
- [x] Each course has: id, courseName, category, description
- [x] JSON data is properly structured
- [x] 12 sample courses provided

### Technical Requirements ✓
- [x] Vite + React setup
- [x] Plain CSS (no Tailwind)
- [x] State stored in App.jsx
- [x] Filtering uses derived state
- [x] Props passed cleanly between components

---

## 6. How to Run Locally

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

---

## 7. Key Features

- **Real-time Search:** Filters courses as you type
- **Dual Filtering:** Searches both course name and category
- **Case-Insensitive:** Works regardless of letter case
- **API Integration:** Displays motivational quotes from Quotable API
- **Responsive Design:** Works seamlessly on desktop and mobile
- **Clean UI:** Minimal, professional design
- **Error Handling:** Graceful handling of API failures

---

## 8. Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Notes

- The app uses modern React patterns (functional components, hooks)
- All styling is done with plain CSS (no external CSS frameworks)
- The API call includes proper error handling
- The search functionality is performant and updates in real-time
- The codebase is production-ready and follows best practices


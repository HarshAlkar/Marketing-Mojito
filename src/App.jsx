import { useState } from 'react';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import CourseList from './components/CourseList';
import QuoteCard from './components/QuoteCard';
import coursesData from './data/courses.json';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter courses based on search query and selected category
  const filteredCourses = coursesData.filter((course) => {
    // Category filter
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    
    // Search filter (by title or category)
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      course.title.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query);
    
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      {/* Hero Section - Constrained and centered */}
      <div className="hero-section">
        <header className="app-header">
          <h1>Smart Course Finder</h1>
          <p className="subtitle">Discover your next learning journey</p>
        </header>

        {/* Search and Filter Section - Primary focus */}
        <div className="filters-section">
          <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <CategoryFilter 
            selectedCategory={selectedCategory} 
            onCategoryChange={setSelectedCategory} 
          />
        </div>

        {/* Quote - Secondary element below search */}
        <QuoteCard />
      </div>

      {/* Course List */}
      <main className="app-main">
        <CourseList courses={filteredCourses} />
      </main>
    </div>
  );
}

export default App;

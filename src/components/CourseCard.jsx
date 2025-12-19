function CourseCard({ course }) {
  // Color coding for level badges
  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'level-beginner';
      case 'Intermediate':
        return 'level-intermediate';
      case 'Advanced':
        return 'level-advanced';
      default:
        return 'level-beginner';
    }
  };

  return (
    <div className="course-card">
      <div className="course-header">
        <h3 className="course-title">{course.title}</h3>
        <span className={`level-badge ${getLevelColor(course.level)}`}>
          {course.level}
        </span>
      </div>
      <div className="course-meta">
        <span className="course-category">{course.category}</span>
        <span className="course-duration">⏱ {course.duration} hours</span>
      </div>
    </div>
  );
}

export default CourseCard;

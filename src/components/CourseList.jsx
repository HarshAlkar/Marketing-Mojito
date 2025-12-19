import CourseCard from './CourseCard';

function CourseList({ courses }) {
  const courseCount = courses.length;

  return (
    <>
      {/* Result count */}
      <div className="result-count">
        Showing {courseCount} {courseCount === 1 ? 'course' : 'courses'}
      </div>

      {/* Course grid or empty state */}
      {courseCount === 0 ? (
        <div className="no-results">
          <p>No courses found. Try adjusting your search or filter.</p>
        </div>
      ) : (
        <div className="course-list">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </>
  );
}

export default CourseList;

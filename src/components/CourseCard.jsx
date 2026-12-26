function CourseCard({ course, addCourse, isSelected }) {
  return (
    <div className="course-card">

      <div className="course-icon">EDU</div>

      <span className="course-category">{course.category}</span>

      <h3>{course.name}</h3>

      <p>{course.description}</p>

      <div className="course-footer">
        <span>{course.duration}</span>

        <button
          onClick={() => addCourse(course)}
          disabled={isSelected}
        >
          {isSelected ? "Selected" : "Add Course"}
        </button>
      </div>

    </div>
  );
}

export default CourseCard;
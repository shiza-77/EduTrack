
import { useContext, useState } from "react";
import { CourseContext } from "../context/CourseContext";
import CourseCard from "../components/CourseCard";

function Courses() {
  const { selectedCourses, addCourse, removeCourse } =
    useContext(CourseContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [courseName, setCourseName] = useState("");
  const [description, setDescription] = useState("");

  const [courses, setCourses] = useState([
    {
      id: 1,
      name: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React.",
      duration: "3 Months",
      category: "Development"
    },
    {
      id: 2,
      name: "Artificial Intelligence",
      description: "Learn AI concepts and Machine Learning.",
      duration: "4 Months",
      category: "Technology"
    },
    {
      id: 3,
      name: "Database Systems",
      description: "Learn SQL and database management.",
      duration: "2 Months",
      category: "Computer Science"
    },
    {
      id: 4,
      name: "Computer Networks",
      description: "Learn networking and communication.",
      duration: "3 Months",
      category: "Computer Science"
    },
    {
      id: 5,
      name: "Python Programming",
      description: "Learn Python programming fundamentals.",
      duration: "3 Months",
      category: "Programming"
    },
    {
      id: 6,
      name: "Cyber Security",
      description: "Learn the basics of digital security.",
      duration: "4 Months",
      category: "Technology"
    }
  ]);

  const categories = [
    "All",
    "Development",
    "Technology",
    "Computer Science",
    "Programming"
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!courseName.trim() || !description.trim()) return;

    const newCourse = {
      id: Date.now(),
      name: courseName.trim(),
      description: description.trim(),
      duration: "3 Months",
      category: "Programming"
    };

    setCourses([...courses, newCourse]);
    setCourseName("");
    setDescription("");
  };

  return (
    <div className="container">

      <div className="welcome-section">
        <p className="small-heading">ACADEMIC DEPARTMENT</p>
        <h1>Explore Our Courses</h1>
        <p>Discover programs and manage your academic selections.</p>
      </div>

      <div className="stats">
        <div className="stat-card">
          <span>Available Courses</span>
          <h2>{courses.length}</h2>
          <p>Programs in catalog</p>
        </div>

        <div className="stat-card">
          <span>Selected Courses</span>
          <h2>{selectedCourses.length}</h2>
          <p>Your selected programs</p>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Available Courses</h2>
          <p>Find the right course for your learning journey</p>
        </div>
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="category-filters">
        {categories.map((item) => (
          <button
            key={item}
            className={
              category === item
                ? "category-btn active-category"
                : "category-btn"
            }
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="course-list">
        {filteredCourses.length === 0 ? (
          <p className="empty-message">No courses found.</p>
        ) : (
          filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              addCourse={addCourse}
              isSelected={
                selectedCourses.find(
                  (item) => item.id === course.id
                ) !== undefined
              }
            />
          ))
        )}
      </div>

      <div className="section-heading">
        <div>
          <h2>Add New Course</h2>
          <p>Add a new program to the course catalog</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="course-form">

        <label>Course Name</label>
        <input
          type="text"
          placeholder="Enter course name"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          required
        />

        <label>Course Description</label>
        <input
          type="text"
          placeholder="Enter course description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">Add Course</button>
      </form>

      <div className="section-heading">
        <div>
          <h2>Selected Courses</h2>
          <p>Manage your selected academic programs</p>
        </div>
      </div>

      {selectedCourses.length === 0 ? (
        <div className="empty-message">
          You have not selected any courses.
        </div>
      ) : (
        <div className="selected-list">
          {selectedCourses.map((course) => (
            <div className="selected-course" key={course.id}>
              <div>
                <strong>{course.name}</strong>
                <p>{course.duration}</p>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeCourse(course.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Courses;


import { useEffect, useState, useContext } from "react";
import { CourseContext } from "../context/CourseContext";

function Dashboard() {
  const { selectedCourses } = useContext(CourseContext);

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const availableCourses = 6;

  useEffect(() => {
    const getStudents = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const data = await response.json();

        const names = [
          "Ali", "Imran", "Sara",
          "Alina", "Ahmed", "Maryam"
        ];

        const emails = [
          "ali.khan@gmail.com",
          "imran@gmail.com",
          "sara.ali@icloud.com",
          "alinaumar@gmail.com",
          "ahmed@yahoo.com",
          "maryam@outlook.com"
        ];

        const cities = [
          "Islamabad", "Rawalpindi", "Lahore",
          "Karachi", "Peshawar", "Multan"
        ];

        const updatedStudents = data.slice(0, 6).map(
          (student, index) => ({
            ...student,
            name: names[index],
            email: emails[index],
            address: {
              ...student.address,
              city: cities[index]
            }
          })
        );

        setStudents(updatedStudents);
      } catch (err) {
        console.log(err);
        setError("Unable to load student records.");
      } finally {
        setLoading(false);
      }
    };

    getStudents();
  }, []);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase()) ||
    student.address.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <div className="welcome-section">
        <p className="small-heading">ACADEMIC OVERVIEW</p>
        <h1>Welcome to EduTrack</h1>
        <p>Your academic journey, organized in one place.</p>
      </div>

      <div className="stats">

        <div className="stat-card">
          <span>Total Students</span>
          <h2>{students.length}</h2>
          <p>Registered student records</p>
        </div>

        <div className="stat-card">
          <span>Available Courses</span>
          <h2>{availableCourses}</h2>
          <p>Courses in our catalog</p>
        </div>

        <div className="stat-card">
          <span>Selected Courses</span>
          <h2>{selectedCourses.length}</h2>
          <p>Your enrolled courses</p>
        </div>

      </div>

      <div className="section-heading">
        <div>
          <h2>Student Records</h2>
          <p>Manage and search student information</p>
        </div>
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="Search by name, email or city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading student records...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="student-list">

          {filteredStudents.length === 0 ? (
            <p className="empty-message">No students found.</p>
          ) : (
            filteredStudents.map((student) => (
              <div className="student-card" key={student.id}>

                <div className="student-avatar">
                  {student.name.charAt(0)}
                </div>

                <div className="student-info">
                  <h3>{student.name}</h3>
                  <p>{student.email}</p>
                  <small>{student.address.city}</small>
                </div>

              </div>
            ))
          )}

        </div>
      )}

      <div className="section-heading">
        <div>
          <h2>My Selected Courses</h2>
          <p>Your currently selected courses</p>
        </div>
      </div>

      {selectedCourses.length === 0 ? (
        <div className="empty-message">
          No courses selected yet. Visit Courses to explore programs.
        </div>
      ) : (
        <div className="selected-list">
          {selectedCourses.map((course) => (
            <div className="selected-course" key={course.id}>
              <strong>{course.name}</strong>
              <span>{course.duration}</span>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Dashboard;

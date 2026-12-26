import { createContext, useState } from "react";

export const CourseContext = createContext();

export function CourseProvider({ children }) {
  const [selectedCourses, setSelectedCourses] = useState([]);

  const addCourse = (course) => {
    const exists = selectedCourses.find(
      (item) => item.id === course.id
    );

    if (!exists) {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const removeCourse = (id) => {
    setSelectedCourses(
      selectedCourses.filter((course) => course.id !== id)
    );
  };

  return (
    <CourseContext.Provider
      value={{ selectedCourses, addCourse, removeCourse }}
    >
      {children}
    </CourseContext.Provider>
  );
}
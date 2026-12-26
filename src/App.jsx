
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />
      </Routes>

      <footer className="footer">
        <h3>EduTrack</h3>
        <p>Your Academic Journey, Organized.</p>
        <p>Academic Management System</p>
        <p>© 2026 EduTrack. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;

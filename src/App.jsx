import { useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";

import studentsData from "./data/students";

import "./App.css";

function App() {
  const [students] = useState(studentsData);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students.filter((student) => {
    const nameMatch = student.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const courseMatch = student.course
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return nameMatch || courseMatch;
  });

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="intro">
          <p className="eyebrow">WELCOME TO OUR COMMUNITY</p>

          <h1>Meet Our Students</h1>

          <p>
            Discover and connect with members of our
            React bootcamp community.
          </p>
        </section>

        <section className="directory-section">
          <div className="directory-heading">
            <div>
              <h2>Student Directory</h2>

              <p>
                Explore our learning community.
              </p>
            </div>

            <span className="student-count">
              {filteredStudents.length} Students
            </span>
          </div>

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <StudentList students={filteredStudents} />
        </section>
      </main>

      <footer className="footer">
        React Bootcamp Directory · Built with React
      </footer>
    </div>
  );
}

export default App;
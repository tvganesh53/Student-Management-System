
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Users, GraduationCap, UserPlus, Search, Pencil,
  Trash2, X, RefreshCw, LayoutDashboard
} from "lucide-react";
import "./App.css";

const API = "http://localhost:5000/api/students";

const emptyForm = {
  name: "",
  email: "",
  course: "",
  age: ""
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getStudents = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(API);
      const result = response.data;

      const list = Array.isArray(result)
        ? result
        : result.students || result.data || result.results || [];

      setStudents(Array.isArray(list) ? list : []);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load students. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    return students.filter((student) =>
      [student.name, student.email, student.course]
        .some((value) =>
          String(value || "").toLowerCase().includes(search.toLowerCase())
        )
    );
  }, [students, search]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      ...form,
      age: Number(form.age)
    };

    try {
      if (editingId !== null) {
        await axios.put(`${API}/${editingId}`, payload);
      } else {
        await axios.post(API, payload);
      }

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      await getStudents();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save student. Check the entered details.");
    }
  };

  const editStudent = (student) => {
    setForm({
      name: student.name || "",
      email: student.email || "",
      course: student.course || "",
      age: student.age ?? ""
    });

    setEditingId(student.id ?? student.student_id);
    setShowForm(true);
  };

  const deleteStudent = async (student) => {
    const id = student.id ?? student.student_id;
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      await getStudents();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete student.");
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="brand">Student<span>Hub</span></h2>
        <div className="side-link active">
          <LayoutDashboard size={19} /> Dashboard
        </div>
        <div className="side-link">
          <GraduationCap size={19} /> Students
        </div>
        <div className="sidebar-footer">Student Management System</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">MANAGEMENT / OVERVIEW</p>
            <h1>Student Dashboard</h1>
          </div>
          <button className="primary-btn" onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}>
            <UserPlus size={18} /> Add Student
          </button>
        </header>

        {error && (
          <div className="error">
            {error}
            <button onClick={() => setError("")}><X size={16} /></button>
          </div>
        )}

        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon purple"><Users /></div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue"><GraduationCap /></div>
            <p>Courses</p>
            <h2>{new Set(students.map(s => s.course).filter(Boolean)).size}</h2>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><UserPlus /></div>
            <p>Recently Added</p>
            <h2>{students.length ? "Active" : "0"}</h2>
          </div>
        </section>

        <section className="content-card">
          <div className="table-heading">
            <div>
              <h2>Student Records</h2>
              <p>Manage and organize your student information</p>
            </div>
            <button className="refresh-btn" onClick={getStudents}>
              <RefreshCw size={16} /> Refresh
            </button>
          </div>

          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search by name, email or course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>STUDENT NAME</th>
                  <th>EMAIL</th>
                  <th>COURSE</th>
                  <th>AGE</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="empty">Loading students...</td></tr>
                ) : filteredStudents.length === 0 ? (
                  <tr><td colSpan="6" className="empty">No students found.</td></tr>
                ) : (
                  filteredStudents.map((student, index) => (
                    <tr key={student.id ?? student.student_id ?? index}>
                      <td>#{student.id ?? student.student_id ?? "-"}</td>
                      <td className="student-name">{student.name}</td>
                      <td>{student.email}</td>
                      <td><span className="course-tag">{student.course}</span></td>
                      <td>{student.age}</td>
                      <td>
                        <div className="actions">
                          <button className="edit-btn" onClick={() => editStudent(student)} title="Edit">
                            <Pencil size={16} />
                          </button>
                          <button className="delete-btn" onClick={() => deleteStudent(student)} title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            Showing {filteredStudents.length} of {students.length} students
          </div>
        </section>
      </main>

      {showForm && (
        <div className="modal-backdrop">
          <div className="modal">
            <div className="modal-heading">
              <div>
                <h2>{editingId !== null ? "Edit Student" : "Add New Student"}</h2>
                <p>Enter the student details below</p>
              </div>
              <button className="close-btn" onClick={closeForm}><X /></button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={handleChange}
                placeholder="Enter student name" required />

              <label>Email Address</label>
              <input name="email" type="email" value={form.email}
                onChange={handleChange} placeholder="student@example.com" required />

              <label>Course</label>
              <input name="course" value={form.course} onChange={handleChange}
                placeholder="Enter course name" required />

              <label>Age</label>
              <input name="age" type="number" min="1" max="100"
                value={form.age} onChange={handleChange} placeholder="Enter age" required />

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={closeForm}>Cancel</button>
                <button type="submit" className="primary-btn">
                  {editingId !== null ? "Update Student" : "Save Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

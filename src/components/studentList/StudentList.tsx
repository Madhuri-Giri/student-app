import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { decryptData } from "../../utils/crypto";
import "./StudentList.css";

export interface Student {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  address: string;
  course: string;
  password: string;
}

const StudentList: React.FC = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/students");
      setStudents(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching students:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await axios.delete(`http://localhost:5000/students/${id}`);
      setStudents(students.filter((s) => s.id !== id));
    } catch (err) {
      console.error("Error deleting student:", err);
      alert("Delete failed");
    }
  };

  return (
    <div className="StudentMain">
      <div className="StudentContent">
        <div className="student-header">
          <h3 className="student-title">📋 Student List</h3>
          <button
            className="student-add-btn"
            onClick={() => navigate("/student-form")}
          >
            <i className="bi bi-plus-circle"></i> Add Student
          </button>
        </div>

        <div className="table-responsive">
          {loading ? (
            <p>Loading students...</p>
          ) : students.length === 0 ? (
            <p className="no-data">No students found</p>
          ) : (
            <table className="student-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>DOB</th>
                  <th>Gender</th>
                  <th>Course</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, index) => (
                  <tr key={s.id}>
                    <td>{index + 1}</td>
                    <td>{s.fullName}</td>
                    <td>{s.email}</td>
                    <td>{s.phone}</td>
                    <td>{s.dob}</td>
                    <td>{s.gender}</td>
                    <td>{s.course}</td>
                    <td>
                      <button
                        className="btn-view"
                        onClick={() =>
                          navigate(`/student-form/${s.id}?mode=view`)
                        }
                      >
                        <i className="bi bi-eye"></i>
                      </button>
                      <button
                        className="btn-edit"
                        onClick={() =>
                          navigate(`/student-form/${s.id}?mode=edit`)
                        }
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(s.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentList;

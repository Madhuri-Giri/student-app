import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import axios from "axios";
import { encryptData, decryptData } from "../../utils/crypto";
import "./StudentForm.css";

interface Student {
  id?: number;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  address: string;
  course: string;
  password: string;
}

const StudentForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const mode = new URLSearchParams(location.search).get("mode"); // view / edit / null
  const isView = mode === "view";
  const isEdit = mode === "edit";

  const [student, setStudent] = useState<Student>({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    address: "",
    course: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  // Protect route
  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    if (!user) {
      navigate("/");
    }
  }, [navigate]);

  // Fetch existing student for edit/view
  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:5000/students/${id}`)
        .then((res) => {
          const data = res.data;
          if (data.password) data.password = decryptData(data.password);
          setStudent(data);
        })
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const payload = { ...student, password: encryptData(student.password) };

      if (isEdit && id) {
        await axios.put(`http://localhost:5000/students/${id}`, payload);
      } else {
        await axios.post("http://localhost:5000/students", payload);
      }

      navigate("/student-list");
    } catch (err) {
      console.error(err);
      alert("Error saving student");
    }
  };

  return (
    <div className="SignUp-main">
      <div className="Signup-content shadow-lg">
        <h5 className="text-center">{isView ? "View Student" : isEdit ? "Edit Student" : "Add Student"}</h5>
        <form onSubmit={handleSubmit}>
          <div className="row">
            {/* Full Name */}
            <div className="col-md-6">
              <div className="signup-input mt-3">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={student.fullName}
                  onChange={handleChange}
                  required
                  disabled={isView}
                />
              </div>
            </div>

            {/* Email */}
            <div className="col-md-6">
              <div className="signup-input mt-3">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={student.email}
                  onChange={handleChange}
                  required
                  disabled={isView}
                />
              </div>
            </div>

            {/* Phone */}
            <div className="col-md-6">
              <div className="signup-input mt-3">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={student.phone}
                  onChange={handleChange}
                  required
                  disabled={isView}
                />
              </div>
            </div>

            {/* DOB */}
            <div className="col-md-6">
              <div className="signup-input mt-3">
                <input
                  type="date"
                  name="dob"
                  value={student.dob}
                  onChange={handleChange}
                  required
                  disabled={isView}
                />
              </div>
            </div>

            {/* Gender */}
            <div className="col-md-6">
              <div className="signup-input mt-3">
                <select name="gender" value={student.gender} onChange={handleChange} required disabled={isView}>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Course */}
            <div className="col-md-6">
              <div className="signup-input mt-3">
                <input
                  type="text"
                  name="course"
                  placeholder="Course Enrolled"
                  value={student.course}
                  onChange={handleChange}
                  required
                  disabled={isView}
                />
              </div>
            </div>

            {/* Address */}
            <div className="col-md-12">
              <div className="signup-input mt-3">
                <textarea
                  name="address"
                  placeholder="Address"
                  rows={2}
                  value={student.address}
                  onChange={handleChange}
                  required
                  disabled={isView}
                ></textarea>
              </div>
            </div>

            {/* Password */}
            {!isView && (
              <div className="col-md-12">
                <div className="signup-input password-box mt-3">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={student.password}
                    onChange={handleChange}
                    required
                  />
                  <span className="signup-eye-icon" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <i className="bi bi-eye"></i> : <i className="bi bi-eye-slash"></i>}
                  </span>
                </div>
              </div>
            )}
          </div>

          {!isView && (
            <div className="signup-btn mt-4">
              <button type="submit">{isEdit ? "Update Student" : "Add Student"}</button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default StudentForm;

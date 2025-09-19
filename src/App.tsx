import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginForm from "./components/loginForm/LoginForm";
import StudentForm from "./components/studentForm/StudentForm";
import StudentList from "./components/studentList/StudentList";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginForm />} />
          <Route path="/student-form" element={<StudentForm />} />
          <Route path="/student-list" element={<StudentList />} />
          <Route path="/student-form/:id" element={<StudentForm />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

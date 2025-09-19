import axios from "axios";

const API_URL = "http://localhost:5000";

export const fetchStudents = () => axios.get(`${API_URL}/students`);
export const addStudent = (student: any) => axios.post(`${API_URL}/students`, student);
export const updateStudent = (id: number, student: any) => axios.put(`${API_URL}/students/${id}`, student);
export const deleteStudent = (id: number) => axios.delete(`${API_URL}/students/${id}`);
export const fetchUsers = () => axios.get(`${API_URL}/users`);

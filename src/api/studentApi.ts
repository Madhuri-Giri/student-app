import axios from "axios";

const BASE_URL = "http://localhost:5000/students";

export const getStudents = () => axios.get(BASE_URL);
export const addStudent = (student: any) => axios.post(BASE_URL, student);
export const updateStudent = (id: number, student: any) =>
    axios.put(`${BASE_URL}/${id}`, student);
export const deleteStudent = (id: number) =>
    axios.delete(`${BASE_URL}/${id}`);

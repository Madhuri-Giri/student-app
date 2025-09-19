import axios from "axios";

const BASE_URL = "http://localhost:5000/users";

export const login = async (email: string, password: string) => {
    const CryptoJS = (await import("crypto-js")).default;
    const encryptedPassword = CryptoJS.SHA256(password).toString();
    const res = await axios.get(`${BASE_URL}?email=${email}&password=${encryptedPassword}`);
    return res.data[0]; // returns user object if found
};

import CryptoJS from "crypto-js";

const SECRET_KEY = "secret_key"; // same as your crypto.ts

const password = "Admin@12345";
const encrypted = CryptoJS.AES.encrypt(password, SECRET_KEY).toString();

console.log("Encrypted Password:", encrypted);

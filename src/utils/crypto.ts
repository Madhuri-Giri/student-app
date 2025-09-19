import CryptoJS from "crypto-js";

const SECRET_KEY = "secret_key"; // Must match the key used to encrypt

// Encrypt plain text
export const encryptData = (data: string): string => {
    return CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
};

// Decrypt encrypted text
export const decryptData = (cipher: string): string => {
    const bytes = CryptoJS.AES.decrypt(cipher, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
};

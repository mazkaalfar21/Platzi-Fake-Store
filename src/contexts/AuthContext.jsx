import { createContext } from "react";
import { useEffect, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
    const [isLogin, setIsLogin] = useState(localStorage.getItem("access_token"));

    function checkLogin() {
        if (localStorage.getItem("access_token")) {
            setIsLogin(localStorage.getItem("access_token"));
        }
    }

    function Logout() {
        // hapus token di localStorage
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        // ksosongkan data agarbtn logout hilang
        setIsLogin(null);
    }

    // daftarkan data/func yd akan di gunakan di file lain
    return (
        // value : nama2 data/function yg akan dibuat global/diblhkan utk diakses file lain
        <AuthContext.Provider value={{ isLogin, checkLogin, Logout }}>
            {children}
        </AuthContext.Provider>
    );
}
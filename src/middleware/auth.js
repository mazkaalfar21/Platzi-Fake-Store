import { redirect } from "react-router-dom";

export function auth() {
    const token = localStorage.getItem("access_token");

    // jika tidak ada tokrn di browser ini, kembalikan ke login
    if (!token) {
        // perpindahan halaman
        // 1. navigate: di event (onClick, dsb)
        // 2. redirect: di func biasa, ada returnnya
        return redirect("/Login");
    
    // jika ada token di browser ini, boleh masuk kehalaman yang diminta
    return null;
    
    }
}
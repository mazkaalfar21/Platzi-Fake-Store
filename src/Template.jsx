import { Outlet } from "react-router-dom";
import NavbarComponent from "./components/NavbarComponent";
import CartProvider from "./contexts/CartContext";
import AuthProvider from "./contexts/AuthContext";

export default function Tamplates() {
    return (
        <>
        <AuthProvider>
        <CartProvider>
        <NavbarComponent />
        {/* sama kaya @yield dilaravel, menyediakan wadah konten dinamis yang akan berubah2 tiap jalaman */}
        <Outlet />
        </CartProvider>
        </AuthProvider>
        </>
    )
}
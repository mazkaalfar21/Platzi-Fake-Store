import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Products from "../pages/Products";
import Tamplate from "../Template";
import Profile from "../pages/Profile";
import ProductCategory from "../pages/ProductCategory";
import Login from "../pages/Login";
import Cart from "../pages/Cart";
import Payment from "../pages/Payment";
import { auth } from "../middleware/auth";

// membuat variabe penampung route, pake export untuk digunakan di file lain
// mendaftarkan routing
export const router = createBrowserRouter([
    {
        path: "/",
        element: <Tamplate />,
        // mengisi outlet di tamplate
        children: [
    {
        path: "/", // url path
        element: <App />, // tampilan
    },
    {
        path: "/Products",
        element: <Products />, 
    },
    {
        path: "/Profile",
        element: <Profile />,
    },
    {
        path: "/categories/:categoryId", //path dinamis ditandai dengan titik dua, untuk menangkap id category yang dikirim dari card category
        element: <ProductCategory />,
    },
    {
        path: "/Login",
        element: <Login />,
    },

        ]
    },
    // kelompok path yang harus diakses setelah login
    {
        path: "/",
        element: <Tamplate />,
        // panggil middleware sebelum akses halaman
        loader: auth,
        children: [
        {
            path: "/Cart",
            element: <Cart />,
        },
        {
            path: "/payment",
            element: <Payment />,
        }
        ]
    },

]);
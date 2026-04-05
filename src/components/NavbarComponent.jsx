import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import imgLogo from "../assets/logo.png";
import { FcPaid } from "react-icons/fc";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { Badge } from "flowbite-react";
import { CartContext } from "../contexts/CartContext";

export default function NavbarComponent() {
  const [isLogin, setIsLogin] = useState(null);
  const {cart} = useContext(CartContext);

  // ketika membuka navbar, cek token, kalo ada, simpan di status
  useEffect(() => {
    if (localStorage.getItem("access_token")) {
      setIsLogin(localStorage.getItem("access_token"));
    }
  }, []);
     return (
    <Navbar fluid rounded>
      <NavbarBrand href="/">
        <img src={imgLogo} className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Platzi Fake Store</span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <Link to="/Cart" className="relative">
        <Badge color="failure" className="rounded-full absolute top-0 left-0">{cart.length}</Badge>
        <FcPaid className="text-4xl me-3 mt-1"/>
        </Link>
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img="https://flowbite.com/docs/images/people/profile-picture-5.jpg" rounded />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">Bonnie Green</span>
            <span className="block truncate text-sm font-medium">name@flowbite.com</span>
          </DropdownHeader>
          <DropdownItem>
            <Link to="/Profile">Profile</Link>
          </DropdownItem>
          <DropdownItem>Dashboard</DropdownItem>
          <DropdownItem>Settings</DropdownItem>
          <DropdownItem>Earnings</DropdownItem>
          <DropdownDivider />
          <DropdownItem>Sign out</DropdownItem>
        </Dropdown>
        <NavbarToggle />
        {
          isLogin && (
            <Button color="red" className="ms-2"> Logout</Button>
          )
        }
      </div>
    </Navbar>
  );
}

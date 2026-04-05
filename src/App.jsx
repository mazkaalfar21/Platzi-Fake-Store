import { useState, useEffect, useContext } from "react";
import { Button } from "flowbite-react";
import BannerComponent from "./components/BannerComponent";
import NavbarComponent from "./components/NavbarComponent";
import CardListComponent from "./components/CardListComponent";
import CardProductComponent from "./components/CardProductComponent";
import { Link } from "react-router-dom";
import { Spinner } from "flowbite-react";
import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { CartContext } from "./contexts/CartContext";
import { FcApproval } from "react-icons/fc";
import { HiX } from "react-icons/hi";

export default function App() {
  const { paymentSuccess, setPaymentSuccess } = useContext(CartContext);
  const [openModal, setOpenModal] = useState(false);
  const [categoryProducts, setCategoryProducts] = useState([]);

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  async function getDataCategories() {
    const url = "https://api.escuelajs.co/api/v1/categories";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // let state categoryProduts dengan data dari API (result)
      setCategoryProducts(result.slice(0, 4));
    } catch (error) {
      console.error(error.message);
    }
  }

  async function getDataProducts() {
    const url = "https://api.escuelajs.co/api/v1/products";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // let state categoryProduts dengan data dari API (result)
      setProducts(result.slice(0, 4));
      // mengganti loading state jadi false untuk menghilangkan spinner
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }



  // memanggil/menjalankan getData API pas baru dibuka halamannya
  useEffect(() => {
    getDataCategories();
    getDataProducts();
  }, []);

  // Handle payment success modal
  useEffect(() => {
    if (paymentSuccess) {
      setOpenModal(true);
      setPaymentSuccess(false); // reset biar gak muncul lagi
    }
  }, [paymentSuccess, setPaymentSuccess]);

  // jika loading true, return pake yang ini
  if (loading == true) {
    return (
      <div className="block mx-auto mt-50 w-100 text-center">
        <Spinner /> Sedang Memuat data...
      </div>
    );

  }
  // jika loading false, return pake yang ini

  return (
    <>
      <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
        <ModalBody>
          <div className="relative flex flex-col items-center justify-center text-center p-6">

            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-3 left-3 text-gray-400 hover:text-red-500 transition text-2xl"
            >
              <HiX />
            </button>

          
            <FcApproval className="mb-4 text-6xl" />

            <p className="text-base text-gray-600 dark:text-gray-300">
              Pembelian Produk telah Dilakukan
            </p>

          </div>
        </ModalBody>
      </Modal>

      <div className="mx-15 my-5">
        <BannerComponent />
        <CardListComponent data={categoryProducts} type={"category"} />
        <CardListComponent data={products} type={"product"}>
          <div className="flex justify-between mt-15">
            <h1 className="text-2xl font-bold">
              Daftar Produk Populer
            </h1>
            <Link to="/products">
              <Button className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 text-white hover:bg-gradient-to-br focus:ring-cyan-300 dark:focus:ring-cyan-800">
                Selengkapnya
              </Button>
            </Link>

          </div>
        </CardListComponent>
      </div>

    </>

  )
}
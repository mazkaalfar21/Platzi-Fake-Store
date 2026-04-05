import { createContext, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  function updatecart(product, qty) {
    // cek apakah product yg akan ditambahkan sudah ada di data cart/blm
    let checkProduct = cart.find((item) => item.id == product.id);
    //jika produk sudah ada si cart, update qty +1
    if (checkProduct) {
      setCart((prev) => {
        return prev.map((item) => {
          if (item.id == product.id) {
            return { ...item, qty: item.qty + 1 }; //keluarkan nilai produk yd sdh ada, update qty nya +1
          } else { // jika yg lg di akses loop bukan product yg di maksud, nilai sblmnya tdk diubah
            return item;
          }
        });
      });
    } else {
      // jika produk yg akan ditambahkan blm ada di keranjang, tambah produk baru
      let newProduct = {
        id: product.id,
        title: product.title,
        images: product.images,
        price: product.price,
        qty: qty, // qty ambil dari parameter func
      }
      setCart([...cart, newProduct]); // keluarkan nilai array snlmnya [...], tambhakan product baru
    }
  }

  function addQty(productId) {
    // update data cari di state sesuai is yang mau diupdate
    setCart((prev) => {
      return prev.map((item) => {
        if (item.id == productId) {
          return { ...item, qty: item.qty + 1 };
        } else {
            // jika yang lagi di looping bukan id product yang dimaksud, jangan ubah qty nya
          return item;
        }
      });
    })
  }

  function minQty(productId) {
    setCart((prev) => {
      return prev.map((item) => {
        // cek jika yang lagi di looping, id yang mau di update dan qty saat ini lebih dari 1, jika qty saat ini sudah 1 jangan dikurangi lagi qty nya
        if (item.id == productId && item.qty > 1) {
          return { ...item, qty: item.qty - 1 };
        } else {
          return item;
        }
      });
    })
  }

  function deleteProduct(productId) {
    // filter data cart, keluarkan data yg id nya sama dengan id product yang mau dihapus, maka data tersebut akan hilang
    setCart((prev) => prev.filter((item) => item.id != productId));
    
  }

  function deleteAll() {
    // kosongkan data cart
    setCart([]);
  }

  return (
    <CartContext.Provider value={{ cart, updatecart, addQty, minQty, deleteProduct, deleteAll, paymentSuccess, setPaymentSuccess }}>
      {children}
    </CartContext.Provider>
  )
}
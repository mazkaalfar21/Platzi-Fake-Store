import { Button, ButtonGroup, Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useState } from "react";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

export default function ModalCart({ openModal, handleClose, item }) {   
    const [qty, setQty] = useState(1);

    function updateQty(type) {
        if (type == "-") {
            // jika dikurang, cek angka cmn boleh maksimal mentok di angka 1
            if (qty > 1) {
                // jika lebih dari 1 qty nya boleh kurangi
                // prev : parameter setter state, untuk mngambil nilai sebelumnya
                setQty((prev) => prev - 1);
            }
        } else {
            setQty((prev) => prev + 1);
        }
    }

    const {cart, updatecart} = useContext(CartContext);

    function handleAddToCart(product, qty) {
        updatecart(product, qty);
        // cek nilai cart
        // console.log(cart);
        // tutup modal 
        handleClose();
    }
    return (
        <Modal dismissible show={openModal} onClose={handleClose}>
            <ModalHeader>Tambah Keranjang</ModalHeader>
            <ModalBody>
                <div className="space-y-6">
                    <div className="py-3 sm:py-4">
                        <div className="flex items-center space-x-4">
                            <div className="shrink-0">
                                <img
                                    alt="Bonnie image"
                                    height="50"
                                    src={item.images ? item.images[0] : ""}
                                    width="50"
                                />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                                <p className="truncate text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                            </div>
                            <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                                ${item.price}
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <ButtonGroup>
                            <Button color="blue" onClick={() => updateQty("-")}>-</Button>
                            <Button color="alternative">{qty}</Button>
                            <Button color="blue" onClick={() => updateQty("+")}>+</Button>
                        </ButtonGroup>
                    </div>
                </div>
            </ModalBody>
            <ModalFooter className="flex justify-end ">
                <Button onClick={handleClose} color="alternative">Batal</Button>
                <Button color="blue" onClick={() => handleAddToCart(item, qty)}>
                    Tambah
                </Button>
            </ModalFooter>
        </Modal>

    )
}
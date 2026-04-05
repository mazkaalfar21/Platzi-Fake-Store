import CardCategoryComponent from "./CardCategoryComponent";
import CardProductComponent from "./CardProductComponent";
import ModalCart from "./ModalCart";
import { useState } from "react";

export default function CardListComponent({ data, type, children }) {
    // pembungkus card sejajar 4 kesamping
    const [openModal, setOpenModal] = useState(false);
    const [product, setProduct] = useState({});

    function handleClose() {
        setOpenModal(false);
    }

    function handleOpen(item) {
        setProduct(item);
        setOpenModal(true);
    }

    return (
        <div className="block mx-auto w-4xl">
            { children }
            <div className="grid grid-cols-4 gap-4 my-15">
                {/* dari App dikirim data useState([]), keCardCategory kirim 1 1 yang di loop (item)*/}
                {
                    data.map((item,index) => type == "category" ? (
                        <CardCategoryComponent item={item} key={index} />
                    ) : (
                        <CardProductComponent item={item} key={index} handleOpen={handleOpen} />
                    ))
                }
            </div>
            <ModalCart openModal={openModal} handleClose={handleClose} item={product} />
        </div>
    )
}

import { Card, Button, ButtonGroup } from "flowbite-react";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { IoIosTrash } from "react-icons/io";

export default function CardCartComponent() {
    const {cart, addQty, minQty, deleteProduct, deleteAll} = useContext(CartContext);
    return (
    <Card className="block mx-auto my-25 w-4xl">
      <div className="mb-4 flex items-center justify-between">
        <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white">Keranjang</h5>
        <div onClick={() => deleteAll()} className="text-sm font-medium text-red-600 hover:underline dark:text-red-500">
          Hapus Semua
        </div>
      </div>
      <div className="flow-root">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {
                        cart.map((item, index) => (

                            <li className="pb-0 pt-3 sm:pt-4">
                                <div className="flex items-center space-x-4">
                                    <div className="shrink-0">
                                        <img
                                            alt="Neil image"
                                            height="50"
                                            src={item.images ? item.images[0] : ""}
                                            width="50"
                                            className="rounded-full"
                                        />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                                        <p className="truncate text-sm text-gray-500 dark:text-gray-400">X {item.qty}</p>
                                    </div>
                                    <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                                       ${item.price}
                                    </div>
                                </div>
                    <div className="flex justify-end">
                        <ButtonGroup>
                            <Button color="blue" onClick={() => minQty(item.id)}>-</Button>
                            <Button color="alternative">{item.qty}</Button>
                            <Button color="blue" onClick={() => addQty(item.id)}>+</Button>
                        </ButtonGroup>
                        <IoIosTrash className="ms-2 text-3xl text-red-500" onClick={() => deleteProduct(item.id)}/>
                    </div>
                            </li>

                        ))
                    }
        
        </ul>
      </div>
    </Card>
  );
}

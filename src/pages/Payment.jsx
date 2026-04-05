import { Card, Button } from "flowbite-react";
import { useContext, useEffect } from "react";
import { CartContext } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";

export default function Payment() {
    const { cart, deleteAll, paymentSuccess, setPaymentSuccess } = useContext(CartContext);

    const navigate = useNavigate();

    useEffect(() => {
        if (!cart || cart.length === 0) {
            navigate("/");
        }
    }, [cart, navigate]);

    // Hitung Total Harga Produk
    const totalProductPrice = cart.reduce((acc, item) => {
        return acc + item.price * item.qty;
    }, 0);

    // Biaya Aplikasi (misal 11%)
    const appFee = totalProductPrice * 0.11;

    // Total Bayar
    const totalPay = totalProductPrice + appFee;

    function handleFinishPayment() {
        deleteAll();
        setPaymentSuccess(true);
        navigate("/");
    }

    return (
        <Card className="w-4xl block mx-auto my-15 dark:text-white">
            <h5 className="text-xl font-bold mb-5 dark:text-white" color="white">Checkout</h5>

            <div className="space-y-4 ">
                {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center border-b pb-3">
                        <div className="flex items-center gap-4">
                            <img
                                src={item.images ? item.images[0] : ""}
                                alt={item.title}
                                className="w-16 h-16 object-cover"
                            />
                            <div>
                                <p className="font-semibold">{item.title}</p>
                                <p className="text-sm text-gray-500">x{item.qty}</p>
                            </div>
                        </div>

                        <p className="font-semibold">
                          ${item.price}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-3 pt-5">
                <h6 className="text-lg font-bold mb-3">Detail Pembayaran</h6>

                <div className="flex justify-between">
                    <span>Total Harga Produk</span>
                    <span>${totalProductPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                    <span>Biaya Aplikasi (11%)</span>
                    <span>${appFee.toFixed(2)}</span>
                </div>

                <div className="flex justify-between font-bold text-lg mt-2">
                    <span>Total Harga Bayar</span>
                    <span>${totalPay.toFixed(2)}</span>
                </div>
            </div>

            <div className="flex justify-end mt-6">
                <Button color="blue" onClick={handleFinishPayment}>
                    Selesaikan Pembayaran
                </Button>
            </div>
        </Card>
    );
}
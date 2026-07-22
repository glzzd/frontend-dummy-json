import React from "react";
import useCart from "../hooks/useCart";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import CartItem from "../components/CartItem";

const Cart = () => {
  const { cart, getCartTotal, getCartCount, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div>
        <ShoppingCart />
        <h1>Səbətiniz boşdur</h1>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold">Səbətiniz</h1>
        <button className="bg-blue-100 p-4 text-blue-600 rounded-lg transition hover:bg-blue-600 hover:text-blue-100 cursor-pointer" onClick={clearCart}>Səbəti təmizlə</button>
      </div>
      <div>
        {cart.map((item) => (
          <CartItem key={item.id} item={item}/>
        ))}
        {/* // Remove item

        //Chekout */}
      </div>
    </div>
  );
};

export default Cart;

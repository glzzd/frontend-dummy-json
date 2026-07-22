import { useContext } from "react";
import { CartContext } from "../context/CartContext";



const useCart = () => {
    const context = useContext(CartContext)

    if(!context){
        throw new Error("useCart CartProvider daxilinde istifade edilmelidir")
    }
    return context
}

export default useCart
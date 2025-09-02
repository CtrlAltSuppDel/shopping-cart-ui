import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const Header = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const itemCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const total = cart
    .reduce((acc, item) => acc + item.qty * item.price, 0)
    .toFixed(2);

  const [showDropDown, setshowDropDown] = useState(false);

  const toogleShowDropDown = () => {
    setshowDropDown(!showDropDown);
  };

  return (
    <div className="flex justify-between items-center bg-white mb-2 p-6">
      <strong className="text-3xl font-extrabold text-blue-500">
        MarcusShop
      </strong>
      <div className="relative">
        <button onClick={() => toogleShowDropDown()} className="cursor-pointer">
          <FaShoppingCart className="text-2xl text-gray-700" />
          {itemCount > 0 && (
            <span className="absolute rounded-full text-white bg-red-500 text-xs -top-2 -right-2 size-5 flex justify-center items-center">
              {itemCount}
            </span>
          )}
        </button>
        {showDropDown && (
          <div className="absolute shadow-lg right-0 bg-white w-80 border-1 rounded z-50">
            <div className="p-4">
              <h2 className="font-medium text-lg mb-2">Cart items</h2>
              {cart.length === 0 ? (
                <p className="text-sm text-gray-500">Your cart is empty</p>
              ) : (
                <>
                  <ul className="max-h-60 overflow-y-auto divide-y divide-gray-200">
                    {cart.map((item) => {
                      return (
                        <li
                          className="flex justify-between items-center py-2"
                          key={item.id}
                        >
                          <div>
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-sm text-gray-500">
                              {item.qty} x {item.price}
                            </p>
                          </div>

                          <button
                            className="text-sm text-red-500 hover:underline"
                            onClick={() => removeFromCart(item.id)}
                          >
                            Remove
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-4 flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>${total}</span>
                  </div>

                  <button
                    className="mt-3 w-full bg-red-500 text-white py-1 rounded transition hover:bg-red-600 cursor-pointer"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;

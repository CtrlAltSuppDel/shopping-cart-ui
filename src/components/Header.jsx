import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const Header = () => {
  const { cart } = useCart();
  const itemCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="flex justify-between items-center bg-white mb-2 p-6">
      <strong className="text-3xl font-extrabold text-blue-500">
        MarcusShop
      </strong>
      <div className="relative">
        <FaShoppingCart className="text-2xl text-gray-700" />
        {itemCount > 0 && (
          <span className="absolute rounded-full text-white bg-red-500 text-xs -top-2 -right-2 size-5 flex justify-center items-center">
            {itemCount}
          </span>
        )}
      </div>
    </div>
  );
};

export default Header;

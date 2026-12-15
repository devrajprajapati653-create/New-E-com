import { Link } from "react-router";
import { FaAmazon } from "react-icons/fa";
import { BsCart } from "react-icons/bs";

const Header = ({ totalCarts }) => {
  return (
    <div className="header w-full bg-black text-yellow-400 flex justify-between items-center p-2 px-5">
      <div className="flex items-center gap-3">
        <FaAmazon size={40} />
        <h1 className="font-semibold text-xl text-yellow-300">Amazon</h1>
      </div>
      <div className="flex items-center gap-3">
        <div>
          <Link to={"/"}>
            <h1 className="font-semibold text-xl text-yellow-300 hover:underline">Home</h1>
          </Link>
        </div>
        <div className="relative p-1">
          <Link to={"/cart"}>
            <BsCart size={30} />
          </Link>
          <span className="absolute right-3.5 top-1.5">{totalCarts}</span>
        </div>
      </div>
    </div>
  );
};

export default Header;

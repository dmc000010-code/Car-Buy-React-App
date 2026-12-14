import { VscHome } from "react-icons/vsc";
import { LuCar } from "react-icons/lu";
import { BiSolidShoppingBag, BiBlanket, BiBookmarkHeart } from "react-icons/bi";
import { TbCarSuv } from "react-icons/tb";
import { Link } from "react-router-dom";

const hoverButtonEffect = "transition-transform duration-100 active:scale-90";

function Sidebar() {
  return (
    <aside className="rounded-md bg-gray-950 w-55 h-full flex flex-col items-center border border-gray-800">
      <div className="w-40 mt-10 text-center rounded-sm flex items-center justify-evenly bg-gray-600 contrast-200 -skew-4">
        <h1 className="text-[35px] font-thin border-b-2 border-gray-500 text-gray-100 ">carBuy</h1>
        <TbCarSuv className="text-sky-400 text-[30px]" />
      </div>
      <nav className="w-50 text-gray-300 flex flex-col gap-2 py-10 font-['Inter']">
        <Link
          to="/"
          className={`flex items-center px-5 py-2 rounded-md hover:bg-gray-900 text-[12px] font-['geistMedium'] ${hoverButtonEffect}`}
        >
          <VscHome className="text-[25px] mr-5 p-1 bg-blue-900 rounded-md contrast-150" /> Home
        </Link>
        <Link
          to="/cars"
          className={`flex items-center px-5 py-2 rounded-md hover:bg-gray-900 text-[12px] font-['geistMedium'] ${hoverButtonEffect}`}
        >
          <LuCar className="text-[25px] mr-5 p-1 bg-gray-900 rounded-md" /> Browse Cars
        </Link>
        <a
          href="#"
          className="flex items-center px-5 py-2 rounded-md hover:bg-gray-900 text-[12px] font-['geistMedium']"
        >
          <BiSolidShoppingBag className="text-[25px] mr-5 p-1 bg-gray-900 rounded-md" /> My Purchases
        </a>
        <a
          href="#"
          className="flex items-center px-5 py-2 rounded-md hover:bg-gray-900 text-[12px] font-['geistMedium']"
        >
          <BiBlanket className="text-[25px] mr-5 p-1 bg-gray-900 rounded-md" /> My Loans
        </a>
        <a
          href="#"
          className="flex items-center px-5 py-2 rounded-md hover:bg-gray-900 text-[12px] font-['geistMedium']"
        >
          <BiBookmarkHeart className="text-[25px] mr-5 p-1 bg-gray-900 rounded-md" /> Favorites
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;

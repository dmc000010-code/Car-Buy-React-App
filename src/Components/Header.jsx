import { LuBell } from "react-icons/lu";
import { VscSearchCompact } from "react-icons/vsc";
import { AiOutlineAppstore } from "react-icons/ai";
import profile from '../assets/Images/profile.png'

function Header() {
  return (
    <header className="sticky top-0 z-[9999] min-h-15 w-full text-[#f0f9ff] flex items-center justify-around bg-white/30 backdrop-blur-md shadow-md">

      <div className="bg-gray-800 w-150 flex rounded-full items-center justify-evenly focus-within:ring-1 focus-within:ring-gray-800 focus-within:rounded-sm transition duration-300 ease-in-out">
        <AiOutlineAppstore className="text-[20px] ml-5"/>
        <input
          type="search"
          className="text-gray-100 font-light py-2 px-5 w-full text-[15px] outline-none font-['inter']"
          placeholder="Search Cars by Brand, Model or Keyword..."
        />
        <div className="h-8 w-12 mx-2 rounded-full bg-gray-800 flex items-center justify-center">
          <VscSearchCompact className="text-gray-200 size-4" />
        </div>
      </div>

      <div className="w-50 flex items-center justify-between">
        <button className="inline-flex relative h-8 w-8 rounded-md items-center justify-center">
          <LuBell className="text-[20px] text-gray-700 hover:text-sky-700 active:text-sky-800" />
          <span className="absolute top-[3px] right-[6px] size-[8px] bg-blue-500 rounded-full ring-2 ring-white" ></span>
        </button>
        <div className="flex w-30 items-center justify-evenly">
          <img
            src={profile}
            alt="userImage"
            className="bg-sky-100 h-8 w-8 rounded-full"
          />
          <span className="text-gray-800 text-[15px] font-['Geist']">username</span>
        </div>
      </div>

    </header>
  );
}

export default Header;

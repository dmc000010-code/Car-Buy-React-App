import { LuSearch, LuFilter } from "react-icons/lu"

function ApplyFilters(){
    return(
        <aside className="w-full h-20 bg-white/50 ring ring-gray-200 rounded-md flex items-center justify-evenly">
            <div className="bg-gray-200 h-10 w-60 flex items-center justify-evenly focus-within:ring focus-within:ring-gray-700">
                <input type="search" className="outline-none" placeholder="Search Cars..."/>
                <LuSearch className="bg-gray-950 size-7 p-1 text-[#00ff00] rounded-full"/>
            </div>
            <div className="flex justify-evenly w-4/6">
                <div className="relative">
                    <label htmlFor="" className="absolute -top-5 left-2 text-gray-500 text-[10px]">BRAND</label>
                    <select name="" id="" className="ring ring-gray-300 rounded-md outline-none py-1 px-3">
                        <option value="">All Brands</option>
                    </select>
                </div>
                <div className="relative">
                    <label htmlFor="" className="absolute -top-5 left-2 text-gray-500 text-[10px]">PRICE RANGE</label>
                    <select name="" id="" className="ring ring-gray-300 rounded-md outline-none py-1 px-3">
                        <option value="">All Prices</option>
                    </select>
                </div>
                <div className="relative">
                    <label htmlFor="" className="absolute -top-5 left-2 text-gray-500 text-[10px]">FUEL TYPE</label>
                    <select name="" id="" className="ring ring-gray-300 rounded-md outline-none py-1 px-3">
                        <option value="">All Fuels</option>
                    </select>
                </div>
                <div className="relative">
                    <label htmlFor="" className="absolute -top-5 left-2 text-gray-500 text-[10px]">TRANSMISSION</label>
                    <select name="" id="" className="ring ring-gray-300 rounded-md outline-none py-1 px-3">
                        <option value="">All Transmission</option>
                    </select>
                </div>
                <div className="relative">
                    <label htmlFor="" className="absolute -top-5 left-2 text-gray-500 text-[10px]">YEAR</label>
                    <select name="" id="" className="ring ring-gray-300 rounded-md outline-none py-1 px-3">
                        <option value="">All Years</option>
                    </select>
                </div>
            </div>
            <button className="bg-linear-to-b from-blue-700 to-blue-900 text-white h-10 w-35 rounded-sm shadow-md active:from-blue-900 transition-all 100ms cursor-pointer flex items-center justify-evenly">
                <LuFilter/> Apply Filters
            </button>
        </aside>
    )
}

export default ApplyFilters
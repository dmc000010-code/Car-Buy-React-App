import { useDataContext } from "../../Hooks/useDataContext";
import { TiThList, TiThSmall, TiMediaRecord, TiThLarge } from "react-icons/ti";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { BsCurrencyRupee } from "react-icons/bs";
import { useState } from "react";

const btnStyle = "ring ring-gray-300 px-2 font-['geist'] rounded-sm border-b-3 border-gray-300 text-gray-600 active:border-0 cursor-pointer";

function BrowseCarsHeroSection() {
  const { data, loading, error } = useDataContext();

  const allCars = Array.isArray(data)
    ? data.flatMap((obj) => obj.cars || [])
    : [];

  const [toggle, setToggle] = useState(false);

  const handleToggle = () => {
    setToggle((prev) => !prev);
  };

  const [ currentPage, setCurrentPage ] = useState(1);
  const carsPerPage = 9;

  const totalPages = Math.ceil(allCars.length / carsPerPage);
  const start = (currentPage - 1) * carsPerPage;
  const currentCars = allCars.slice(start, start + carsPerPage);


  return (
    <section className="h-full w-5/6 overflow-auto">
      <header className="flex items-center justify-between bg-white/40">
        <div className="text-xs text-gray-500 mx-5">
          Showing 1 - 12 of 100 cars
        </div>
        <div className="flex items-center justify-evenly w-2/5 h-10">
          <div className="px-3">
            <label htmlFor="" className="text-xs">
              Sort by
            </label>
            <select className="ring ring-gray-300 border-b-2 border-gray-200 mx-2 py-1 px-2 rounded-lg text-gray-800 outline-none">
              <option value="">Latest First</option>
            </select>
          </div>

          <button className="flex items-center justify-evenly bg-linear-to-b from-blue-600 to-blue-900 active:from-blue-900 cursor-pointer rounded-sm text-white h-8 w-20">
            <TiThLarge />
            Grid
          </button>

          <button className="flex items-center justify-evenly bg-white/60 active:bg-white/20 rounded-sm text-blue-700 h-8 w-20 ring ring-blue-100">
            <TiThList />
            List
          </button>
        </div>
      </header>

      <main className="bg-white/50 w-full h-full p-3 flex items-center justify-center flex-wrap gap-4">
        
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>Error: {error}</p>
        ) : (
          currentCars.map((car) => (
            <aside
              style={{ backgroundImage: `url(${car.imageUrl})` }}
              className="h-50 w-75 bg-contain bg-white bg-center bg-no-repeat shadow-sm rounded-md relative mb-60 mt-2.5 flex justify-center"
              loading="lazy"
            >
              <div className="absolute right-3 top-3 bg-white size-10 flex items-center justify-center rounded-full shadow-sm">
                <button
                  className="text-rose-500 text-3xl transform transition-transform duration-100 cursor-pointer ease-in-out active:scale-50"
                  onClick={handleToggle}
                  aria-pressed={toggle}
                >
                  {toggle ? <AiFillHeart /> : <AiOutlineHeart />}
                </button>
              </div>

              <div className="absolute top-45 inset-x-2.5 border border-gray-200 shadow-sm rounded-md bg-white h-60 w-70 flex flex-col justify-evenly p-3">
                <h5 className="font-['generalsanssemibold'] text-mist-800 text-sm">
                  {car.model}
                </h5>
                <p className="font-['generalsansmedium'] text-mist-700 text-lg flex items-center">
                  <BsCurrencyRupee />
                  {car.price}
                </p>
                <ul className="flex flex-col justify-center text-gray-400 text-[12px] font-['generalsansmedium'] py-1 px-3">
                  <li className="flex items-center">
                    <TiMediaRecord className="text-[8px] text-emerald-400" /> {car.year}
                  </li>
                  <li className="flex items-center">
                    <TiMediaRecord className="text-[8px] text-emerald-400" /> {car.fuelType}
                  </li>
                  <li className="flex items-center">
                    <TiMediaRecord className="text-[8px] text-emerald-400" /> {car.transmission}
                  </li>
                  <li className="flex items-center">
                    <TiMediaRecord className="text-[8px] text-emerald-400" /> {car.mileage}
                  </li>
                </ul>
                <div className="flex gap-3">
                  <button className="font-['geist'] ring ring-gray-200 border-b-3 border-gray-200 rounded-sm py-1 w-1/2 text-blue-600 active:text-blue-700 active:text-shadow-xs active:border-0 cursor-pointer">
                    View Details
                  </button>
                  <button className="py-1 w-1/2 bg-linear-to-b from-indigo-600 to-indigo-800 text-white border-b-3 border-blue-900 rounded-sm shadow-sm active:from-blue-800 active:border-0 cursor-pointer">
                    Buy Now
                  </button>
                </div>
              </div>
            </aside>
            // <aside className="w-75 bg-white border border-gray-200 shadow-sm rounded-md overflow-hidden flex flex-col mb-4">
            //   {/* Image Section */}
            //   <div
            //     style={{ backgroundImage: `url(${car.imageUrl})` }}
            //     className="h-44 w-full bg-contain bg-center bg-no-repeat bg-white relative"
            //   >
            //     <div className="absolute right-3 top-3 bg-white size-10 flex items-center justify-center rounded-full shadow-sm">
            //       <button
            //         className="text-rose-500 text-3xl transform transition-transform duration-100 cursor-pointer active:scale-50"
            //         onClick={handleToggle}
            //         aria-pressed={toggle}
            //       >
            //         {toggle ? <AiFillHeart /> : <AiOutlineHeart />}
            //       </button>
            //     </div>
            //   </div>

            //   {/* Details Section */}
            //   <div className="p-3 flex flex-col gap-2">
            //     <h5 className="font-['generalsanssemibold'] text-mist-800 text-sm">
            //       {car.model}
            //     </h5>
            //     <p className="font-['generalsansmedium'] text-mist-700 text-lg flex items-center">
            //       <BsCurrencyRupee />
            //       {car.price}
            //     </p>
            //     <ul className="flex flex-col text-gray-400 text-[12px] font-['generalsansmedium'] py-1">
            //       <li className="flex items-center gap-1.5">
            //         <TiMediaRecord className="text-[8px] text-emerald-400" />{" "}
            //         {car.year}
            //       </li>
            //       <li className="flex items-center gap-1.5">
            //         <TiMediaRecord className="text-[8px] text-emerald-400" />{" "}
            //         {car.fuelType}
            //       </li>
            //       <li className="flex items-center gap-1.5">
            //         <TiMediaRecord className="text-[8px] text-emerald-400" />{" "}
            //         {car.transmission}
            //       </li>
            //       <li className="flex items-center gap-1.5">
            //         <TiMediaRecord className="text-[8px] text-emerald-400" />{" "}
            //         {car.mileage}
            //       </li>
            //     </ul>
            //     <div className="flex gap-1 pt-1">
            //       <button className="ring ring-gray-300 shadow-sm rounded-sm py-1 w-1/2 text-blue-600 active:text-blue-700">
            //         View Details
            //       </button>
            //       <button className="py-1 w-1/2 bg-linear-to-b from-indigo-600 to-indigo-800 text-white rounded-sm shadow-sm active:from-blue-800">
            //         Buy Now
            //       </button>
            //     </div>
            //   </div>
            // </aside>
          ))
        )}

        <aside className="ring ring-gray-100 w-3/4 h-10 flex justify-center items-center gap-2">

          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={btnStyle}
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i+1)}
              style={{ fontFamily: currentPage === i+1 ? "geistBold" : "geist" }}
              className={btnStyle}
            >
              {i+1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={btnStyle}
          >
            Next
          </button>

        </aside>

      </main>
    </section>
  );
}

export default BrowseCarsHeroSection;

import { useState } from "react";
import {
  LuAlignCenter,
  LuIndianRupee,
  LuGitCommitHorizontal,
} from "react-icons/lu";
import { useDataContext } from "../../Hooks/useDataContext";

const fakeBorder =
  "relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:bg-gray-200";

function BrowseCarsFilterSidebar() {

  const { data, loading, error, selectedBrands, handleBrandChange } = useDataContext();

  const [priceRangeValue, setPriceRangeValue] = useState(10000);
  // --------------------------------------------------------------------------------------------
  const allCars = Array.isArray(data)
    ? data.flatMap((brand) => brand.cars || [])
    : [];

  const uniqueBrands = [...new Set(allCars.map(car => car.brand))];

  const fuelTypeCounts = allCars.reduce((acc, car) => {
    if (!car || !car.fuelType) return acc;

    const type = car.fuelType;

    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  const fuelTypes = Object.keys(fuelTypeCounts);
  // --------------------------------------------------------------------------------------------

  const transmissionCounts = allCars.reduce((acc, car) => {
    if (!car || !car.transmission) return acc;

    const trans = car.transmission;

    acc[trans] = (acc[trans] || 0) + 1;
    return acc;
  }, {});

  const transmission = Object.keys(transmissionCounts);

  // --------------------------------------------------------------------------------------------

  const yearCounts = allCars.reduce((acc, car) => {
    if (!car || !car.year) return acc;

    const yearBox = car.year;

    acc[yearBox] = (acc[yearBox] || 0) + 1;
    return acc;
  }, {});

  const year = Object.keys(yearCounts);

  // --------------------------------------------------------------------------------------------

  const handlePriceRangeChange = (e) => {
    setPriceRangeValue(Number(e.target.value));
  };

  const handleBrand = (event) => {
    console.log(event.target.value);
  };

  return (
    <section className="border border-gray-200 w-1/6 h-full bg-white/50 rounded-lg px-3 overflow-y-auto scrollbar-thin">
      {/* ---------------------------------------------------------------------------------- */}
      <form>
        <header
          className={`flex items-center justify-around px-2 py-4 ${fakeBorder}`}
        >
          <div className="flex items-center justify-around text-gray-600 w-1/3">
            <LuAlignCenter />
            <h3 className="text-md font-['figtreeMedium']">Filters</h3>
          </div>
          <button
            className="text-blue-700 font-['figtree'] hover:text-blue-600 active:text-blue-800 cursor-pointer"
            type="reset"
          >
            Clear All
          </button>
        </header>
        {/* ---------------------------------------------------------------------------------- */}
        <aside
          className={`px-1 py-2 flex flex-col items-start justify-evenly ${fakeBorder}`}
        >
          <label htmlFor="priceRange" className="text-gray-700 font-bold">
            Price Range
          </label>
          <span className="flex items-center p-1 text-gray-600">
            <LuIndianRupee />
            10,000 ―<LuIndianRupee />
            {priceRangeValue.toLocaleString()}
          </span>
          <input
            type="range"
            className="w-full accent-indigo-500"
            name=""
            id="priceRange"
            min="10000"
            max="5000000"
            step="1000"
            value={priceRangeValue}
            onChange={handlePriceRangeChange}
          />
        </aside>
        {/* ---------------------------------------------------------------------------------- */}
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>Error: {error}</p>
        ) : (
          <>
            <aside
              className={`px-1 py-2 flex flex-col items-start justify-evenly ${fakeBorder}`}
            >
              <p className="text-gray-700 font-bold">Brand</p>
              {(Array.isArray(data) && data.length > 0) &&
                data.map((obj) => (
                  <div
                    key={obj.brand}
                    className="w-full py-1 px-1 flex items-center"
                  >
                    <input
                      type="checkbox"
                      name=""
                      id={obj.brand}
                      className="mr-5"
                      checked={selectedBrands.includes(obj.brand)}
                      onChange={() => handleBrandChange(obj.brand)}
                    />
                    <label htmlFor={obj.brand} className="text-sm">
                      {obj.brand}{" "}
                      <span className="font-['figtree'] text-xs text-gray-500">
                        ({obj.cars.length})
                      </span>
                    </label>
                  </div>
                ))}
            </aside>
            {/* ---------------------------------------------------------------------------------- */}
            <aside
              className={`px-1 py-2 flex flex-col items-start justify-evenly ${fakeBorder}`}
            >
              <p className="text-gray-700 font-bold">Fuel Type</p>
              {fuelTypes.map((fuel) => (
                <div key={fuel} className="w-full py-1 px-1 flex items-center">
                  <input type="checkbox" id={fuel} className="mr-5" />
                  <label htmlFor={fuel} className="text-sm">
                    {fuel}{" "}
                    <span className="font-['figtree'] text-xs text-gray-500">
                      ({fuelTypeCounts[fuel]})
                    </span>
                  </label>
                </div>
              ))}
            </aside>
            {/* ---------------------------------------------------------------------------------- */}
            <aside
              className={`px-1 py-2 flex flex-col items-start justify-evenly ${fakeBorder}`}
            >
              <p className="text-gray-700 font-bold">Transmission</p>
              {transmission.map((transMission) => (
                <div
                  key={transMission}
                  className="w-full py-1 px-1 flex items-center"
                >
                  <input
                    type="checkbox"
                    name=""
                    id={transMission}
                    className="mr-5"
                  />
                  <label htmlFor={transMission} className="text-xs">
                    {transMission}{" "}
                    <span className="font-['figtree'] text-xs text-gray-500">
                      ({transmissionCounts[transMission]})
                    </span>
                  </label>
                </div>
              ))}
            </aside>
            {/* ---------------------------------------------------------------------------------- */}
            <aside
              className={`px-1 py-2 flex flex-col items-start justify-evenly ${fakeBorder}`}
            >
              <p className="text-gray-700 font-bold">Year</p>
              {year.map((yearYear) => (
                <div
                  key={yearYear}
                  className="w-full py-1 px-3 flex items-center"
                >
                  <input
                    type="checkbox"
                    name=""
                    id={`year-${yearYear}`}
                    className="mr-5"
                  />
                  <label htmlFor={`year-${yearYear}`} className="text-xs">
                    {yearYear}{" "}
                    <span className="font-['figtree'] text-xs text-gray-500">
                      ({yearCounts[yearYear]})
                    </span>
                  </label>
                </div>
              ))}
            </aside>
          </>
        )}
      </form>
    </section>
  );
}

export default BrowseCarsFilterSidebar;

import { BsArrowRightShort } from "react-icons/bs";
import {
  LuSearch,
  LuCar,
  LuIndianRupee,
  LuFileText,
  LuFolderTree,
} from "react-icons/lu";

function HowItWorks() {
  const processObject = [
    {
      id: 1,
      heading: "Browse Cars",
      para: "Search and filter from wide range of cars.",
      icon: LuSearch,
    },
    {
      id: 2,
      heading: "Select a Car",
      para: "View details and choose your car",
      icon: LuCar,
    },
    {
      id: 3,
      heading: "Choose payment",
      para: "Pay full amount or apply for a car loan",
      icon: LuIndianRupee,
    },
    {
      id: 4,
      heading: "Complete Purchase",
      para: "Confirm and Complete your purchase",
      icon: LuFileText,
    },
    {
      id: 5,
      heading: "Drive your car",
      para: "Get your car and start your journey!",
      icon: LuFolderTree,
    },
  ];

  return (
    <aside className="w-full h-42 mt-5 font-['inter']">
      <div className="bg-gray-800 w-full h-20 flex items-center justify-between p-3 text-gray-100 mb-2">
        <div>
          <h2 className="text-3xl font-['interBold']">How It Works?</h2>
          <p className="text-gray-400">
            Buy your dream car in just a few simple steps.
          </p>
        </div>
        <button className="bg-linear-to-b from-blue-700 to-blue-900 px-5 py-2 rounded-md flex items-center hover:to-blue-700 cursor-pointer">
          Get Started <BsArrowRightShort className="text-4xl" />
        </button>
      </div>
      <div className="w-full h-20 bg-gray-200 flex justify-between gap-4">

        {processObject.map((obj) => {
            const IconComp = obj.icon;
          return (
            <div className="relative flex-1 inline-flex items-center justify-center" key={obj.id}>
                <span className="absolute size-5 flex items-center justify-center text-white bg-blue-700 top-1 left-0 rounded-full">{obj.id}</span>
              <div className="bg-blue-200 size-15 flex justify-center items-center text-[30px] text-blue-700 rounded-full">
                <IconComp />
              </div>
              <div className="flex-1 p-1">
                <h2 className="text-gray-900 text-md font-bold text-pretty">{obj.heading}</h2>
                <p className="text-gray-700 text-sm tracking-tighter">{obj.para}</p>
              </div>
              <BsArrowRightShort className="text-[30px] text-blue-700"/>
            </div>
          );
        })}

      </div>
    </aside>
  );
}

export default HowItWorks;

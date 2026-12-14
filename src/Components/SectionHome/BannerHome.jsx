import lexusBack from "../../assets/Images/lexus-background.jpg";
import deal from "../../assets/Draw/undraw_handshake-deal_nwk6.svg";
import loan from "../../assets/Draw/undraw_journey_brk8.svg";
import trust from "../../assets/Draw/undraw_protection-enabled_pve7.svg";
import brand from "../../assets/Draw/undraw_reviewing-design_payz.svg";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { BsArrowRightShort } from "react-icons/bs";

function BannerHome(){

    const offerQuotes = [
        { heading: "Best Deals", para: "Great prices on all cars", draw: deal },
        { heading: "Easy Loan Options", para: "Flexible EMI plans", draw: loan },
        { heading: "Trusted Sellers", para: "Verified and reliable", draw: trust },
        { heading: "Wide Selection", para: "All major brands", draw: brand }
    ];

    return(
      <aside
        style={{ backgroundImage: `url(${lexusBack})` }}
        className="h-80 w-full p-3 bg-cover bg-center bg-no-repeat rounded-md flex items-center justify-between">
        <div className="h-full w-100 p-2 flex flex-col justify-between">
          <p className="text-gray-300">DRIVE YOUR DREAM</p>
          <div className="text-base/12 font-['interBold']">
            <p className="text-[50px] text-gray-200">Find Your</p>
            <p className="text-[50px] text-mist-400">Perfect Car</p>
          </div>
          <div className='w-full h-14 border border-gray-100 font-["inter"] text-mist-700 rounded-sm bg-gray-300 p-1 flex items-center'>
            <BsFillFuelPumpFill className="text-[25px] ml-3" />
            <p className="text-pretty text-base/4 ml-4">
              Wide range of new and used cars with easy loan options
            </p>
          </div>
          <div className="flex justify-evenly">
            <button className="px-4 py-2 bg-linear-to-b from-indigo-700 to-indigo-900 text-white rounded-md shadow-sm flex items-center cursor-pointer hover:from-indigo-800">
              Browse Cars
              <BsArrowRightShort className="text-[20px]" />
            </button>
            <button className="px-4 py-2 bg-linear-to-b from-zinc-300 to-gray-400 rounded-md cursor-pointer hover:from-zinc-400">
              Learn More
            </button>
          </div>
        </div>
        <div className="h-full w-60 rounded-md bg-white/50 backdrop-filter-md p-3 flex flex-col justify-evenly">
          {offerQuotes.map((obj) => (
            <aside className="flex items-center w-full">
              <div className="size-15 p-3 bg-white/70 rounded-full">
                <img
                  src={obj.draw}
                  className="h-full w-full object-contain"
                  alt="draw_Object"
                />
              </div>
              <div className="ml-3">
                <h2 className="font-['interBold'] text-gray-800 text-[15px]">
                  {obj.heading}
                </h2>
                <p className="text-gray-600 text-[10px]">{obj.para}</p>
              </div>
            </aside>
          ))}
        </div>
      </aside>
    )
}

export default BannerHome
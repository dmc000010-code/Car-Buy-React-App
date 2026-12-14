import { useLocation } from "react-router-dom"
import { LuChevronRight, LuHouse } from "react-icons/lu";

function BreadCrumbs(){

    const location = useLocation();

    return(
        <aside className="h-8 flex items-center justify-start pl-5 font-medium text-gray-600">
            <LuHouse/> <LuChevronRight className="mx-3"/> {location.pathname.slice(1).charAt(0).toLocaleUpperCase()}{location.pathname.slice(2)}
        </aside>
    )
}

export default BreadCrumbs
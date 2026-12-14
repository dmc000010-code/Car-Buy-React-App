import ApplyFilters from "./ApplyFilters"
import BreadCrumbs from "./BreadCrumbs"
import BrowseCarsHeader from "./BrowseCarsHeader"
import BrowseCarsMain from "./BrowseCarsMain"

function BrowseCars(){
    return(
        <section className="h-full w-full py-5 px-2">
            <BreadCrumbs/>
            <BrowseCarsHeader/>
            <ApplyFilters/>
            <BrowseCarsMain/>
        </section>
    )
}

export default BrowseCars
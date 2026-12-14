import BrowseCarsFilterSidebar from "./BrowseCarsFilterSidebar"
import BrowseCarsHeroSection from "./BrowseCarsHeroSection"

function BrowseCarsMain(){

    return(
        <main className="flex gap-2 min-h-full pt-2 overflow-auto scrollbar-thin">
            <BrowseCarsFilterSidebar/>
            <BrowseCarsHeroSection/>
        </main>
    )

}

export default BrowseCarsMain
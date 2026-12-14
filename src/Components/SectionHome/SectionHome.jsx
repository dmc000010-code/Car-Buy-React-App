import StatusCardsHome from "./StatusCardsHome";
import BannerHome from "./BannerHome";
import FeaturedCars from "./FeaturedCars";
import HowItWorks from "./HowItWorks";

function SectionHome() {
  return (
    <div className="h-full w-full py-5 px-2">
      <BannerHome />
      <StatusCardsHome />
      <FeaturedCars />
      <HowItWorks />
    </div>
  );
}

export default SectionHome;

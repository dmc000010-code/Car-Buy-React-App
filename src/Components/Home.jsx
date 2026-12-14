import { BrowserRouter } from "react-router-dom";
import MainSection from "./MainSection";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

function Home() {
  return (
    <BrowserRouter>
      <div className="font-set h-dvh w-full bg-linear-to-b from-gray-600 to-gray-950 flex flex-col p-2 gap-2 overflow-hidden">
        <section className="flex flex-1 min-h-0 gap-2">
          <Sidebar />
          <MainSection />
        </section>
        
      </div>
    </BrowserRouter>
  );
}

export default Home;

import { Routes, Route } from "react-router-dom";
import Header from "./Header";
import SectionHome from "./SectionHome/SectionHome";
import BrowseCars from "./SectionBrowseCars/BrowseCars";

import { DataProvider } from '../Hooks/useDataContext';

const mainStyle =
  "bg-gray-100 flex-1 h-full overflow-y-auto rounded-md border border-gray-800 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100";

function MainSection() {
  return (
    <DataProvider>
    <main className={mainStyle}>
      <Header />
      
        <Routes>
          <Route path="/" element={<SectionHome />} />
          <Route path="/cars" element={<BrowseCars />} />
        </Routes>
      
    </main>
    </DataProvider>
  );
}

export default MainSection;

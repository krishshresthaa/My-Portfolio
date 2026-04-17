import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cursor from "./components/Cursor";
import Home from "./pages/Home";
import GleamyPortfolio from "./pages/GleamyPortfolio";
import NftsDashboard from "./pages/NftsDashboard";
import PhomiCollection from "./pages/PhomiCollection";
import Footer from "./components/Footer";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-bg-primary text-text-primary transition-colors duration-500 min-h-screen relative font-sans selection:bg-accent selection:text-white">
      <BrowserRouter>
        <Cursor />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works/gleamy-portfolio" element={<GleamyPortfolio />} />
          <Route path="/works/nfts-dashboard" element={<NftsDashboard />} />
          <Route path="/works/phomi-collection" element={<PhomiCollection />} />
        </Routes>
        <Contact />
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;

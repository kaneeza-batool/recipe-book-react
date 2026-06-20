import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Navbar from "./components/Navbar.jsx";
import Favourites from "./pages/Favourites.jsx";
import Details from "./pages/Details.jsx";

const App = () => {
  return (
    <div className="w-full h-screen bg-linear-to-t from-[#fdfcfb] to-[#e2d1c3]">
      <div className="w-full h-full flex flex-col">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/recipe-item/:id" element={<Details />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Colleges from "./pages/colleges";
import Reviews from "./pages/reviews";
import Favorites from "./pages/favorites";
import Logout from "./components/logout";
import Navbar from "./components/navbar";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/colleges" element={<Colleges />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/logout" element={<Logout/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

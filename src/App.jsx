import { Routes, Route } from "react-router-dom";
import Layout from "./pages/layouts/Layout";
import Buses from "./pages/Buses";
import VipDetails from "./pages/VipDetails";
import EconomyDetails from "./pages/EconomyDetails";
import Home from "./pages/Home";
import About from "./pages/About";
import Umrah from "./pages/umrah";
import Hotels from "./pages/Hotels";
import HotelCard from './components/HotelCard';



import DiyafahRajaa from "./pages/hotels/DiyafahRajaa";
import Falasteen from "./pages/hotels/Falasteen";
import MotanLamar from "./pages/hotels/MotanLamar";
import QaserRizq from "./pages/hotels/QaserRizq";
import UmmMakkah from "./pages/hotels/UmmMakkah";
import Voco from "./pages/hotels/Voco";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="umrah" element={<Umrah />} />
        <Route path="hotels" element={<Hotels />} />
        <Route path="buses" element={<Buses />} />
        <Route path="vip-details" element={<VipDetails />} />
        <Route path="economy-details" element={<EconomyDetails />} />

        {/* Routes لكل صفحة فندق */}
        <Route path="hotels/diyafah-rajaa" element={<DiyafahRajaa />} />
        <Route path="hotels/falasteen" element={<Falasteen />} />
        <Route path="hotels/motan-lamar" element={<MotanLamar />} />
        <Route path="hotels/qaserrizq" element={<QaserRizq />} />
        <Route path="hotels/umm-makkah" element={<UmmMakkah />} />
        <Route path="hotels/voco" element={<Voco />} />
      </Route>
    </Routes>
  );
}

export default App;

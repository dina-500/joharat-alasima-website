import React from "react";
import Header from "../../components/Header"; // عدلي المسار حسب مكانك
import Footer from "../../components/Footer";
import { Outlet } from "react-router-dom";
import { motion, useScroll } from "framer-motion";
import ScrollToTop from "../../components/ScrollToTop";

export default function Layout() {
  const { scrollYProgress } = useScroll(); // بيراقب التمرير

  return (
    <div>
      {/* Progress bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-[4px] bg-[#D39D19] origin-left z-[9999]"
      />
     <ScrollToTop/>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

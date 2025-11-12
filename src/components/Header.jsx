import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "الرئيسية", to: "/" },
  { label: "من نحن", to: "/about" },
  { label: "باقات عمرة", to: "/umrah" },
  { label: "الفنادق", to: "/hotels" },
  { label: "الباصات", to: "/buses" },
  { label: "اتصل بنا", to: "tel:+966531820079" }, 
  { label: "المواعيد", to: "#" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(navLinks[0].label);
  const [modalOpen, setModalOpen] = useState(false);

  const handleLinkClick = (link) => {
    setActiveLink(link.label);
    setMenuOpen(false);
    if (link.label === "المواعيد") {
      setModalOpen(true);
    }
  };

  return (
    <>
      <div className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-3 relative">
          
          {/* اللوجو على الشمال دايمًا */}
          <div className="flex-shrink-0">
            <img
              src={logo}
              alt="logo"
              className="w-[70px] h-[70px] rounded-full object-cover"
            />
          </div>

          {/* المنيو على اللابتوب */}
          <ul className="hidden md:flex flex-row-reverse items-center gap-3 text-[20px] font-semibold">
            {navLinks.map((link) => {
              const isCall = link.label === "اتصل بنا";
              const isModal = link.label === "المواعيد";
              const isActive = activeLink === link.label;

              const commonStyles = {
                backgroundColor: isActive ? "#D39D19" : "white",
                borderRadius: 5,
                transition: "all 0.3s ease",
                color: isActive ? "white" : "#D39D19",
                padding: "10px 15px",
              };

              if (isCall) {
                return (
                  <li key={link.label} style={commonStyles}>
                    <a href={link.to} onClick={() => handleLinkClick(link)}>
                      {link.label}
                    </a>
                  </li>
                );
              }

              if (isModal) {
                return (
                  <li key={link.label} style={commonStyles}>
                    <button onClick={() => handleLinkClick(link)}>
                      {link.label}
                    </button>
                  </li>
                );
              }

              return (
                <li key={link.label} style={commonStyles}>
                  <Link to={link.to} onClick={() => handleLinkClick(link)}>
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* زر الهامبرغر للموبايل */}
          <button
            className="md:hidden text-[#D39D19] text-5xl p-2 z-50"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>

        {/* منيو الموبايل */}
        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              className="md:hidden flex flex-col items-center px-4 py-4 bg-white shadow-md"
              style={{ rowGap: "20px" }}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              {navLinks.map((link) => {
                const isCall = link.label === "اتصل بنا";
                const isModal = link.label === "المواعيد";
                const isActive = activeLink === link.label;

                const commonStyles = {
                  backgroundColor: isActive ? "#D39D19" : "white",
                  borderRadius: 5,
                  transition: "all 0.3s ease",
                  color: isActive ? "white" : "#D39D19",
                  padding: "10px 20px",
                  textAlign: "center",
                  width: "100%",
                };

                if (isModal) {
                  return (
                    <li key={link.label} className="w-full flex justify-center">
                      <button style={commonStyles} onClick={() => handleLinkClick(link)}>
                        {link.label}
                      </button>
                    </li>
                  );
                }

                if (isCall) {
                  return (
                    <li key={link.label}>
                      <a href={link.to} style={commonStyles} onClick={() => handleLinkClick(link)}>
                        {link.label}
                      </a>
                    </li>
                  );
                }

                return (
                  <li key={link.label}>
                    <Link to={link.to} style={commonStyles} onClick={() => handleLinkClick(link)}>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* المودال */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              className="bg-white rounded-lg p-6 text-center max-w-sm mx-4"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
             <h2 className="text-2xl font-bold mb-4 text-[#D39D19] cursor-pointer">
                          المواعيد
               </h2>

              <p className="text-gray-700 text-lg">
                يومياً من الرياض فقط من 12 ظهرًا حتى 4 عصرًا
              </p>
              <button
                className="mt-4 bg-[#D39D19] text-white px-4 py-2 rounded-md"
                onClick={() => setModalOpen(false)}
              >
                اغلق
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

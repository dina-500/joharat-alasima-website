import React, { useState } from 'react';
import { BsCheck2, BsFillTelephoneFill } from "react-icons/bs";
import sectionTwoImg from '/src/assets/section-two-new.png';
import { motion } from "framer-motion";

export default function SectionTwo() {
  const [btnActive, setBtnActive] = useState(false);
  return (
    <div className="bg-[#E0DFDF]   w-full flex flex-col items-center px-4 sm:px-6 md:px-16 py-6 sm:py-8 md:py-12 relative  ">
      <div className="w-full md:max-w-[1100px] flex flex-col-reverse md:flex-row items-center justify-center gap-8 md:gap-[100px]">
        <div className="relative flex justify-center items-center w-full md:w-[49%] mb-6 md:mb-0">
          <div 
            className="absolute bg-[#bcb9b2] shadow-lg z-0 rounded-[20px] w-[90%] sm:w-[440px] h-[250px] sm:h-[450px]"
          ></div>
          <motion.img
            src={sectionTwoImg}
            alt="صورة الجانب الأيسر" 
            className="relative z-10 object-cover w-[90%] sm:w-[440px] h-[450px] rounded-[20px]"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          />
        </div>
        <div className="w-full md:w-[49%] flex flex-col items-end text-right space-y-4">
          <h2 className="text-[27px] sm:text-[40px] md:text-[40px] font-cairo font-bold text-[#C8A44C] leading-[1.2]">
            من نحن <span className="text-[#C8A44C]">؟</span>
          </h2>
          <p className="text-[19px] sm:text-[20px] md:text-[22px] font-cairo text-[#333] leading-[1.8] max-w-full sm:max-w-[440px] text-right">
            <span className="text-[#C8A44C] font-semibold">جوهرة العاصمة</span> لتنظيم رحلات العمرة بخبرة طويلة في خدمة ضيوف الرحمن، نسعى لتقديم تجربة روحانية مريحة ومنظمة من لحظة التسجيل وحتى العودة بسلام
          </p>
          <ul className="space-y-2 text-[17px] sm:text-[18px] text-[#333333] leading-[1.8]">
            {[
              "فنادق قريبة من الحرم",
              "باصات VIP مريحة وحديثة",
              "أسعار تنافسية تناسب الجميع",
              "التزام تام بالمواعيد والدقة في التنظيم",
              "إشراف ومتابعة مستمرة طوال الرحلة"
            ].map((item, idx) => (
              <li key={idx} className="flex flex-row-reverse items-center gap-2">
                <BsCheck2 className="text-[#C69B6C] w-[20px] sm:w-[26px] h-[20px] sm:h-[26px] flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-4 md:mt-20 flex justify-center">
      <motion.a
  href="tel:+966531820079"
  onClick={() => setBtnActive(!btnActive)}
  whileHover={{ scale: 1.05, boxShadow: "0px 0px 10px rgba(210,157,25,0.6)" }}
  whileTap={{ scale: 0.95 }}
  className={`flex items-center justify-center gap-3 w-[260px] sm:w-[290px] h-[50px] sm:h-[60px] text-[18px] sm:text-[20px] font-cairo rounded-[26px] transition-all duration-300 ${
    btnActive
      ? "bg-[#D39D19] text-white"
      : "bg-[#C8A44C] text-white hover:bg-[#b39240]"
  }`}
>
  <span>اتصل بنا</span>
  <BsFillTelephoneFill
    size={20}
    className={`sm:text-[24px] ${btnActive ? "text-white" : "text-white"}`}
  />
</motion.a>

      </div>
    </div>
  );
};

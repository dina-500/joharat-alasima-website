import React, { useState } from "react";
import Voc1 from "../../assets/voc-1.png";
import Voc2 from "../../assets/voc-2.png";
import Voc3 from "../../assets/voc-3.png";
import Voc4 from "../../assets/voc-4.png";
import Voc5 from "../../assets/voc-5.png";

import { TiStarFullOutline } from "react-icons/ti";
import { BsCheck2 } from "react-icons/bs";
import { FaMapMarkerAlt, FaSnowflake, FaParking, FaConciergeBell, FaTv, FaRegPaperPlane } from "react-icons/fa";
import { IoWifiSharp, IoTimerOutline } from "react-icons/io5";
import { IoMdRestaurant } from "react-icons/io";
import { PiShirtFoldedLight } from "react-icons/pi";

import BackToHotels from "../../components/BackToHotels";
import BookingButtons from "../../components/BookingButtons";

const Voco = () => {
  const hotelFeatures = ["حوالي 12 دقيقة مشيا", "توصيل مجاني للحرم 24 ساعه"];
  const smallImages = [Voc2, Voc3, Voc4, Voc5];
  const [modalImg, setModalImg] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % smallImages.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + smallImages.length) % smallImages.length);

  return (
    <div className="w-full bg-white py-10 sm:py-16 lg:py-20">
      <BackToHotels />

      <div className="max-w-[1200px] mx-auto px-4 flex flex-col-reverse md:flex-row gap-6 md:gap-10">
        
        {/* الصور */}
        <div className="w-full flex flex-col gap-4">
          <img
            src={Voc1}
            className="w-full h-auto max-h-[400px] object-cover rounded-2xl md:mt-20"
          />

          {/* صور صغيرة للاب */}
          <div className="hidden md:grid grid-cols-2 gap-4">
            {smallImages.map((img, idx) => (
              <img
                key={idx}
                src={img}
                className="w-full h-[200px] sm:h-[220px] md:h-[245px] object-cover cursor-pointer rounded-lg"
                onClick={() => setModalImg(img)}
              />
            ))}
          </div>

          {/* slider للموبايل */}
          <div className="md:hidden w-full h-[180px] sm:h-[200px] relative mt-4 rounded-2xl overflow-hidden">
            <img
              src={smallImages[currentSlide]}
              className="w-full h-full object-cover rounded-2xl"
            />
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-30 text-[#D39D19] p-2 rounded-full z-10"
            >
              &#8249;
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-30 text-[#D39D19] p-2 rounded-full z-10"
            >
              &#8250;
            </button>
          </div>
        </div>

        {/* المعلومات والخدمات */}
        <div className="w-full md:w-[50%] flex flex-col items-center md:items-end gap-4 sm:gap-6 text-center md:text-right font-[Cairo] mt-4 md:mt-20">
          <h2 className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] font-bold text-[#D39D19]">
            فندق فوكو
          </h2>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex gap-[2px] text-[#D39D19] text-[18px] sm:text-[20px] md:text-[24px]">
              {Array(5).fill(0).map((_, idx) => (
                <TiStarFullOutline key={idx} className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] md:w-[24px] md:h-[24px]" />
              ))}
            </div>
            <h1 className="text-[16px] sm:text-[18px] md:text-[20px] text-[#333333] font-medium">فندق 5 نجوم</h1>
          </div>

          <div className="border border-yellow-300 rounded-md p-3 sm:p-4 w-full max-w-[400px] bg-[#F4F4F4] flex flex-col items-end">
            <ul className="space-y-1 sm:space-y-2 w-full">
              <li className="flex justify-end items-center gap-2 sm:gap-4 text-[14px] sm:text-[16px] md:text-[18px] text-[#000000]">
                <h1 className="font-medium flex items-center gap-1">
                  مكة المكرمة
                  <FaMapMarkerAlt className="text-[#78AD90] w-[12px] h-[12px] sm:w-[15px] sm:h-[15px]" />
                </h1>
                <h1 className="font-medium text-[12px] sm:text-[14px] md:text-[16px]">شارع ابراهيم الخليل</h1>
                <BsCheck2 className="text-[#C69B6C] w-[20px] h-[20px] sm:w-[24px] sm:h-[24px]" />
              </li>
              {hotelFeatures.map((text, idx) => (
                <li key={idx} className="flex justify-end items-center gap-1 sm:gap-2 text-[14px] sm:text-[16px] md:text-[18px] text-[#000000] font-medium">
                  <span>{text}</span>
                  <BsCheck2 className="text-[#C69B6C] w-[20px] h-[20px] sm:w-[24px] sm:h-[24px]" />
                </li>
              ))}
            </ul>
          </div>

          {/* المرافق والخدمات */}
          <div className="w-full flex flex-col items-center gap-2 sm:gap-3 mt-4">
            <div className="bg-[#E4C270] w-full max-w-[340px] h-[36px] sm:h-[44px] flex items-center justify-center">
              <p className="text-[#333333] font-bold text-center text-[16px] sm:text-[20px] md:text-[22px] lg:text-[25px]">
                المرافق والخدمات
              </p>
            </div>

            <div className="flex flex-col w-full max-w-[340px] gap-1 sm:gap-2">
              {[
                { text: "إنترنت واي فاي مجاني", icon: <IoWifiSharp /> },
                { text: "مطعم يقدم بوفيه إفطار وأطباق متنوعة", icon: <IoMdRestaurant /> },
                { text: "خدمات غسيل وكي الملابس", icon: <PiShirtFoldedLight /> },
                { text: "مكيفات هواء في الغرف", icon: <FaSnowflake /> },
                { text: "موقف سيارات مجاني للنزلاء", icon: <FaParking /> },
                { text: "خدمة استقبال على مدار الساعة", icon: <FaConciergeBell /> },
                { text: "مصاعد", icon: <FaRegPaperPlane /> },
                { text: "خدمة تنظيف يومية", icon: <IoTimerOutline /> },
                { text: "تلفاز بشاشة مسطحة", icon: <FaTv /> },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8F8F8] w-full h-[35px] sm:h-[40px] flex items-center justify-between px-3 sm:px-4 border-r-4 border-[#E4C270]"
                >
                  <span className="text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-semibold flex-1 text-center">{item.text}</span>
                  <div className="w-[18px] h-[16px] sm:w-[20px] sm:h-[18px] text-[#D39D19] flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <BookingButtons />
        </div>
      </div>

      {/* Modal الصور */}
      {modalImg && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setModalImg(null)}
        >
          <img src={modalImg} className="max-h-[80%] max-w-[90%] object-contain rounded-lg" />
        </div>
      )}
    </div>
  );
};

export default Voco;

import React from 'react';
import mainImg from '../assets/main.png'; 
import roomImg from '../assets/room.png';       
import receptionImg from '../assets/reception.png'; 
import bedImg from '../assets/bed.png';    
import { MdLocationOn } from "react-icons/md";
import { TbHomeFilled } from "react-icons/tb";
import { TiStarFullOutline } from "react-icons/ti";
import { Link } from "react-router-dom";

export default function HotelCard() {
  const images = [roomImg, receptionImg, bedImg];

  return (
    <div className="w-[90%] sm:w-[85%] md:w-[600px] lg:w-[900px] mx-auto border-2 border-[#D39D19] bg-[#F9F4F4] shadow-md rounded-2xl overflow-hidden font-[Cairo] p-4 sm:p-6 mt-6 mb-6">

      {/* الشارة الخضراء */}
      <div className="bg-[#36BD73] text-white w-[120px] sm:w-[200px] h-[40px] sm:h-[60px] flex items-center justify-center gap-1 text-sm shadow-md ml-3 sm:ml-6 mt-2 rounded-md">
        <span className="text-[14px] sm:text-[20px] leading-none">الأكثر اختياراً</span>
        <span className="text-[18px] sm:text-[26px] leading-none">★</span>
      </div>

      {/* عنوان الفندق */}
      <h2 className="text-center text-[26px] sm:text-[38px] font-extrabold text-[#D39D19] mt-2">
        فندق فوکو
      </h2>

      {/* تفاصيل سريعة */}
      <div className="flex flex-col sm:flex-row justify-center items-center text-[#333333] text-[14px] sm:text-lg gap-1 sm:gap-5 mt-2 mb-3 font-medium text-center">
        <span className="flex items-center justify-center gap-1">
          فندق خمس نجوم
          <TiStarFullOutline className="text-[16px] sm:text-[20px] text-[#D39D19]" />
        </span>
        <span className="flex items-center justify-center gap-1">
          شارع إبراهيم الخليل 1200م
          <MdLocationOn className="text-[16px] sm:text-[20px] text-[#D39D19]" />
        </span>
        <span className="flex items-center justify-center gap-1">
          توصيل مجاني للحرم 24 ساعة
          <TbHomeFilled className="text-[16px] sm:text-[20px] text-[#D39D19]" />
        </span>
      </div>

      {/* صورة الفندق الرئيسية */}
      <img
        src={mainImg}
        alt="فندق فوکو"
        className="w-full h-[11rem] sm:h-[22rem] object-cover rounded-lg"
      />

      {/* صور إضافية متحركة */}
      <div className="overflow-hidden relative h-[80px] sm:h-[160px] mt-3 mb-3 px-2">
        <div className="flex animate-marquee gap-3 absolute">
          {images.concat(images).map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`صورة ${idx + 1}`}
              className="w-[130px] h-[70px] sm:w-[220px] sm:h-[130px] object-cover rounded-md"
            />
          ))}
        </div>
      </div>

      {/* الأزرار */}
      <div className="flex flex-col items-center gap-3 px-2 pb-3">
        <Link
          to="/hotels/voco"
          className="bg-[#D39D19] text-white w-full sm:w-[300px] h-[44px] sm:h-[50px] flex items-center justify-center hover:bg-[#b88412] transition text-[15px] sm:text-[18px] font-semibold rounded-lg"
        >
          عرض التفاصيل
        </Link>

        <Link
          to="/hotels"
          className="bg-[#D39D19] text-white w-full sm:w-[300px] h-[44px] sm:h-[50px] flex items-center justify-center hover:bg-[#b88412] transition text-[15px] sm:text-[18px] font-semibold rounded-lg"
        >
          اطلع على كل الفنادق
        </Link>
      </div>
    </div>
  );
}

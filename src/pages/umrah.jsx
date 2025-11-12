import towImg from '../assets/tow.png';
import threeImg from '../assets/three-3.png';
import umarhImg from '../assets/umarh.png';
import umrah1Img from '../assets/umrah-1.png';
import { HiMiniCalendar } from "react-icons/hi2";
import { HiOutlineStar } from "react-icons/hi";
import { LuShieldCheck } from "react-icons/lu";

export default function Umrah() {
  const packages = [
    {
      img: towImg,
      days: "7 أيام",
      title: "VIP",
      description: "تجربة عمرة ميسّرة تشمل كل ما تحتاجه لتؤدي المناسك بسهولة واطمئنان",
      details: "مكة فقط _ باصات 3 صفوف _ فنادق 5 نجوم",
      borderColor: "#D39D19",
    },
    {
      img: threeImg,
      days: "3 أيام",
      title: "اقتصادية",
      description: "رحلة منظمة توفر جميع الخدمات وتضمن راحة المعتمرين أثناء أداء المناسك",
      details: "مكة فقط _ باصات مكيفة _ 3-4 نجوم",
      borderColor: "#D39D19",
    },
    {
      img: umarhImg,
      days: "10 أيام",
      title: "VIP",
      description: "تجربة عمرة ميسّرة تشمل كل ما تحتاجه لتؤدي المناسك بسهولة واطمئنان",
      details: "مكة فقط _ باصات 3 صفوف _ فنادق 5 نجوم",
      borderColor: "#D39D19",
    },
    {
      img: umrah1Img,
      days: "5 أيام",
      title: "اقتصادية",
      description: "رحلة منظمة توفر جميع الخدمات وتضمن راحة المعتمرين أثناء أداء المناسك",
      details: "مكة فقط _ باصات مكيفة _ فنادق 3-4 نجوم",
      borderColor: "#D39D19",
    },
  ];

  return (
    <div className="w-full bg-white flex flex-col items-center text-center py-10 px-4 sm:px-6 lg:px-12">

      <div className="w-full mt-12 sm:mt-16 md:mt-20 flex flex-col items-center text-center px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="flex flex-col items-center justify-center py-6 sm:py-8 md:py-12">
          <h1 className="text-[26px] sm:text-[36px] md:text-[48px] lg:text-[60px] font-extrabold text-[#333333]">
            باقات العمرة المتنوعة
          </h1>
          <h2 className="text-[20px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-extrabold mt-2 text-[#C8A44C]">
            اختر ما يناسب ميزانيتك
          </h2>
          <p className="mt-4 text-[16px] sm:text-[20px] md:text-[28px] lg:text-[32px] text-[#5C5555] font-semibold leading-relaxed max-w-full sm:max-w-[700px] md:max-w-[1000px] lg:max-w-[1255px]">
            اختر من بين باقات العمرة المصممة خصيصاً لتلبية احتياجاتك الروحانية والمالية
            <span className="block mt-2">رحلات يومية من الرياض بأفضل الأسعار</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full max-w-[1250px] justify-center px-[32px] sm:px-0">
        {packages.map((pkg, index) => (
          <Card key={index} {...pkg} />
        ))}
      </div>

    </div>
  );
}

function Card({ img, days, title, description, details, borderColor }) {
  return (
    <div
      className="relative flex flex-col bg-white shadow-lg rounded-xl border-2 w-full mb-6"
      style={{ borderColor }}
    >
      {/* عنوان الباقة */}
      <div
        className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D39D19] rounded-[6px] flex items-center justify-center gap-[4px] px-4 py-2 z-10"
      >
        <span className="text-white font-bold text-[18px] sm:text-[22px]">{title}</span>
      </div>

      {/* صورة الكارت */}
      <div className="relative rounded-t-xl overflow-hidden h-[180px] sm:h-[220px] lg:h-[260px]">
        <img src={img} alt={title} className="w-full h-full object-cover" />

        {/* عدد الأيام */}
       {/* عدد الأيام */}
<div
  className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-[#D39D19] rounded-md flex items-center justify-center gap-1 px-2 sm:px-3 py-1 flex-row-reverse"
>
  <HiMiniCalendar className="text-white w-3 sm:w-4 h-3 sm:h-4" />
  <span className="text-white font-bold text-[12px] sm:text-[16px]">{days}</span>
</div>
      </div>

      {/* التفاصيل */}
      <div className="flex flex-col items-center text-center px-3 py-4 space-y-2">
        <h2 className="text-[18px] sm:text-[20px] font-bold text-[#333333]">
          رحلات عمرة <span className="text-[#D39D19]">{title}</span>
        </h2>
        <p className="text-[14px] sm:text-[16px] text-[#000000] leading-[1.6]">
          {description}
        </p>
        <p className="text-[13px] sm:text-[15px] text-[#6C7079] leading-[1.5]">
          {details}
        </p>
      </div>

      {/* المميزات */}
      <div className="px-3 pb-4 text-right">
        <h3 className="flex items-center justify-end gap-2 font-semibold text-[#D39D19] mb-2 text-[18px] sm:text-[20px]">
          <HiOutlineStar className="w-5 h-5" /> المميزات
        </h3>
        <ul className="text-[#000000] space-y-1 sm:space-y-2 text-[14px] sm:text-[16px] leading-[1.5]">
          <li className="flex flex-row-reverse items-center gap-2">
            <LuShieldCheck className="w-5 h-5 text-[#D39D19]" /> إقامة فندقية فاخرة قريبة من الحرم
          </li>
          <li className="flex flex-row-reverse items-center gap-2">
            <LuShieldCheck className="w-5 h-5 text-[#D39D19]" /> باصات VIP حديثة ومكيفة للتنقل براحة تامة
          </li>
          <li className="flex flex-row-reverse items-center gap-2">
            <LuShieldCheck className="w-5 h-5 text-[#D39D19]" /> تنظيم احترافي للبرنامج يضمن الراحة والالتزام بالمواعيد
          </li>
          <li className="flex flex-row-reverse items-center gap-2">
            <LuShieldCheck className="w-5 h-5 text-[#D39D19]" /> تنظيم يومي للرحلة يضمن الراحة
          </li>
        </ul>
      </div>

      {/* زر الحجز */}
      <div className="flex justify-center pb-6">
        <a
           href="https://wa.me/966531820079"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#1EB361] text-white text-[14px] sm:text-[16px] py-2 px-5 rounded-xl w-[90%] sm:w-[220px] flex items-center justify-center hover:bg-green-600 transition"
        >
          تواصل معنا للحجز
        </a>
      </div>
    </div>
  );
}

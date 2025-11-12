import { Link } from "react-router-dom";
import { AiOutlineArrowLeft } from "react-icons/ai";
import { motion } from "framer-motion";

const BackToHotels = ({ className }) => {
  return (
    <div className={`max-w-[1200px] mx-auto px-10 mt-[35px] ${className || ""}`}>
      <Link to="/hotels">
        <motion.div
          className="flex items-center gap-1 text-[#D39D19] font-bold text-[15px] md:text-[17px] lg:text-[17px]"
          animate={{
            scale: [1, 1.03, 1], // تحريك التكبير/التصغير
            y: [0, -2, 0],       // تحريك طفيف لأعلى وأسفل، أفضل للموبايل
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.05 }}
        >
          <AiOutlineArrowLeft className="w-5 h-5" />
          العودة للفنادق
        </motion.div>
      </Link>
    </div>
  );
};

export default BackToHotels;

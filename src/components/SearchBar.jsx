import { motion } from "motion/react";
import { CloseIcon } from "./CloseIcon";

function SearchBar({ isOpen, handleClose }) {
  if (!isOpen) return null;
  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: isOpen ? 0 : -80, opacity: isOpen ? 1 : 0 }}
      transition={{ type: "tween", duration: 0.2 }}
      className="fixed w-full bg-[#f3f3f3] top-0 px-[10px] py-[20px] z-10 flex items-center justify-center"
    >
      <input
        type="text"
        placeholder="Search for products..."
        className="py-[10px] px-[15px] w-full border border-[#262626] placeholder-gray-400 tracking-wider bg-[#f3f3f3] text-[14px] be-vietnam-pro-medium leading-normal"
      />
      <CloseIcon onClick={handleClose} />
    </motion.div>
  );
}

export default SearchBar;

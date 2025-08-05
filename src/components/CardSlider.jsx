import { CartIcon } from "./CartIcon";
import { CloseIconWithBg } from "./CloseIconWithBg";

function CartSlider({ isOpen, handleClose }) {
  if (!isOpen) return null;
  return (
    <div className="bg-black/80 fixed w-full h-screen z-10 top-0 flex items-center justify-center">
      <div className="bg-[#f3f3f3] w-[94%] h-[98%]">
        <div className="flex justify-between items-center py-[10px] px-2 shadow-sm">
          <CloseIconWithBg onClick={handleClose} />
          <span className="text-[12px] be-vietnam-pro-bold tracking-wider">
            My Cart
          </span>
          <CartIcon />
        </div>
        <div className="h-full w-full flex items-center justify-center -mt-8">
          <div className="flex flex-col items-center justify-center gap-4">
            <span className="text-[12px] be-vietnam-pro-bold tracking-wider">
              Your cart is currently empty
            </span>
            <button className="uppercase w-[90px] py-[10px] bg-white rounded-full be-vietnam-pro-bold text-[12px]">
              Shop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartSlider;

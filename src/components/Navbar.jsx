import logo from "../assets/logo.avif";
import { SearchIcon } from "./SearchIcon";
import { BurgerIcon } from "./BurgerIcon";
import { CartIcon } from "./CartIcon";
import CartSlider from "./CardSlider";
import { useState } from "react";
import SearchBar from "./SearchBar";
import SideMenu from "./SideMenu";

export const Navbar = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchBarOpen, setIsSearchBarOpen] = useState(false);
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  return (
    <>
      <div className="flex justify-between min-h-[64px] items-center px-4">
        <img src={logo} alt="Logo" className="w-[80px] h-[20px]" />
        <div className="flex items-center gap-4 z-10">
          <SearchIcon onClick={() => setIsSearchBarOpen(true)} />
          <CartIcon onClick={() => setIsCartOpen(true)} />
          <BurgerIcon onClick={() => setIsSideMenuOpen(true)} />
        </div>
      </div>
      <CartSlider
        isOpen={isCartOpen}
        handleClose={() => setIsCartOpen(false)}
      />
      <SearchBar
        isOpen={isSearchBarOpen}
        handleClose={() => setIsSearchBarOpen(false)}
      />
      <SideMenu
        isOpen={isSideMenuOpen}
        handleClose={() => setIsSideMenuOpen(false)}
      />
    </>
  );
};

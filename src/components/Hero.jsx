import heroImg from "../assets/hero.webp";

function Hero() {
  return (
    <div className="relative">
      <img src={heroImg} alt="Hero" />
      <button className="absolute bottom-1/2 left-1/2 bg-white text-[14px] font-bold px-6 py-2 rounded-full uppercase transform -translate-x-1/2 -translate-y-1/2 be-vietnam-pro-bold">
        Shop the new Collection
      </button>
    </div>
  );
}

export default Hero;

import HeroImageDark from "../../assets/image/flights_nc_dark_theme_4.svg";
import HeroImageLight from "../../assets/image/flights_nc_4.svg";
import { useContext } from "react";
import { UserContext } from "../../Context";

const HeroImage = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw { message: "no context" };
  }
  const { Theme } = context;
  return (
    <div className="relative">
      <img
        src={Theme === "dark" ? HeroImageDark : HeroImageLight}
        alt="Google Flight"
        width={500}
        height={500}
        className="h-max mx-auto scale-[1.3] md:w-[83dvw]"
      />
      <h1
        className="md:text-6xl -bottom-10 md:bottom-0 text-[35px] dark:text-[#e8eaed] text-[#202124]"
        style={{
          position: "absolute",
          right: 0,
          left: 0,
          fontFamily:
            '"Google Sans Display", Roboto, "Helvetica Neue", Arial, sans-serif',
          fontWeight: 400,
          letterSpacing: 0,
          lineHeight: "64px",
          textAlign: "center",
        }}
      >
        Flights
      </h1>
    </div>
  );
};

export default HeroImage;

import HeroImage from "../molecules/HeroImage";
import FlightSearchComponent from "../molecules/FlightSearchComponent";
import FindCheap from "./FindCheap";
const HeroSection = () => {
  return (
    <main className="mx-auto">
      <HeroImage />
      <FlightSearchComponent />
    </main>
  );
};

export default HeroSection;

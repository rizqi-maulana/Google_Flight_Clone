import DestinationsList from "./destinationslist";
import DarkMap from "../atom/Maps";
import GetCityFromLocationCheap from "../atom/GetCityFromLocationCheap";
import clsx from "clsx";
const FindCheap = () => {
  return (
    <section className="mt-10">
      <GetCityFromLocationCheap />
      <div className="relative group mt-5">
        <button className="font-medium rounded-full py-2 px-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-white text-[#1967d2] hover:bg-white dark:bg-[#202124] dark:text-[#8ab4f8] dark:hover:text-[#adcaf9] dark:hover:bg-[#26282d]">
          Explore destinations
        </button>
        <DarkMap />
        <div className="absolute top-0 left-0 inset-0 bg-transparent group-hover:bg-black/20 transition-colors duration-300" />
      </div>
      <DestinationsList />
    </section>
  );
};

export default FindCheap;

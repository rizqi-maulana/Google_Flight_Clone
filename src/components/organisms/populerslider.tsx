import { useRef, useState, useEffect, useContext } from "react";
import { UserContext } from "../../Context";
import { PopulerDataProps } from "../template/apptemp";
import PopulerCard from "../molecules/populercard";
import ChevronRightOutlinedIcon from "@mui/icons-material/ChevronRightOutlined";
import ChevronLeftOutlinedIcon from "@mui/icons-material/ChevronLeftOutlined";
import clsx from "clsx";
import GetCityFromLocationPopuler from "../atom/GetCityFromLocationPopuler";

const ITEMS_PER_PAGE = 7;

const PopulerSlider = ({ data }: { data: PopulerDataProps[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const context = useContext(UserContext);
  if (!context) {
    throw { message: "no data" };
  }
  const { Theme } = context;
  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

  const scrollToPage = (page: number) => {
    const container = containerRef.current;
    if (container) {
      const scrollAmount = container.scrollWidth / totalPages;
      container.scrollTo({
        left: scrollAmount * page,
        behavior: "smooth",
      });
    }
  };

  const handleNext = () => {
    const nextPage = Math.min(currentPage + 1, totalPages - 1);
    setCurrentPage(nextPage);
    scrollToPage(nextPage);
  };

  const handlePrev = () => {
    const prevPage = Math.max(currentPage - 1, 0);
    setCurrentPage(prevPage);
    scrollToPage(prevPage);
  };

  // Update tombol saat user scroll manual
  const handleScroll = () => {
    const container = containerRef.current;
    if (container) {
      const scrollLeft = container.scrollLeft;
      const page = Math.round(
        scrollLeft / (container.scrollWidth / totalPages)
      );
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <section className="mt-10 relative">
      <GetCityFromLocationPopuler />
      <div className="relative mt-5">
        <button
          style={{
            boxShadow:
              "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
          }}
          onClick={handlePrev}
          disabled={currentPage <= 0}
          className={clsx(
            "p-2 z-10 dark:hover:bg-[#36373a] xl:block hidden hover:bg-[#f7f8f8] dark:bg-[#36373a] bg-white rounded-full transition-all duration-300 absolute top-1/2 -translate-y-1/2 -left-5",
            { "opacity-0": currentPage <= 0 }
          )}
        >
          <ChevronLeftOutlinedIcon
            sx={{ fontSize: 24, color: Theme != "dark" ? "black" : "#9aa0a6" }}
          />
        </button>
        <div
          ref={containerRef}
          className="flex items-center gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
        >
          {data.map((item, index) => (
            <PopulerCard key={index} image={item.image} title={item.title} />
          ))}
        </div>
        <button
          style={{
            boxShadow:
              "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
          }}
          disabled={currentPage >= totalPages - 1}
          onClick={handleNext}
          className={clsx(
            "p-2 z-10 dark:hover:bg-[#36373a] xl:block hidden hover:bg-[#f7f8f8] dark:bg-[#36373a] bg-white rounded-full transition-all duration-300 absolute top-1/2 -translate-y-1/2 -right-5",
            { "opacity-0": currentPage >= totalPages - 1 }
          )}
        >
          <ChevronRightOutlinedIcon
            sx={{ fontSize: 24, color: Theme != "dark" ? "black" : "#9aa0a6" }}
          />
        </button>
      </div>
    </section>
  );
};

export default PopulerSlider;

import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import LocalAtmOutlinedIcon from "@mui/icons-material/LocalAtmOutlined";
import FooterCategory from "../atom/footercategory";

const Footer = () => {
  const categories = [
    {
      title: "International sites",
      links: [
        "Google Penerbangan - Indonesia (id)",
        "Google Flights - United States (en-US)",
        "Google Voos - Brazil (pt-BR)",
        "Google Flights - Canada (en)",
        "Google Flights - United Kingdom (en-GB)",
        "Google Flights - India (en)",
        "Google Flights - France (fr)",
        "Google Flights - Deutschland (de)",
        "Google Vuelos - España (es)",
        "Google Flights - Australia (en)",
      ],
    },
    {
      title: "Explore flights",
      links: [
        "Popular departures from Indonesia",
        "Flights from Jakarta",
        "Flights from Denpasar",
        "Flights from Medan",
        "Flights from Makassar",
        "Flights from Surabaya",
        "Popular routes from Indonesia",
        "Flights from Jakarta to London",
        "Flights from Jakarta to Tokyo",
        "Flights from Jakarta to Singapore",
        "Flights from Makassar to Jakarta",
        "Flights from Jakarta to Makassar",
        "Flights from Denpasar to Tokyo",
        "Popular destinations from Indonesia",
        "Flights to Jakarta",
        "Flights to Surabaya",
        "Flights to Malaysia",
      ],
    },
  ];

  return (
    <footer className="mt-10 text-sm dark:text-gray-400 text-[#202124] px-4 pb-5">
      {/* Top Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-4">
        <button className="px-4 py-2 text-base font-medium border dark:hover:bg-[#25272d] dark:border-gray-500 border-[#dee0e3] rounded-full text-[#3f77e8] hover:text-[#174ea6] dark:text-[#7da2dd] dark:hover:text-[#84cbfa] group flex items-center gap-1 transition">
          <LanguageOutlinedIcon
            sx={{ fontSize: 18, color: "#7da2dd" }}
            className="group-hover:text-[#174ea6] dark:group-hover:text-[#84cbfa]"
          />
          Language · English (United States)
        </button>
        <button className="px-4 py-2 text-base font-medium border dark:hover:bg-[#25272d] dark:border-gray-500 border-[#dee0e3] rounded-full text-[#3f77e8] hover:text-[#174ea6] dark:text-[#7da2dd] dark:hover:text-[#84cbfa] group flex items-center gap-1 transition">
          <LocationOnOutlinedIcon
            sx={{ fontSize: 18, color: "#7da2dd" }}
            className="group-hover:text-[#174ea6] dark:group-hover:text-[#84cbfa]"
          />
          Location · Indonesia
        </button>
        <button className="px-4 py-2 text-base font-medium border dark:hover:bg-[#25272d] dark:border-gray-500 border-[#dee0e3] rounded-full text-[#3f77e8] hover:text-[#174ea6] dark:text-[#7da2dd] dark:hover:text-[#84cbfa] group flex items-center gap-1 transition">
          <LocalAtmOutlinedIcon
            sx={{ fontSize: 18, color: "#7da2dd" }}
            className="group-hover:text-[#174ea6] dark:group-hover:text-[#84cbfa]"
          />
          Currency · IDR
        </button>
      </div>

      {/* Language note */}
      <div className="text-center text-lg mb-6">
        Current language and currency options applied: English (United States) –
        Indonesia – IDR <br />
        Displayed currencies may differ from the currencies used to purchase
        flights.{" "}
        <a
          href="#"
          className="text-[#3f77e8] dark:text-[#8ab4f8] hover:underline"
        >
          Learn more
        </a>
      </div>

      {/* Center Links */}
      <div className="flex flex-wrap justify-center gap-6 mb-8 text-[#3f77e8] dark:text-[#8ab4f8]">
        <a href="#" className="hover:underline text-base">
          About
        </a>
        <a href="#" className="hover:underline text-base">
          Privacy
        </a>
        <a href="#" className="hover:underline text-base">
          Terms
        </a>
        <a href="#" className="hover:underline text-base">
          Join user studies
        </a>
        <a href="#" className="hover:underline text-base">
          Feedback
        </a>
        <a href="#" className="hover:underline text-base">
          Help Center
        </a>
      </div>

      <hr className="border-gray-700" />

      {/* Footer Categories (Accordion-style) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-6 px-4 mx-auto w-3/5">
        {categories.map((cat, idx) => (
          <FooterCategory key={idx} title={cat.title} links={cat.links} />
        ))}
      </div>
    </footer>
  );
};

export default Footer;

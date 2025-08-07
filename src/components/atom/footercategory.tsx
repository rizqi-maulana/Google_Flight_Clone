import { useState } from "react";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";

interface FooterCategoryProps {
  title: string;
  links: string[];
}

const FooterCategory = ({ title, links }: FooterCategoryProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="text-left">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center text-lg gap-1 text-[#3f77e8] dark:text-[#8ab4f8] font-medium hover:underline"
      >
        {title}
        <KeyboardArrowDownOutlinedIcon
          className={`transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          sx={{ fontSize: 24 }}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-[1000px] mt-3" : "max-h-0"
        }`}
      >
        <ul className="space-y-8 mt-1 text-base text-[#3f77e8] dark:text-[#8ab4f8]">
          {links.map((link, index) => (
            <li key={index}>
              <a href="#" className="hover:underline">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FooterCategory;

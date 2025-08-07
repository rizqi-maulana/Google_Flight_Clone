import { useState, useRef, useContext } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { UserContext } from "../../Context";

interface FaqItemProps {
  question: string;
  answer: string;
}

const FaqItem = ({ question, answer }: FaqItemProps) => {
  const context = useContext(UserContext);
  if (!context) {
    throw { msg: "no conttext" };
  }
  const { Theme } = context;
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="border-b border-gray-600 py-4">
      <button
        onClick={toggle}
        className="flex items-center justify-between w-full text-left focus:outline-none"
      >
        <h3 className="dark:text-[#e8eaed] text-[#202124] font-semibold text-lg">
          {question}
        </h3>
        <div
          className={`transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          } ${isOpen ? "animate-pulse" : ""}`}
        >
          <ExpandMoreIcon
            sx={{ fontSize: 24, color: Theme !== "dark" ? "#202124" : "white" }}
          />
        </div>
      </button>

      <div
        ref={contentRef}
        className={`overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? "max-h-[1000px] mt-3" : "max-h-0"
        }`}
      >
        <p className="text-lg dark:text-gray-300 text-[#202124] whitespace-pre-line">
          {answer}
        </p>
      </div>
    </div>
  );
};

export default FaqItem;

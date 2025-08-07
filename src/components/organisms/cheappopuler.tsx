import { useContext } from "react";
import { UserContext } from "../../Context";
import clsx from "clsx";

const routes = [
  "Flights from New York to London",
  "Flights from New York to Rome",
  "Flights from Toronto to London",
  "Flights from London to Tokyo",
  "Flights from New York to Los Angeles",
  "Flights from London to Istanbul",
  "Flights from London to Berlin",
  "Flights from New York to Paris",
  "Flights from Montreal to Paris",
  "Flights from New York to Milan",
  "Flights from Madrid to Rome",
  "Flights from Paris to Marrakech",
  "Flights from Paris to Bangkok",
  "Flights from Chicago to Paris",
  "Flights from London to Paris",
  "Flights from London to Milan",
  "Flights from London to Dubai",
  "Flights from London to Delhi",
  "Flights from Sao Paulo to London",
  "Flights from New York to Orlando",
  "Flights from Melbourne to London",
];

const CheapPopuler = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw { msg: "error" };
  }
  const { Theme } = context;
  return (
    <section className="mt-10 border-b border-gray-600 pb-10">
      <h2
        className={clsx(`text-[#e8eaed] text-2xl font-medium mb-6`, {
          "!text-[#202124]": Theme !== "dark",
        })}
      >
        Find cheap flights on popular routes
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-3 gap-x-4">
        {routes.map((route, index) => (
          <a
            key={index}
            href="#"
            className="dark:text-[#8ab4eb] text-[#1a73e8] hover:text-[#174eae] text-base dark:hover:text-[#a1cbfa]"
          >
            {route}
          </a>
        ))}
      </div>
    </section>
  );
};

export default CheapPopuler;

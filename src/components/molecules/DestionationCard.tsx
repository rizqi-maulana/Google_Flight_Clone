import clsx from "clsx";

type DestinationsCardProps = {
  destination: string;
  price?: number;
  date: string;
  showtime?: boolean;
  picture: string;
};

const DestinationCard = ({
  destination,
  picture,
  price,
  date,
  showtime,
}: DestinationsCardProps) => {
  return (
    <div className="xl:w-64 w-full h-max xl:h-64 flex flex-row xl:flex-col cursor-pointer">
      <div className="flex w-full">
        <img
          src={picture}
          width={200}
          height={100}
          className="xl:w-full w-[70dvw] xl:h-32 h-[140px] rounded-xl"
          alt="Singapore"
        />
        <div className="text-[#9aa0a6] xl:hidden block text-lg w-full p-4">
          <div className="font-medium text-lg mt-3 flex items-center justify-between text-gray-700 dark:text-[#e8eaed]">
            <h3>{destination}</h3>
            {price && <p>USD {price}</p>}
          </div>
          <p>{date}</p>
          {showtime && (
            <p>
              Nonstop
              <span className="before:content-['.']"></span>2 hr 45 min
            </p>
          )}
        </div>
      </div>
      <div className="font-medium hidden xl:flex text-lg mt-3 items-center justify-between text-gray-700 dark:text-[#e8eaed]">
        <h3>{destination}</h3>
        {price && <p>USD {price}</p>}
      </div>
      <div className="text-[#9aa0a6] text-lg hidden xl:block">
        <p>{date}</p>
        {showtime && (
          <p>
            Nonstop
            <span className="before:content-['.']"></span>2 hr 45 min
          </p>
        )}
      </div>
    </div>
  );
};

export default DestinationCard;

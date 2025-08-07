import clsx from "clsx";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../Context";

type ToolsPreviewProps = {
  preview: number;
};

const ToolsPreview = ({ preview }: ToolsPreviewProps) => {
  const context = useContext(UserContext);
  if (!context) {
    throw { msg: "error" };
  }
  const { Theme } = context;
  const [visible, setVisible] = useState<boolean>(true);
  const [activePreview, setActivePreview] = useState<number>(preview);

  useEffect(() => {
    if (preview !== activePreview) {
      setVisible(false); // Mulai fade out

      const timeout = setTimeout(() => {
        setActivePreview(preview); // Ganti konten
        setVisible(true); // Mulai fade in
      }, 300); // Durasi fade out harus sesuai CSS

      return () => clearTimeout(timeout);
    }
  }, [preview, activePreview]);

  return (
    <div
      className={`xl:w-[570px] md:w-[50dvw] w-full pr-10 xl:px-0 transition-opacity duration-200 text-[#202124] dark:text-[#e8eaed] ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <h2 className="text-[25px] my-4 font-googleNormal">
        {activePreview === 1 ? (
          <span>Insightful tools help you choose your trip dates</span>
        ) : activePreview === 2 ? (
          <span>Get smart insights about flight prices</span>
        ) : (
          <span>
            Monitor flight prices and make <br /> sure you never miss a price
            change
          </span>
        )}
      </h2>
      <p className="mb-6 w-[95%]">
        {activePreview === 1 ? (
          <span>
            If your travel plans are flexible, use the form above to start
            searching for a specific trip. Then, play around with the{" "}
            <b>Date grid</b> and <b>Price graph</b> options on the Search page
            to find the cheapest days to get to your destination – and back
            again for round trips.
          </span>
        ) : activePreview === 2 ? (
          <span>
            Real-time insights can tell you if a fare is lower or higher than
            usual, and if the fare you’re seeing is a good price. So, you don’t
            have to worry about paying too much for a flight or missing out on
            the cheapest time to book. On some routes, you might also see
            historical data that helps you better understand how flight prices
            vary over time.
          </span>
        ) : (
          <span>
            Effortlessly track prices for specific travel dates or for any
            dates, if your plans are flexible, to uncover the best deals. You
            can easily set up tracking for multiple routes while searching for
            flights and opt-in to receive email updates when the price changes.
            Once that's done, you can come back to your{" "}
            <a
              href="https://www.google.com/travel/flights/saves?gl=ID&hl=en"
              className="text-[#8ecbfa]"
            >
              Tracked Flights
            </a>{" "}
            page to monitor prices whenever you like, or relax knowing you’ll
            never miss a flight deal.
          </span>
        )}
      </p>
      <img
        src={
          activePreview === 1
            ? Theme === "dark"
              ? "https://www.gstatic.com/flights/app/lp/dates_benefits_dark.svg"
              : "https://www.gstatic.com/flights/app/lp/dates_benefits_light.svg"
            : activePreview === 2
            ? Theme === "dark"
              ? "https://www.gstatic.com/flights/app/lp/price_insights_benefits_dark.svg"
              : "https://www.gstatic.com/flights/app/lp/price_insights_benefits_light.svg"
            : Theme === "dark"
            ? "https://www.gstatic.com/flights/app/lp/tracking_prices_benefits_dark.svg"
            : "https://www.gstatic.com/flights/app/lp/tracking_prices_benefits_light.svg"
        }
        width={460}
        height={300}
        alt="preview"
      />
    </div>
  );
};

export default ToolsPreview;

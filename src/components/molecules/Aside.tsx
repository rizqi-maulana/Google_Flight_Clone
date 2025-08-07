import React from "react";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import { ReactComponent as TravelIcon } from "../../assets/icon/travel.svg";
import { ReactComponent as PlaneIcon } from "../../assets/icon/plane.svg";
import HotelIcon from "@mui/icons-material/Hotel";
import HouseIcon from "@mui/icons-material/House";
import TimelineIcon from "@mui/icons-material/Timeline";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import EditLocationOutlinedIcon from "@mui/icons-material/EditLocationOutlined";
import LocalAtmOutlinedIcon from "@mui/icons-material/LocalAtmOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import { ReactComponent as Gear } from "../../assets/icon/gear.svg";
import { ReactComponent as Info } from "../../assets/icon/info.svg";
import { useContext } from "react";
import { UserContext } from "../../Context";
import AsideItem from "../atom/AsideItem";
import clsx from "clsx";
type AsideDataProps = {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
};

type AsideProps = {
  show: boolean;
};

const Aside = ({ show }: AsideProps) => {
  const context = useContext(UserContext);
  if (!context) {
    throw { message: "no data" };
  }
  const { Theme } = context;

  const AsideData1: AsideDataProps[] = [
    {
      icon: (
        <TravelIcon
          fill={Theme !== "dark" ? "#5f6368" : "#d4d6d9"}
          width={24}
          height={24}
        />
      ),
      label: "Travel",
    },
    {
      icon: (
        <TravelExploreIcon
          sx={{ fontSize: 24, color: Theme !== "dark" ? "#5f6368" : "#d4d6d9" }}
        />
      ),
      label: "Explore",
    },
    {
      icon: (
        <PlaneIcon
          fill={Theme !== "dark" ? "#4285f4" : "#669df6"}
          width={24}
          height={24}
        />
      ),
      label: "Flight",
      active: true,
    },
    {
      icon: (
        <HotelIcon
          sx={{ fontSize: 24, color: Theme !== "dark" ? "#5f6368" : "#d4d6d9" }}
        />
      ),
      label: "Hotels",
    },
    {
      icon: (
        <HouseIcon
          sx={{ fontSize: 24, color: Theme !== "dark" ? "#5f6368" : "#d4d6d9" }}
        />
      ),
      label: "Vacation rentals",
    },
  ];

  const AsideData2: AsideDataProps[] = [
    {
      icon: (
        <TimelineIcon
          fill={Theme !== "dark" ? "#5f6368" : "#d4d6d9"}
          width={24}
          height={24}
        />
      ),
      label: "Tracked flight prices",
    },
    {
      icon: (
        <LanguageOutlinedIcon
          sx={{ fontSize: 24, color: Theme !== "dark" ? "#5f6368" : "#d4d6d9" }}
        />
      ),
      label: "Change language",
    },
    {
      icon: (
        <LocalAtmOutlinedIcon
          sx={{ fontSize: 24, color: Theme !== "dark" ? "#5f6368" : "#d4d6d9" }}
        />
      ),
      label: "Change currency",
    },
    {
      icon: (
        <EditLocationOutlinedIcon
          sx={{ fontSize: 24, color: Theme !== "dark" ? "#5f6368" : "#d4d6d9" }}
        />
      ),
      label: "Hotels",
    },
  ];
  const AsideData3: AsideDataProps[] = [
    {
      icon: (
        <Gear
          fill={Theme !== "dark" ? "#5f6368" : "#d4d6d9"}
          width={24}
          height={24}
        />
      ),
      label: "Flights settings",
    },
    {
      icon: (
        <Info
          fill={Theme !== "dark" ? "#5f6368" : "#d4d6d9"}
          width={24}
          height={24}
        />
      ),
      label: "Feedback",
    },
    {
      icon: (
        <HelpOutlineOutlinedIcon
          sx={{ fontSize: 24, color: Theme !== "dark" ? "#5f6368" : "#d4d6d9" }}
        />
      ),
      label: "Help",
    },
  ];

  return (
    <aside
      className={clsx(
        "w-72 h-[90svh] dark:bg-[#303133] bg-white shadow-md fixed z-20 -translate-x-full transition-all",
        { "!-translate-x-0": show }
      )}
    >
      <div className="flex flex-col justify-between h-full">
        <div>
          <div className="flex flex-col after:content-[` `] after:border-b after:border-[#5f6368]">
            {AsideData1.map((data: AsideDataProps, index: number) => (
              <AsideItem
                icon={data.icon}
                label={data.label}
                active={data.active}
                key={index}
              />
            ))}
          </div>
          <div>
            {AsideData2.map((data: AsideDataProps, index: number) => (
              <AsideItem icon={data.icon} label={data.label} key={index} />
            ))}
          </div>
        </div>
        <div>
          <div className="border-t border-t-[#5f6368] my-2" />

          {AsideData3.map((data: AsideDataProps, index: number) => (
            <AsideItem icon={data.icon} label={data.label} key={index} />
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Aside;

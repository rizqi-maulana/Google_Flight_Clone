import { useState, useContext } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import { ReactComponent as LogoWhite } from "../../assets/image/googlelogo_clr_74x24px_color.svg";
import { ReactComponent as LogoDark } from "../../assets/image/googlelogo_light_clr_74x24px_white.svg";
import { UserContext } from "../../Context";
import { ReactComponent as AppIcon } from "../../assets/icon/app.svg";
import { ReactComponent as TravelIcon } from "../../assets/icon/travel.svg";
import { ReactComponent as PlaneIcon } from "../../assets/icon/plane.svg";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import HotelIcon from "@mui/icons-material/Hotel";
import HouseIcon from "@mui/icons-material/House";
import DefaultProfile from "../../assets/image/default.jpeg";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import { Check as CheckIcon } from "@mui/icons-material";
import clsx from "clsx";

type ThemeType = "system" | "dark" | "light";

const ThemeTooltip = ({ isVisible }: { isVisible: boolean }) => {
  if (!isVisible) return null;

  return (
    <div className="absolute top-full -right-10 mt-2 bg-[#3c4043] rounded-lg shadow-md py-1 px-2 z-50 whitespace-nowrap">
      <span className="text-[#E8EAED] text-sm">Change appearance</span>
    </div>
  );
};

const ThemeDropdown = ({
  onThemeChange,
  isVisible,
}: {
  onThemeChange: (theme: ThemeType) => void;
  isVisible: boolean;
}) => {
  const context = useContext(UserContext);
  if (!context) {
    throw { message: "no data" };
  }
  const { Theme } = context;
  const [SelectTheme, setSelectTheme] = useState<string>(Theme);

  const themes: {
    value: ThemeType;
    label: string;
  }[] = [
    {
      value: "system",
      label: "Use device default",
    },
    {
      value: "dark",
      label: "Dark theme",
    },
    {
      value: "light",
      label: "Light theme",
    },
  ];

  if (!isVisible) return null;

  return (
    <div className="absolute top-5 right-10 mt-2 dark:bg-[#303134] bg-white rounded-lg shadow-lg py-2 min-w-[200px] z-50">
      <div className="px-4 py-4 dark:text-[#9aa0a6] text-[#808589] text-base font-normal ml-12">
        Appearance
      </div>
      {themes.map((theme) => (
        <div
          key={theme.value}
          onClick={() => {
            onThemeChange(theme.value);
            setSelectTheme(theme.value);
          }}
          className="flex items-center justify-between px-4 py-4 hover:bg-[#f5f5f5] dark:hover:bg-[#37383b] cursor-pointer transition-colors duration-200"
        >
          {SelectTheme === theme.value && (
            <CheckIcon
              sx={{
                color: Theme != "dark" ? "#37383b" : "white",
                fontSize: 24,
              }}
            />
          )}
          {SelectTheme !== theme.value && <div className="w-5 h-5"></div>}
          <span
            className={clsx(
              "dark:text-[#E8EAED] text-[#202124] text-lg flex-grow ml-7",
              {
                "ml-[20px]": SelectTheme === theme.value,
              }
            )}
          >
            {theme.label}
          </span>
        </div>
      ))}
    </div>
  );
};

const Header = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("no context");
  }
  const { Theme, setTheme, setShowMenu, ShowMenu } = context;

  const [showThemeTooltip, setShowThemeTooltip] = useState(false);
  const [showThemeDropdown, setShowThemeDropdown] = useState(false);
  const [showAppsToast, setShowAppsToast] = useState(false);
  const [showProfileToast, setShowProfileToast] = useState(false);

  const handleThemeChange = (newTheme: ThemeType) => {
    setTheme(newTheme);
    setShowThemeDropdown(false);
  };

  const handleThemeClick = () => {
    setShowThemeDropdown(!showThemeDropdown);
    setShowThemeTooltip(false);
  };

  return (
    <header className="dark:bg-[#202124] bg-white sticky top-0 flex border-b border-[#5f6368] items-center justify-between p-[8px] px-[12px] z-50">
      <div className="flex items-center">
        <div className="flex items-center gap-3 pr-[30px] h-[50px]">
          <button
            onClick={() => setShowMenu(!ShowMenu)}
            className="dark:hover:bg-[#303134] hover:bg-[#f0f0f0] cursor-pointer rounded-full -mt-[10px] p-2 transition-all duration-200"
          >
            <MenuIcon
              sx={{
                color: Theme === "dark" ? "#E8EAED" : "#5f6368",
                fontSize: 24,
              }}
            />
          </button>
          {Theme === "dark" ? (
            <LogoDark className="cursor-pointer" />
          ) : (
            <LogoWhite className="cursor-pointer" />
          )}
        </div>
        <nav className="xl:flex hidden items-center gap-2">
          <button
            type="button"
            className="flex cursor-pointer items-center dark:hover:border-[#7e858c] hover:bg-[#a8c7fa]/10 dark:hover:text-[#a8c7fa] transition-all duration-200 font-normal dark:text-[#E8EAED] border dark:border-[#46474d] rounded-full gap-1 px-[16px] py-2 text-[#30324c] hover:bg-[#f6f9fd] hover:text-[#2c56a6] border-[#e8eaee] hover:border-[#e8eaee] dark:hover:bg-[#25272d]"
          >
            <TravelIcon fill={Theme === "dark" ? "#a8c7fa" : "#0060f0"} />
            Travel
          </button>
          <button
            type="button"
            className="flex cursor-pointer items-center dark:hover:border-[#7e858c] hover:bg-[#a8c7fa]/10 dark:hover:text-[#a8c7fa] transition-all duration-200 font-normal dark:text-[#E8EAED] border dark:border-[#46474d] rounded-full gap-1 px-[16px] py-2 text-[#30324c] hover:bg-[#f6f9fd] hover:text-[#2c56a6] border-[#e8eaee] hover:border-[#e8eaee] dark:hover:bg-[#25272d]"
          >
            <TravelExploreIcon
              sx={{
                color: Theme === "dark" ? "#a8c7fa" : "#0060f0",
                fontSize: 18,
              }}
            />
            Explore
          </button>
          <button
            type="button"
            className="text-[#3467d7] border-[#e8eaee] hover:border-[#e8eaee] hover:bg-[#e0ebfc] flex cursor-pointer items-center hover:bg-[#a8c7fa]/30 bg-[#a8c7fa]/25 dark:text-[#a8c7fa] transition-all duration-200 font-normal border dark:border-[#46474d] rounded-full gap-1 px-[16px] py-2"
          >
            <PlaneIcon fill={Theme === "dark" ? "#a8c7fa" : "#0060f0"} />
            Flights
          </button>
          <button
            type="button"
            className="text-[#30324c] hover:bg-[#f6f9fd] hover:text-[#2c56a6] border-[#e8eaee] hover:border-[#e8eaee] flex cursor-pointer items-center dark:hover:border-[#7e858c] hover:bg-[#a8c7fa]/10 dark:hover:text-[#a8c7fa] transition-all duration-200 font-normal dark:text-[#E8EAED] border dark:border-[#46474d] rounded-full gap-1 px-[16px] py-2 dark:hover:bg-[#25272d]"
          >
            <HotelIcon
              sx={{
                color: Theme === "dark" ? "#a8c7fa" : "#0060f0",
                fontSize: 18,
              }}
            />
            Hotels
          </button>
          <button
            type="button"
            className="text-[#30324c] hover:bg-[#f6f9fd] hover:text-[#2c56a6] border-[#e8eaee] hover:border-[#e8eaee] flex cursor-pointer items-center dark:hover:border-[#7e858c] hover:bg-[#a8c7fa]/10 dark:hover:text-[#a8c7fa] transition-all duration-200 font-normal dark:text-[#E8EAED] border dark:border-[#46474d] rounded-full gap-1 px-[16px] py-2 dark:hover:bg-[#25272d]"
          >
            <HouseIcon
              sx={{
                color: Theme === "dark" ? "#a8c7fa" : "#0060f0",
                fontSize: 18,
              }}
            />
            Vacation rentals
          </button>
        </nav>
      </div>

      <div className="flex gap-3 relative">
        <div className="flex gap-1">
          {/* Theme Toggle Button */}
          <div
            className="relative"
            onMouseEnter={() => {
              !showThemeDropdown &&
                setTimeout(() => {
                  setShowThemeTooltip(true);
                }, 500);
            }}
            onMouseLeave={() => {
              setTimeout(() => {
                setShowThemeTooltip(false);
              }, 500);
            }}
          >
            <div
              className="cursor-pointer hover:bg-[#f0f0f0] dark:hover:bg-[#303134] rounded-full p-2 px-3 transition-all duration-200"
              onClick={handleThemeClick}
            >
              {Theme === "light" ? (
                <BedtimeIcon
                  sx={{
                    color: Theme === "light" ? "#5f6368" : "#E8EAED",
                    fontSize: 18,
                  }}
                  className="cursor-pointer"
                />
              ) : (
                <LightModeOutlinedIcon
                  sx={{
                    color: Theme === "dark" ? "#E8EAED" : "#5f6368",
                    fontSize: 18,
                  }}
                  className="cursor-pointer"
                />
              )}
            </div>
            <ThemeTooltip isVisible={showThemeTooltip} />
            <ThemeDropdown
              onThemeChange={handleThemeChange}
              isVisible={showThemeDropdown}
            />
          </div>

          {/* Apps Button */}
          <div
            className="relative"
            onMouseEnter={() => {
              setTimeout(() => {
                setShowAppsToast(true);
              }, 500);
            }}
            onMouseLeave={() => {
              setTimeout(() => {
                setShowAppsToast(false);
              }, 500);
            }}
          >
            <div className="cursor-pointer hover:bg-[#f0f0f0] dark:hover:bg-[#303134] rounded-full p-2 transition-all duration-200">
              <AppIcon
                fill={Theme === "dark" ? "#E8EAED" : "#5f6368"}
                height={24}
                width={24}
              />
            </div>
            {showAppsToast && (
              <div className="absolute top-full -right-7 mt-2 bg-[#3c4043] rounded-lg shadow-md py-1 px-2 z-50">
                <span className="text-[#E8EAED] text-sm whitespace-nowrap">
                  Google apps
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Profile Button */}
        <div
          className="relative"
          onMouseEnter={() => {
            setTimeout(() => {
              setShowProfileToast(true);
            }, 500);
          }}
          onMouseLeave={() => {
            setInterval(() => {
              setShowProfileToast(false);
            }, 500);
          }}
        >
          <img
            width={32}
            height={32}
            src={DefaultProfile}
            alt="Profile"
            className="rounded-full self-center cursor-pointer"
          />
          {showProfileToast && (
            <div className="absolute top-full right-0 mt-2 bg-[#3c4043] rounded-lg shadow-lg py-1 px-4 z-50">
              <div className="text-[#E8EAED] font-bold text-sm">
                Google Account
              </div>
              <div className="text-[#bdc1c6] font-semibold text-sm mt-1">
                Rizqi Maulana
              </div>
              <div className="text-[#bdc1c6] font-semibold text-sm">
                maulanarizq26@gmail.com
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

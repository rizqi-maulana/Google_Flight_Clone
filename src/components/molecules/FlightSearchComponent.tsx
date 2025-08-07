import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useContext,
} from "react";
import { Calendar, Loader2 } from "lucide-react";
import { ReactComponent as SwapIcon } from "../../assets/icon/swap.svg";
import SearchIcon from "@mui/icons-material/Search";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import { ReactComponent as MyLocationIcon } from "../../assets/icon/mylocation.svg";
import DateRangeOutlinedIcon from "@mui/icons-material/DateRangeOutlined";
import ChevronLeftOutlinedIcon from "@mui/icons-material/ChevronLeftOutlined";
import AirplanemodeActiveIcon from "@mui/icons-material/AirplanemodeActive";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import ChevronRightOutlinedIcon from "@mui/icons-material/ChevronRightOutlined";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import clsx from "clsx";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { UserContext } from "../../Context";
// Type definitions
interface LocationSuggestion {
  id: string;
  name: string;
  description: string;
  iata: string;
  type: string;
}

interface LocationDropdownProps {
  locations: LocationsType | null;
  onSelect: (location: LocationSuggestion) => void;
  show: boolean;
  isLoading: boolean;
}

interface DropdownRefs {
  trip: React.RefObject<HTMLDivElement | null>;
  passenger: React.RefObject<HTMLDivElement | null>;
  class: React.RefObject<HTMLDivElement | null>;
  departure: React.RefObject<HTMLDivElement | null>;
  destination: React.RefObject<HTMLDivElement | null>;
}

interface LocationData {
  skyId: string;
  entityId: string;
  presentation: {
    title: string;
    suggestionTitle: string;
    subtitle: string;
  };
  navigation: {
    entityId: string;
    entityType: string;
    localizedName: string;
    relevantFlightParams: {
      skyId: string;
      entityId: string;
      flightPlaceType: string;
      localizedName: string;
    };
    relevantHotelParams: {
      entityId: string;
      entityType: string;
      localizedName: string;
    };
  };
}

interface LocationsType {
  status: boolean;
  timestamp: number;
  data: LocationData[];
}

interface FlightSearchRequest {
  originSkyId: string;
  destinationSkyId: string;
  originEntityId: string;
  destinationEntityId: string;
  date: string;
  returnDate?: string;
  cabinClass: string;
  adults: number;
  sortBy: string;
  currency: string;
  market: string;
  countryCode: string;
}

const API_KEY = process.env.REACT_APP_API_KEY;
const API_HOST = process.env.REACT_APP_API_HOST;
type TripType = "Round trip" | "One way" | "Multi-city";
type FlightClass = "Economy" | "Premium Economy" | "Business" | "First";
type DatePickerType = "departure" | "return";

const FlightSearchComponent: React.FC = () => {
  // State management
  const context = useContext(UserContext);
  if (!context) {
    throw { msg: "error" };
  }
  const { Theme } = context;
  const [tripType, setTripType] = useState<TripType>("Round trip");
  const [passengers, setPassengers] = useState<number>(1);
  const [totalPassengers, settotalPassengers] = useState<number>(1);
  const [Adult, setAdult] = useState<number>(1);
  const [Children, setChildren] = useState<number>(0);
  const [Infants, setInfants] = useState<number>(0);
  const [Infants2, setInfants2] = useState<number>(0);

  const [flightClass, setFlightClass] = useState<FlightClass>("Economy");
  const [departure, setDeparture] = useState<string>("");
  const [destination, setDestination] = useState<string>("");
  const [departureDate, setDepartureDate] = useState<Date>(new Date());
  const [returnDate, setReturnDate] = useState<Date>(new Date(2024, 8, 10));
  const [SearchQuery, setSearchQuery] = useState<LocationsType | null>(null);
  const [HotelName, setHotelName] = useState<{ show: boolean; name: string }>({
    show: false,
    name: "",
  });

  const [isLoadingLocations, setIsLoadingLocations] = useState<boolean>(false);
  const [isSearchingFlights, setIsSearchingFlights] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  // UI states
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [datePickerType, setDatePickerType] =
    useState<DatePickerType>("departure");
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [showDestinationDropdown, setShowDestinationDropdown] =
    useState<boolean>(false);
  const [showDepartureDropdown, setShowDepartureDropdown] =
    useState<boolean>(false);
  const [showTripDropdown, setShowTripDropdown] = useState<boolean>(false);
  const [showPassengerDropdown, setShowPassengerDropdown] =
    useState<boolean>(false);
  const [showClassDropdown, setShowClassDropdown] = useState<boolean>(false);

  const [selectedDeparture, setSelectedDeparture] =
    useState<LocationSuggestion | null>(null);
  const [selectedDestination, setSelectedDestination] =
    useState<LocationSuggestion | null>(null);

  // Refs
  const dropdownRefs: DropdownRefs = {
    trip: useRef<HTMLDivElement | null>(null),
    passenger: useRef<HTMLDivElement | null>(null),
    class: useRef<HTMLDivElement | null>(null),
    departure: useRef<HTMLDivElement | null>(null),
    destination: useRef<HTMLDivElement | null>(null),
  };

  const tripTypes: TripType[] = ["Round trip", "One way", "Multi-city"];
  const flightClasses: FlightClass[] = [
    "Economy",
    "Premium Economy",
    "Business",
    "First",
  ];

  const months: string[] = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const weekDays: string[] = ["S", "M", "T", "W", "T", "F", "S"];

  // Utility functions
  const formatDateForDisplay = (date: Date): string => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return `${days[date.getDay()]}, ${
      months[date.getMonth()]
    } ${date.getDate()}`;
  };

  const isSameDay = (date1: Date, date2: Date): boolean => {
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  const isInRange = (date: Date, start: Date, end: Date): boolean => {
    if (!start || !end) return false;
    return date >= start && date <= end;
  };

  const getDaysInMonth = (date: Date): (Date | null)[] => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];

    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  // API functions
  const searchLocations = async (query: string): Promise<void> => {
    if (!query || query.length < 2) {
      setSearchQuery(null);
      return;
    }
    if (!API_KEY || !API_HOST) {
      throw new Error("Missing API_KEY or API_HOST");
    }
    setIsLoadingLocations(true);
    try {
      const res = await fetch(
        `https://sky-scrapper.p.rapidapi.com/api/v1/flights/searchAirport?query=${query}`,
        {
          headers: {
            "x-rapidapi-host": API_HOST,
            "x-rapidapi-key": API_KEY,
          },
        }
      );
      const data = await res.json();
      console.log(data);
      setSearchQuery(data);
      //   status: true,
      //   timestamp: 1754402969121,
      //   data: [
      //     {
      //       skyId: "CGKI",
      //       entityId: "27539774",
      //       presentation: {
      //         title: "Jakarta",
      //         suggestionTitle: "Jakarta (Any)",
      //         subtitle: "Indonesia",
      //       },
      //       navigation: {
      //         entityId: "27539774",
      //         entityType: "CITY",
      //         localizedName: "Jakarta",
      //         relevantFlightParams: {
      //           skyId: "CGKI",
      //           entityId: "27539774",
      //           flightPlaceType: "CITY",
      //           localizedName: "Jakarta",
      //         },
      //         relevantHotelParams: {
      //           entityId: "27539774",
      //           entityType: "CITY",
      //           localizedName: "Jakarta",
      //         },
      //       },
      //     },
      //     {
      //       skyId: "CGK",
      //       entityId: "95673340",
      //       presentation: {
      //         title: "Soekarno-Hatta",
      //         suggestionTitle: "Soekarno-Hatta (CGK)",
      //         subtitle: "Indonesia",
      //       },
      //       navigation: {
      //         entityId: "95673340",
      //         entityType: "AIRPORT",
      //         localizedName: "Soekarno-Hatta",
      //         relevantFlightParams: {
      //           skyId: "CGK",
      //           entityId: "95673340",
      //           flightPlaceType: "AIRPORT",
      //           localizedName: "Soekarno-Hatta",
      //         },
      //         relevantHotelParams: {
      //           entityId: "27539774",
      //           entityType: "CITY",
      //           localizedName: "Jakarta",
      //         },
      //       },
      //     },
      //     {
      //       skyId: "HLP",
      //       entityId: "104120220",
      //       presentation: {
      //         title: "Halim Perdana Kusuma",
      //         suggestionTitle: "Halim Perdana Kusuma (HLP)",
      //         subtitle: "Indonesia",
      //       },
      //       navigation: {
      //         entityId: "104120220",
      //         entityType: "AIRPORT",
      //         localizedName: "Halim Perdana Kusuma",
      //         relevantFlightParams: {
      //           skyId: "HLP",
      //           entityId: "104120220",
      //           flightPlaceType: "AIRPORT",
      //           localizedName: "Halim Perdana Kusuma",
      //         },
      //         relevantHotelParams: {
      //           entityId: "27539774",
      //           entityType: "CITY",
      //           localizedName: "Jakarta",
      //         },
      //       },
      //     },
      //   ],
      // });
    } catch (error) {
      console.error("Error searching locations:", error);
    } finally {
      setIsLoadingLocations(false);
    }
  };

  const searchFlights = async (): Promise<void> => {
    if (!selectedDeparture || !selectedDestination) {
      setSearchError("Please select both departure and destination locations");
      return;
    }
    if (!API_KEY || !API_HOST) {
      throw new Error("Missing API_KEY or API_HOST");
    }
    setIsSearchingFlights(true);
    setSearchError(null);

    try {
      const requestBody: FlightSearchRequest = {
        originSkyId: selectedDeparture.id,
        destinationSkyId: selectedDestination.id,
        originEntityId: selectedDeparture.id,
        destinationEntityId: selectedDestination.id,
        date: departureDate.toISOString().split("T")[0],
        returnDate:
          tripType === "Round trip"
            ? returnDate.toISOString().split("T")[0]
            : undefined,
        cabinClass: flightClass.toLowerCase().replace(" ", ""),
        adults: passengers,
        sortBy: "best",
        currency: "USD",
        market: "en-US",
        countryCode: "US",
      };

      const response = await fetch(
        `https://${API_HOST}/api/v1/flights/searchFlights`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-RapidAPI-Key": API_KEY,
            "X-RapidAPI-Host": API_HOST,
          },
          body: JSON.stringify(requestBody),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setSearchQuery(data);
      console.log("Flight results:", data);
    } catch (error) {
      console.error("Error searching flights:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      setSearchError(`Search failed: ${errorMessage}`);
    } finally {
      setIsSearchingFlights(false);
    }
  };

  // Event handlers
  // const swapLocations = (): void => {
  //   const tempDeparture = selectedDeparture;
  //   const tempDepartureText = departure;

  //   setSelectedDeparture(selectedDestination);
  //   setDeparture(destination);

  //   setSelectedDestination(tempDeparture);
  //   setDestination(tempDepartureText);
  // };

  const adjustDate = (
    dateType: DatePickerType,
    direction: "next" | "prev"
  ): void => {
    const currentDate = dateType === "departure" ? departureDate : returnDate;
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + (direction === "next" ? 1 : -1));

    if (dateType === "departure") {
      setDepartureDate(newDate);
    } else {
      setReturnDate(newDate);
    }
  };

  const openDatePicker = (type: DatePickerType): void => {
    setDatePickerType(type);
    setShowDatePicker(true);
    const targetDate = type === "departure" ? departureDate : returnDate;
    setCurrentMonth(new Date(targetDate.getFullYear(), targetDate.getMonth()));
  };

  const selectDate = (date: Date): void => {
    if (datePickerType === "departure") {
      setDepartureDate(date);
      if (tripType === "Round trip") {
        setDatePickerType("return");
      } else {
        setShowDatePicker(false);
      }
    } else {
      setReturnDate(date);
      setShowDatePicker(false);
      setDatePickerType("departure");
    }
  };

  const nextMonth = (): void => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
    );
  };

  const prevMonth = (): void => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    );
  };

  const resetDates = (): void => {
    setDepartureDate(new Date(2024, 8, 5));
    setReturnDate(new Date(2024, 8, 10));
    setDatePickerType("departure");
    setCurrentMonth(new Date(2024, 8));
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      Object.entries(dropdownRefs).forEach(([key, ref]) => {
        if (ref.current && !ref.current.contains(event.target as Node)) {
          switch (key) {
            case "trip":
              setShowTripDropdown(false);
              break;
            case "passenger":
              setShowPassengerDropdown(false);
              break;
            case "class":
              setShowClassDropdown(false);
              break;
            case "departure":
              setShowDepartureDropdown(false);
              break;
            case "destination":
              setShowDestinationDropdown(false);
              break;
          }
        }
      });
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const HandleAddPassenger = useCallback(() => {
    setPassengers(passengers + 1);
  }, [Adult, Children, Infants, Infants2]);

  const HandleRemovePassenger = useCallback(() => {
    if (passengers === 1) {
      setPassengers(1);
    }
    setPassengers(passengers - 1);
  }, [Adult, Children, Infants, Infants2]);

  // Components
  const LocationDropdown: React.FC<LocationDropdownProps> = ({
    locations,
    onSelect,
    show,
    isLoading,
  }) => {
    if (!show) return null;
    if (locations === null) return null;

    const groupedByHotelReduce: Record<string, LocationData[]> =
      locations?.data.reduce((acc, item) => {
        const key = item.navigation.relevantHotelParams.localizedName;
        if (!acc[key]) {
          acc[key] = [];
        }
        acc[key].push(item);
        return acc;
      }, {} as Record<string, LocationData[]>);

    return (
      <div className="absolute top-full left-0 right-0 mt-2 bg-[#36373a] w-96 rounded-md shadow-2xl z-20 border border-[#6f7277] h-max overflow-y-auto locationdropdown">
        {isLoading ? (
          <div className="flex items-center justify-center p-4">
            <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
            <span className="ml-2 text-gray-300">Searching locations...</span>
          </div>
        ) : !locations?.status ? (
          <div className="p-4 text-[#e9eaed] text-center">
            No locations found. Try a different search term.
          </div>
        ) : (
          <div>
            {Object.entries(groupedByHotelReduce).map(
              ([hotelName, locationGroup]) => (
                <div key={hotelName}>
                  <div className="text-[#dcdee1] hover:bg-[#5e5f62] pl-4 flex items-center justify-between w-full">
                    <div>
                      <LocationOnOutlinedIcon
                        sx={{ fontSize: 24, color: "#dcdee1" }}
                      />
                      {hotelName}
                    </div>
                    <button
                      onClick={() =>
                        setHotelName({ show: !HotelName.show, name: hotelName })
                      }
                      className={clsx(
                        "cursor-pointer hover:bg-[#3d3e41] rounded-full p-2 transition-all duration-200",
                        {
                          "rotate-180":
                            hotelName === HotelName.name && HotelName.show,
                        }
                      )}
                    >
                      <KeyboardArrowDownOutlinedIcon
                        sx={{ fontSize: 30, color: "#dcdee1" }}
                      />
                    </button>
                  </div>
                  <div
                    className={clsx("hidden", {
                      "!block": hotelName === HotelName.name && HotelName.show,
                    })}
                  >
                    {locationGroup.map((location) => (
                      <button
                        key={location.skyId}
                        onClick={() =>
                          onSelect({
                            id: location.skyId || location.entityId,
                            name: location.presentation.title,
                            description: location.presentation.subtitle,
                            iata: location.skyId,
                            type: location.navigation.entityType,
                          })
                        }
                        className="w-full pl-14 flex hover:bg-[#5e5f62] items-start gap-3 p-4 text-left transition-colors last:rounded-b-xl border-b border-slate-700 last:border-b-0"
                      >
                        <div className="flex-shrink-0 mt-1">
                          {location.navigation.entityType === "AIRPORT" ? (
                            <AirplanemodeActiveIcon
                              sx={{ fontSize: 24, color: "#dcdee1" }}
                            />
                          ) : (
                            <LocationOnOutlinedIcon
                              sx={{ fontSize: 24, color: "#dcdee1" }}
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="text-[#e9eaed] font-medium truncate">
                              <h3 className="flex items-center gap-2">
                                {location.presentation.title.split(",")[0]}{" "}
                                <span className="text-gray-400 text-sm">
                                  {location.skyId}
                                </span>
                              </h3>
                            </div>
                          </div>
                          <div className="text-[#e9eaed] text-sm truncate">
                            {location.presentation.subtitle}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-max p-4 mt-0 xl:mt-5 max-w-7xl mx-auto">
      <div className="w-full mx-auto">
        <div className="dark:bg-[#36373a] rounded-md shadow-[rgba(0,0,0,0.35)_0px_5px_15px] dark:border bg-white border-black">
          {/* Top Controls */}
          <div className="flex items-center justify-between p-4 border-b border-[#6f7277]">
            <div className="flex items-center gap-2">
              {/* Trip Type */}
              <div
                className={clsx(
                  "relative hover:bg-[#f6f6f6] dark:hover:bg-[#3e3e41] p-2 rounded-t-md transition-colors hoverline",
                  {
                    "bg-[#95baf7]/30 hover:bg-[#88a9e1]/50 active-border":
                      showTripDropdown,
                  }
                )}
                ref={dropdownRefs.trip}
              >
                <button
                  onClick={() => {
                    setShowTripDropdown(!showTripDropdown);
                    setShowPassengerDropdown(false);
                    setShowClassDropdown(false);
                  }}
                  className="flex items-center gap-2 text-[#70757a] dark:text-[#bfc2c6]"
                >
                  <SwapIcon fill={Theme !== "dark" ? "#70757a" : "#a3a8ae"} />

                  {tripType}
                  <ArrowDropDownIcon
                    className={clsx({
                      "rotate-180": showTripDropdown,
                    })}
                    sx={{
                      fontSize: 20,
                      color: showTripDropdown
                        ? "#95baf7"
                        : Theme !== "dark"
                        ? "#70757a"
                        : "#a3a8ae",
                    }}
                  />
                </button>
                {showTripDropdown && (
                  <div className="absolute top-full hover:bg-[#f6f6f6] bg-white mt-3 dark:bg-[#36373a] rounded-lg shadow-md z-10 min-w-[150px]">
                    {tripTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => {
                          setTripType(type);
                          setShowTripDropdown(false);
                        }}
                        className={clsx(
                          "block w-full text-[#384657] text-lg text-left px-4 py-2 dark:text-[#a3a8ae] hover:bg-[#88a9e1]/50 first:rounded-t-lg last:rounded-b-lg transition-colors",
                          {
                            "bg-[#88a9e1]/50": tripType === type,
                          }
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Passengers */}
              <div
                className={clsx(
                  "relative hover:bg-[#f6f6f6] dark:hover:bg-[#3e3e41] p-2 rounded-t-md transition-colors hoverline",
                  {
                    "bg-[#88a9e1]/50 hover:bg-[#88a9e1]/50 active-border":
                      showPassengerDropdown,
                  }
                )}
                ref={dropdownRefs.passenger}
              >
                <button
                  onClick={() => {
                    setShowTripDropdown(false);
                    setShowPassengerDropdown(!showPassengerDropdown);
                    setShowClassDropdown(false);
                  }}
                  className="flex items-center gap-2 text-[#70757a] dark:text-[#bfc2c6]"
                >
                  <PersonOutlineIcon
                    sx={{
                      fontSize: 20,
                      color: Theme !== "dark" ? "#70757a" : "#a3a8ae",
                    }}
                  />
                  {totalPassengers}
                  <ArrowDropDownIcon
                    sx={{
                      fontSize: 20,
                      color: showPassengerDropdown
                        ? "#95baf7"
                        : Theme !== "dark"
                        ? "#70757a"
                        : "#a3a8ae",
                    }}
                    className={clsx({
                      "rotate-180": showPassengerDropdown,
                    })}
                  />
                </button>
                {showPassengerDropdown && (
                  <div className="absolute top-full mt-3 bg-white dark:bg-[#36373a] rounded-lg shadow-md z-[11] p-4 w-[230px]">
                    <div className="grid gap-7">
                      <div className="flex items-center justify-between">
                        <span
                          className={clsx(
                            "dark:text-[#9aa0a6] text-lg text-[#384657]",
                            {
                              "!text-[#f1958e]":
                                (Adult >= 1 && passengers >= 10) ||
                                Infants2 > Adult ||
                                Infants > Adult * 2,
                            }
                          )}
                        >
                          Adults
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            disabled={Adult === 1}
                            onClick={() => {
                              setAdult(Math.max(1, Adult - 1));
                              HandleRemovePassenger();
                            }}
                            className={clsx(
                              "w-8 h-8 bg-slate-600 hover:bg-[#88a9e1]/50 text-[#9aa0a6] rounded-md transition-colors",
                              {
                                "!bg-[#4b4c50] hover:bg-[#4b4c50] cursor-auto":
                                  Adult === 1,
                                "!bg-[#e8f0fe]": Adult >= 2 && Theme !== "dark",
                                "!bg-[#e7e8e8]":
                                  Adult === 1 && Theme !== "dark",
                              }
                            )}
                          >
                            <RemoveIcon
                              sx={{
                                fontSize: 18,
                                color:
                                  Adult === 1
                                    ? "#9aa0a6"
                                    : Theme !== "dark"
                                    ? "#3378d8"
                                    : "#9aa0a6",
                              }}
                            />
                          </button>
                          <span className="text-[#9aa0a6] w-8 text-center">
                            {Adult}
                          </span>
                          <button
                            onClick={() => {
                              setAdult(Math.min(9, Adult + 1));
                              HandleAddPassenger();
                            }}
                            disabled={Adult >= 9}
                            className={clsx(
                              "w-8 h-8 bg-[#e8f0fe] dark:bg-slate-600 hover:bg-[#88a9e1]/50 text-[#9aa0a6] rounded-md transition-colors",
                              {
                                "!bg-[#4b4c50] hover:bg-[#4b4c50] cursor-auto":
                                  Adult >= 9,
                                "!bg-[#e7e8e8]": Adult >= 9 && Theme !== "dark",
                              }
                            )}
                          >
                            <AddIcon
                              sx={{
                                fontSize: 18,
                                color:
                                  Adult >= 9
                                    ? "#9aa0a6"
                                    : Theme !== "dark"
                                    ? "#3378d8"
                                    : "#9aa0a6",
                              }}
                            />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span
                            className={clsx(
                              "dark:text-[#9aa0a6] text-lg text-[#384657]",
                              {
                                "!text-[#f1958e]":
                                  Children >= 1 && passengers >= 10,
                              }
                            )}
                          >
                            Children
                          </span>
                          <span
                            className={clsx("text-sm text-[#9aa0a6]", {
                              "!text-[#f1958e]":
                                Children >= 1 && passengers >= 10,
                            })}
                          >
                            Aged 2-11
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setChildren(Math.max(0, Children - 1));
                              HandleRemovePassenger();
                            }}
                            disabled={Children === 0}
                            className={clsx(
                              "w-8 h-8 bg-slate-600 hover:bg-[#88a9e1]/50 text-[#9aa0a6] rounded-md transition-colors",
                              {
                                "!bg-[#4b4c50] hover:bg-[#4b4c50] cursor-auto":
                                  Children <= 0,
                                "!bg-[#e8f0fe]":
                                  Children >= 1 && Theme !== "dark",
                                "!bg-[#e7e8e8]":
                                  Children <= 0 && Theme !== "dark",
                              }
                            )}
                          >
                            <RemoveIcon
                              sx={{
                                fontSize: 18,
                                color:
                                  Children <= 0
                                    ? "#9aa0a6"
                                    : Theme !== "dark"
                                    ? "#3378d8"
                                    : "#9aa0a6",
                              }}
                            />
                          </button>
                          <span className="text-[#9aa0a6] w-8 text-center">
                            {Children}
                          </span>
                          <button
                            onClick={() => {
                              setChildren(Math.min(9, Children + 1));
                              HandleAddPassenger();
                            }}
                            disabled={Children >= 9}
                            className={clsx(
                              "w-8 h-8 bg-[#e8f0fe] dark:bg-slate-600 hover:bg-[#88a9e1]/50 text-[#9aa0a6] rounded-md transition-colors",
                              {
                                "!bg-[#4b4c50] hover:bg-[#4b4c50] cursor-auto":
                                  Children >= 9,
                                "!bg-[#e7e8e8]":
                                  Children >= 9 && Theme !== "dark",
                              }
                            )}
                          >
                            <AddIcon
                              sx={{
                                fontSize: 18,
                                color:
                                  Children >= 9
                                    ? "#9aa0a6"
                                    : Theme !== "dark"
                                    ? "#3378d8"
                                    : "#9aa0a6",
                              }}
                            />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span
                            className={clsx(
                              "dark:text-[#9aa0a6] text-[#384657] text-lg",
                              {
                                "!text-[#f1958e]":
                                  (Infants >= 1 && passengers >= 10) ||
                                  Infants > Adult * 2,
                              }
                            )}
                          >
                            Infants
                          </span>
                          <span
                            className={clsx("text-sm text-[#9aa0a6]", {
                              "!text-[#f1958e]":
                                (Infants >= 1 && passengers >= 10) ||
                                Infants > Adult * 2,
                            })}
                          >
                            In seat
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              HandleRemovePassenger();

                              setInfants(Math.max(0, Infants - 1));
                            }}
                            disabled={Infants === 0}
                            className={clsx(
                              "w-8 h-8 bg-slate-600 hover:bg-[#88a9e1]/50 text-[#9aa0a6] rounded-md transition-colors",
                              {
                                "!bg-[#4b4c50] hover:bg-[#4b4c50] cursor-auto":
                                  Infants <= 0,
                                "!bg-[#e8f0fe]":
                                  Infants >= 1 && Theme !== "dark",
                                "!bg-[#e7e8e8]":
                                  Infants <= 0 && Theme !== "dark",
                              }
                            )}
                          >
                            <RemoveIcon
                              sx={{
                                fontSize: 18,
                                color:
                                  Infants <= 0
                                    ? "#9aa0a6"
                                    : Theme !== "dark"
                                    ? "#3378d8"
                                    : "#9aa0a6",
                              }}
                            />
                          </button>
                          <span className="text-[#9aa0a6] w-8 text-center">
                            {Infants}
                          </span>
                          <button
                            onClick={() => {
                              setInfants(Math.min(9, Infants + 1));
                              HandleAddPassenger();
                            }}
                            disabled={Infants >= 9}
                            className={clsx(
                              "w-8 h-8 bg-[#e8f0fe] dark:bg-slate-600 hover:bg-[#88a9e1]/50 text-[#9aa0a6] rounded-md transition-colors",
                              {
                                "!bg-[#4b4c50] hover:bg-[#4b4c50] cursor-auto":
                                  Infants >= 9,
                                "!bg-[#e7e8e8]":
                                  Infants >= 9 && Theme !== "dark",
                              }
                            )}
                          >
                            <AddIcon
                              sx={{
                                fontSize: 18,
                                color:
                                  Infants >= 9
                                    ? "#9aa0a6"
                                    : Theme !== "dark"
                                    ? "#3378d8"
                                    : "#9aa0a6",
                              }}
                            />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span
                            className={clsx(
                              "dark:text-[#9aa0a6] text-[#384657] text-lg",
                              {
                                "!text-[#f1958e]":
                                  (Infants2 >= 1 && passengers >= 10) ||
                                  Infants2 > Adult,
                              }
                            )}
                          >
                            Infants
                          </span>
                          <span
                            className={clsx("text-sm text-[#9aa0a6]", {
                              "!text-[#f1958e]":
                                (Infants2 >= 1 && passengers >= 10) ||
                                Infants2 > Adult,
                            })}
                          >
                            On lap
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              HandleRemovePassenger();
                              setInfants2(Math.max(0, Infants2 - 1));
                            }}
                            disabled={Infants2 === 0}
                            className={clsx(
                              "w-8 h-8 bg-slate-600 hover:bg-[#88a9e1]/50 text-[#9aa0a6] rounded-md transition-colors",
                              {
                                "!bg-[#4b4c50] hover:bg-[#4b4c50] cursor-auto":
                                  Infants2 <= 0,
                                "!bg-[#e8f0fe]":
                                  Infants2 >= 1 && Theme !== "dark",
                                "!bg-[#e7e8e8]":
                                  Infants2 <= 0 && Theme !== "dark",
                              }
                            )}
                          >
                            <RemoveIcon
                              sx={{
                                fontSize: 18,
                                color:
                                  Infants2 <= 0
                                    ? "#9aa0a6"
                                    : Theme !== "dark"
                                    ? "#3378d8"
                                    : "#9aa0a6",
                              }}
                            />
                          </button>
                          <span className="text-[#9aa0a6] w-8 text-center">
                            {Infants2}
                          </span>
                          <button
                            onClick={() => {
                              setInfants2(Math.min(9, Infants2 + 1));
                              HandleAddPassenger();
                            }}
                            disabled={Infants2 >= 9}
                            className={clsx(
                              "w-8 h-8 bg-[#e8f0fe] dark:bg-slate-600 hover:bg-[#88a9e1]/50 text-[#9aa0a6] rounded-md transition-colors",
                              {
                                "!bg-[#4b4c50] hover:bg-[#4b4c50] cursor-auto":
                                  Infants2 >= 9,
                                "!bg-[#e7e8e8]":
                                  Infants2 >= 9 && Theme !== "dark",
                              }
                            )}
                          >
                            <AddIcon
                              sx={{
                                fontSize: 18,
                                color:
                                  Infants2 >= 9
                                    ? "#9aa0a6"
                                    : Theme !== "dark"
                                    ? "#3378d8"
                                    : "#9aa0a6",
                              }}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                    {passengers > 9 ? (
                      <div className="text-[#f1958e] mt-5 flex items-start gap-2">
                        <ErrorOutlineIcon sx={{ fontSize: 16 }} />
                        <p>Sorry, we do not support more than 9 passengers.</p>
                      </div>
                    ) : Infants2 > Adult ? (
                      <div className="text-[#f1958e] mt-5 flex items-start gap-2">
                        <ErrorOutlineIcon sx={{ fontSize: 16 }} />
                        <p>
                          You must have at least one adult per infant on lap.
                        </p>
                      </div>
                    ) : Infants > Adult * 2 ? (
                      <div className="text-[#f1958e] mt-5 flex items-start gap-2">
                        <ErrorOutlineIcon sx={{ fontSize: 16 }} />
                        <p>You must have at least one adult per two infants.</p>
                      </div>
                    ) : (
                      <div className="w-full mt-3 flex items-center py-4 justify-end">
                        <button
                          onClick={() => {
                            setPassengers(1);
                            settotalPassengers(1);
                            setAdult(1);
                            setChildren(0);
                            setInfants(0);
                            setInfants2(0);
                            setShowPassengerDropdown(false);
                          }}
                          className="text-lg text-[#3b87eb] dark:text-[#88a9e1] font-medium py-1 px-6 rounded-full hover:bg-[#a7c2ef]/10 hover:text-[#1b51a8] dark:hover:text-[#a7c2ef]"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => {
                            settotalPassengers(passengers);
                            setShowPassengerDropdown(false);
                          }}
                          className="text-lg text-[#3b87eb] dark:text-[#88a9e1] font-medium py-1 px-6 rounded-full hover:bg-[#a7c2ef]/10 hover:text-[#1b51a8] dark:hover:text-[#a7c2ef]"
                        >
                          Done
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Flight Class */}
              <div
                className={clsx(
                  "relative hover:bg-[#f6f6f6] dark:hover:bg-[#3e3e41] p-2 rounded-t-md transition-colors hoverline",
                  {
                    "bg-[#88a9e1]/50 hover:bg-[#88a9e1]/50 active-border":
                      showClassDropdown,
                  }
                )}
                ref={dropdownRefs.class}
              >
                <button
                  onClick={() => {
                    setShowTripDropdown(false);
                    setShowPassengerDropdown(false);
                    setShowClassDropdown(!showClassDropdown);
                  }}
                  className="flex items-center gap-2 text-[#70757a] dark:text-[#bfc2c6]"
                >
                  {flightClass}
                  <ArrowDropDownIcon
                    sx={{
                      fontSize: 20,
                      color: showClassDropdown
                        ? "#95baf7"
                        : Theme !== "dark"
                        ? "#70757a"
                        : "#a3a8ae",
                    }}
                    className={clsx({
                      "rotate-180": showClassDropdown,
                    })}
                  />
                </button>
                {showClassDropdown && (
                  <div className="absolute top-full mt-3 bg-white dark:bg-[#36373a] rounded-lg shadow-md z-[11] min-w-[180px]">
                    {flightClasses.map((cls) => (
                      <button
                        key={cls}
                        onClick={() => {
                          setFlightClass(cls);
                          setShowClassDropdown(false);
                        }}
                        className="block w-full text-lg text-left px-4 py-2 text-[#384657] dark:text-[#a3a8ae] hover:bg-[#88a9e1]/50 first:rounded-t-lg last:rounded-b-lg transition-colors"
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Search Form */}
          <div className="p-6">
            <div className="flex xl:flex-row flex-col items-center justify-between gap-4 mb-6">
              <div className="relative flex items-center justify-between gap-2 xl:w-3/5 w-full">
                {/* Departure Input */}
                <div
                  className="relative xlw-1/2 w-full"
                  ref={dropdownRefs.departure}
                >
                  <div className="relative">
                    <div className="absolute left-6 top-1/2 transform -translate-y-1/2">
                      <MyLocationIcon fill="#a3a8ae" />
                    </div>
                    <input
                      type="text"
                      value={departure}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          searchLocations(departure);
                        }
                      }}
                      onChange={(e) => {
                        setDeparture(e.target.value);
                        setShowDepartureDropdown(true);
                      }}
                      onFocus={() => {
                        setShowDepartureDropdown(true);
                        // if (departure && departure !== "Where from?") {
                        //   // searchLocations(departure);
                        // }
                      }}
                      onClick={() => {
                        if (departure === "Where from?") {
                          setDeparture("");
                        }
                      }}
                      placeholder="Where from?"
                      className="w-full bg-white dark:bg-[#36373a] py-5 pr-4 pl-16 text-[#202124] dark:text-[#dcdee1] rounded-md border border-[#dadce0] dark:border-[#6f7277] hover:border-[#a3a8ae] hover:outline-none transition-colors"
                    />
                  </div>
                  <LocationDropdown
                    locations={SearchQuery}
                    onSelect={(location: LocationSuggestion) => {
                      setSelectedDeparture(location);
                      setDeparture(location.name);
                      setShowDepartureDropdown(false);
                      setSearchQuery(null);
                    }}
                    show={showDepartureDropdown}
                    isLoading={isLoadingLocations}
                  />
                </div>
                <div className="z-10 absolute left-1/2 -translate-x-1/2 border-x p-1 rounded-full transition-colors bg-white dark:bg-[#36373a] border-[#6f7277]">
                  <SwapHorizIcon sx={{ fontSize: 24, color: "#797b7e" }} />
                </div>
                <div
                  className="relative xlw-1/2 w-full"
                  ref={dropdownRefs.destination}
                >
                  <div className="relative">
                    <div className="absolute left-6 top-1/2 transform -translate-y-1/2">
                      <LocationOnOutlinedIcon
                        sx={{ fontSize: 24, color: "#a3a8ae" }}
                      />
                    </div>
                    <input
                      type="text"
                      value={destination}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          searchLocations(destination);
                        }
                      }}
                      onChange={(e) => {
                        setDestination(e.target.value);
                        setShowDestinationDropdown(true);
                      }}
                      onFocus={() => {
                        setShowDestinationDropdown(true);
                        if (
                          destination &&
                          destination !== "Europe" &&
                          destination !== "Where to?"
                        ) {
                          // searchLocations(destination);
                        }
                      }}
                      onClick={() => {
                        if (
                          destination === "Europe" ||
                          destination === "Where to?"
                        ) {
                          setDestination("");
                        }
                      }}
                      placeholder="Where to?"
                      className="w-full py-5 pr-4 pl-16 rounded-md transition-colors hover:border-[#a3a8ae] hover:outline-none bg-white text-[#202124] border border-[#dadce0] dark:bg-[#36373a] dark:text-[#dcdee1] dark:border-[#6f7277]"
                    />
                  </div>
                  <LocationDropdown
                    locations={SearchQuery}
                    onSelect={(location: LocationSuggestion) => {
                      setSelectedDestination(location);
                      setSearchQuery(null);
                      setDestination(location.name);
                      setShowDestinationDropdown(false);
                    }}
                    show={showDestinationDropdown}
                    isLoading={isLoadingLocations}
                  />
                </div>
              </div>

              {/* Date Selector */}
              <div className="flex xl:w-2/5 w-full">
                {/* Departure Date */}
                <div className="flex-1">
                  <button
                    onClick={() => openDatePicker("departure")}
                    className="w-full text-left"
                  >
                    <div className="relative">
                      {/* <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-blue-400" /> */}
                      <DateRangeOutlinedIcon
                        className="absolute left-5 top-1/2 transform -translate-y-1/2"
                        sx={{ fontSize: 24, color: "#a3a8ae" }}
                      />
                      <div
                        className={clsx(
                          "dark:bg-[#36373a] bg-white text-[#dcdee1] pl-14 pr-0 py-5  rounded-l-md border border-r-transparent dark:border-[#6f7277] dark:hover:border-[#a3a8ae] border-[#dadce0] hover:border-[#9aa0a6] transition-colors",
                          {
                            "rounded-md": tripType === "One way",
                          }
                        )}
                      >
                        <div className="font-medium text-[#5f6368] dark:text-inherit">
                          {formatDateForDisplay(departureDate)}
                        </div>
                      </div>
                      <div className="absolute gap-2 right-2 top-1/2 transform -translate-y-1/2 flex">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            adjustDate("departure", "prev");
                          }}
                          className="text-[#5f6368] dark:text-[#e9eaed] dark:hover:text-white transition-colors"
                        >
                          <ChevronLeftOutlinedIcon
                            sx={{
                              fontSize: 24,
                              color: Theme !== "dark" ? "5f6368" : "#e9eaed",
                            }}
                          />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            adjustDate("departure", "next");
                          }}
                          className="text-[#5f6368] dark:text-[#e9eaed] dark:hover:text-white transition-colors"
                        >
                          <ChevronRightOutlinedIcon
                            sx={{
                              fontSize: 24,
                              color: Theme !== "dark" ? "5f6368" : "#e9eaed",
                            }}
                          />
                        </button>
                      </div>
                      <div className="border-r dark:border-[#6f7277] border-[#9aa0a6] w-1 absolute top-1/2 -translate-y-1/2 right-0 h-3/4" />
                    </div>
                  </button>
                </div>

                {/* Return Date */}
                {tripType === "Round trip" && (
                  <div className="flex-1">
                    <button
                      onClick={() => openDatePicker("return")}
                      className="w-full text-left"
                    >
                      <div className="relative">
                        <div className="pl-4 pr-8 py-5 rounded-r-md border border-l-transparent transition-colors bg-white text-[#202124] dark:border-[#6f7277] dark:hover:border-[#a3a8ae] border-[#dadce0] hover:border-[#9aa0a6] dark:bg-[#36373a] dark:text-[#dcdee1]">
                          {/* <div className="text-xs text-[#e9eaed]">Return</div> */}
                          <div className="font-medium text-[#5f6368] dark:text-inherit">
                            {formatDateForDisplay(returnDate)}
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Search Button */}
            <div className="text-center absolute left-1/2 -translate-x-1/2">
              <button
                onClick={searchFlights}
                disabled={isSearchingFlights}
                className="mx-auto flex items-center px-4 py-2 rounded-full font-medium transition-colors bg-[#1a73e8] text-white hover:bg-[#1b66c9] dark:bg-[#8ab4f8] dark:text-[#202124] dark:hover:bg-[#9dc0f9]"
              >
                {isSearchingFlights ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <SearchIcon
                    sx={{
                      fontSize: 24,
                      color: Theme !== "dark" ? "white" : "#202124",
                    }}
                    className="mr-2"
                  />
                )}
                {isSearchingFlights ? "Searching..." : "Explore"}
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {searchError && (
          <div className="mt-6 bg-red-900 border border-red-700 text-red-300 px-6 py-4 rounded-xl">
            <p>{searchError}</p>
            {searchError.includes("API key") && (
              <p className="text-sm mt-2 opacity-75">
                Make sure to replace 'YOUR_RAPIDAPI_KEY' in the code with your
                actual RapidAPI key.
              </p>
            )}
          </div>
        )}

        {/* Date Picker Modal */}
        {showDatePicker && (
          <div className="absolute top-3/4 flex items-center justify-center h-72 transition-all z-50 p-4">
            <div
              className="w-full max-w-4xl rounded-md bg-white dark:bg-[#36373a]"
              style={{
                boxShadow:
                  "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#6f7277]0">
                <div className="flex items-center gap-4">
                  <div className="relative" ref={dropdownRefs.trip}>
                    <button
                      onClick={() => setShowTripDropdown(!showTripDropdown)}
                      className="flex items-center gap-2 text-[#3c4043] hover:text-[#3c4043] dark:text-gray-300 dark:hover:text-white transition-colors"
                    >
                      {tripType}
                      <ArrowDropDownIcon
                        sx={{ fontSize: 20, color: "#a3a8ae" }}
                      />
                    </button>
                    {showTripDropdown && (
                      <div className="absolute top-full mt-2 bg-white dark:bg-[#36373a] rounded-lg shadow-md z-10 min-w-[150px]">
                        {tripTypes.map((type) => (
                          <button
                            key={type}
                            onClick={() => {
                              setTripType(type);
                              setShowTripDropdown(false);
                              if (type !== "Round trip") {
                                setDatePickerType("departure");
                              }
                            }}
                            className="block w-full text-left px-4 py-2 text-gray-500 dark:text-white hover:bg-[#e8f0fe] dark:hover:bg-slate-600 first:rounded-t-lg last:rounded-b-lg transition-colors"
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={resetDates}
                    className="text-[#1a73e8] hover:text-[#1a73e8] dark:text-[#8ab4f8] dark:hover:text-[#9dc0f9] transition-colors"
                  >
                    Reset
                  </button>
                </div>

                {/* Date Display */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 bg-[#8ab4f8] hover:bg-[#9dc0f9] px-4 py-2 rounded-lg">
                    <Calendar className="w-4 h-4 text-[#202124]" />
                    <span className="text-[#202124] font-medium">
                      {formatDateForDisplay(departureDate)}
                    </span>
                    <button
                      onClick={() => adjustDate("departure", "prev")}
                      className="text-white hover:text-gray-200"
                    >
                      <ChevronLeftOutlinedIcon
                        sx={{ fontSize: 20, color: "#202124" }}
                      />
                    </button>
                    <button
                      onClick={() => adjustDate("departure", "next")}
                      className="text-white hover:text-gray-200"
                    >
                      <ChevronRightOutlinedIcon
                        sx={{ fontSize: 20, color: "#202124" }}
                      />
                    </button>
                  </div>

                  {tripType === "Round trip" && (
                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-[#36373a]">
                      <span className="font-medium text-[#202124] dark:text-white">
                        {formatDateForDisplay(returnDate)}
                      </span>
                      <button
                        onClick={() => adjustDate("return", "prev")}
                        className="text-white hover:text-gray-200"
                      >
                        <ChevronLeftOutlinedIcon
                          sx={{
                            fontSize: 20,
                            color: Theme !== "dark" ? "black" : "white",
                          }}
                        />
                      </button>
                      <button
                        onClick={() => adjustDate("return", "next")}
                        className="text-white hover:text-gray-200"
                      >
                        <ChevronRightOutlinedIcon
                          sx={{
                            fontSize: 20,
                            color: Theme !== "dark" ? "black" : "white",
                          }}
                        />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="p-6 h-[400px]">
                <div className="grid grid-cols-2 gap-8">
                  {/* Current Month */}
                  <div>
                    <div className="flex items-center justify-center mb-4">
                      <h3 className="text-lg font-semibold text-[#202124] dark:text-white">
                        {months[currentMonth.getMonth()]}
                      </h3>
                      {/* <div className="w-9"></div> */}
                    </div>

                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {weekDays.map((day) => (
                        <div
                          key={day}
                          className="text-center text-gray-500 dark:text-[#e9eaed] text-sm font-medium p-2"
                        >
                          {day}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                      {getDaysInMonth(currentMonth).map((date, index) => {
                        const isDepartureDate =
                          date && isSameDay(date, departureDate);
                        const isReturnDate =
                          date &&
                          tripType === "Round trip" &&
                          isSameDay(date, returnDate);
                        const inRange =
                          date &&
                          tripType === "Round trip" &&
                          departureDate &&
                          returnDate &&
                          isInRange(date, departureDate, returnDate) &&
                          !isDepartureDate &&
                          !isReturnDate;

                        return (
                          <button
                            key={index}
                            onClick={() => date && selectDate(date)}
                            disabled={!date}
                            className={`p-3 text-center rounded-lg transition-colors relative ${
                              !date
                                ? "text-transparent cursor-default"
                                : isDepartureDate
                                ? Theme != "dark"
                                  ? "bg-[#8ab4f8] text-white ring-2 ring-blue-400"
                                  : "bg-[#8ab4f8] text-[#202124] ring-2 ring-blue-400"
                                : isReturnDate
                                ? Theme != "dark"
                                  ? "bg-[#8ab4f8] text-white ring-2 ring-blue-400"
                                  : "bg-[#8ab4f8] text-[#202124] ring-2 ring-blue-400"
                                : inRange
                                ? "bg-[#8ab4f8]/30 text-blue-300"
                                : Theme != "dark"
                                ? "text-gray-500 hover:bg-blue-300/50 hover:text-[#202124]"
                                : "text-gray-300 hover:bg-[#36373a] hover:text-white"
                            }`}
                          >
                            {date ? date.getDate() : ""}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Next Month */}
                  <div>
                    <div className="flex items-center justify-center mb-4">
                      <div className="w-9"></div>
                      <h3 className="text-lg font-semibold text-[#202124] dark:text-white">
                        {
                          months[
                            new Date(
                              currentMonth.getFullYear(),
                              currentMonth.getMonth() + 1
                            ).getMonth()
                          ]
                        }
                      </h3>
                    </div>

                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {weekDays.map((day) => (
                        <div
                          key={day}
                          className="text-center text-gray-500 dark:text-[#e9eaed] text-sm font-medium p-2"
                        >
                          {day}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                      {getDaysInMonth(
                        new Date(
                          currentMonth.getFullYear(),
                          currentMonth.getMonth() + 1
                        )
                      ).map((date, index) => {
                        const isDepartureDate =
                          date && isSameDay(date, departureDate);
                        const isReturnDate =
                          date &&
                          tripType === "Round trip" &&
                          isSameDay(date, returnDate);
                        const inRange =
                          date &&
                          tripType === "Round trip" &&
                          departureDate &&
                          returnDate &&
                          isInRange(date, departureDate, returnDate) &&
                          !isDepartureDate &&
                          !isReturnDate;

                        return (
                          <button
                            key={index}
                            onClick={() => date && selectDate(date)}
                            disabled={!date}
                            className={`p-3 text-center rounded-lg transition-colors relative ${
                              !date
                                ? "text-transparent cursor-default"
                                : isDepartureDate
                                ? Theme != "dark"
                                  ? "bg-[#8ab4f8] text-white ring-2 ring-blue-400"
                                  : "bg-[#8ab4f8] text-[#202124] ring-2 ring-blue-400"
                                : isReturnDate
                                ? Theme != "dark"
                                  ? "bg-[#8ab4f8] text-white ring-2 ring-blue-400"
                                  : "bg-[#8ab4f8] text-[#202124] ring-2 ring-blue-400"
                                : inRange
                                ? "bg-[#8ab4f8]/30 text-blue-300"
                                : Theme != "dark"
                                ? "text-gray-500 hover:bg-blue-300/50 hover:text-[#202124]"
                                : "text-gray-300 hover:bg-[#36373a] hover:text-white"
                            }`}
                          >
                            {date ? date.getDate() : ""}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              <button
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
                }}
                onClick={prevMonth}
                className="p-2 bg-white hover:bg-white dark:bg-[#36373a] dark:hover:bg-[#36373a] rounded-full transition-colors absolute top-1/2 -translate-y-1/2 left-0"
              >
                <ChevronLeftOutlinedIcon
                  sx={{
                    fontSize: 24,
                    color: Theme != "dark" ? "#1a73e8" : "#8ab4f8",
                  }}
                />
              </button>
              <button
                style={{
                  boxShadow:
                    "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
                }}
                onClick={nextMonth}
                className="p-2 bg-white hover:bg-white dark:bg-[#36373a] dark:hover:bg-[#36373a] rounded-full transition-colors absolute top-1/2 -translate-y-1/2 right-0"
              >
                <ChevronRightOutlinedIcon
                  sx={{
                    fontSize: 24,
                    color: Theme != "dark" ? "#1a73e8" : "#8ab4f8",
                  }}
                />
              </button>

              {/* Done Button */}
              <div className="p-6 border-t border-[#6f7277] text-right">
                <button
                  onClick={() => setShowDatePicker(false)}
                  className="px-6 py-2 rounded-full transition-colors bg-[#1a73e8] text-white hover:bg-[#1b66c9] dark:bg-[#8ab4f8] dark:hover:bg-[#9dc0f9] dark:text-[#202124]"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlightSearchComponent;

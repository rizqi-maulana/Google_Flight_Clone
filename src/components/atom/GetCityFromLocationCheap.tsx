import React, { useEffect, useState, useContext } from "react";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import { UserContext } from "../../Context";
import clsx from "clsx";

const OPENCAGE_API_KEY = "2a4b04e9599347e6bb89b45b390494e9";

const GetCityFromLocationCheap: React.FC = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw { msg: "error" };
  }
  const { Theme } = context;
  const [city, setCity] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(successCallback, errorCallback);
    } else {
      setError("Geolocation tidak didukung di browser ini.");
    }
  }, []);

  const successCallback = async (position: GeolocationPosition) => {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;

    try {
      const response = await fetch(
        `https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lng}&key=${OPENCAGE_API_KEY}`
      );
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        const components = data.results[0].components;
        setCity(
          components.city ||
            components.town ||
            components.village ||
            "Kota tidak ditemukan"
        );
      } else {
        setError("Tidak ada hasil dari OpenCage.");
      }
    } catch (err) {
      setError("Gagal mengambil data kota dari OpenCage.");
    }
  };

  const errorCallback = () => {
    setError("Gagal mendapatkan lokasi.");
  };

  return (
    <div>
      {city && (
        <div>
          <h2 className="text-2xl font-medium text-[#202124] dark:text-[#e8eaed]">
            Find cheap flights from {city} to anywhere{" "}
            <InfoOutlineIcon sx={{ fontSize: 20, color: "#74797e" }} />
          </h2>

          <div className="flex items-center mt-5 gap-2">
            <button className="py-2 px-5 rounded-full text-[#196ed3] dark:text-[#75b4f8] dark:bg-[#75b4f8]/20">
              {city}
            </button>

            <button className="py-2 px-5 rounded-full text-[#4b2124] border border-[#ecedef] hover:text-[#7cb4f8] dark:text-[#e8eaed] dark:border-[#5c5f64]">
              New York
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GetCityFromLocationCheap;

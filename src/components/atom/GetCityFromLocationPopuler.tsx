import React, { useEffect, useState } from "react";

const OPENCAGE_API_KEY = "2a4b04e9599347e6bb89b45b390494e9";

const GetCityFromLocationPopuler: React.FC = () => {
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
        <h2 className="dark:text-[#e8eaed] text-[#202124] text-2xl font-medium">
          Popular destinations from {city}
        </h2>
      )}
    </div>
  );
};

export default GetCityFromLocationPopuler;

import React, { useEffect, useRef, useContext } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { UserContext } from "../../Context";

const DarkMap: React.FC = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw { msg: "error" };
  }

  const { Theme } = context;
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = L.map(mapRef.current, {
      center: [20, 0],
      zoom: 2,
      scrollWheelZoom: false,
      zoomControl: false,
    });

    const tileLayerUrl =
      Theme === "dark"
        ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";

    L.tileLayer(tileLayerUrl, {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    }).addTo(map);

    L.circleMarker([1.352083, 103.819836], {
      radius: 7,
      color: "#FF69B4",
      fillColor: "#FF69B4",
    }).addTo(map);

    L.circleMarker([51.5072178, -0.1275862], {
      radius: 7,
      color: "#1E90FF",
      fillColor: "#1E90FF",
    }).addTo(map);

    return () => {
      map.remove();
    };
  }, [Theme]);

  return (
    <div
      ref={mapRef}
      className="xl:h-[400px] h-[170px]"
      style={{
        width: "100%",
        borderRadius: "12px",
        zIndex: 0,
      }}
    />
  );
};

export default DarkMap;

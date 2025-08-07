import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import TimelineIcon from "@mui/icons-material/Timeline";
import NotificationAddOutlinedIcon from "@mui/icons-material/NotificationAddOutlined";
import ToolsButton from "../molecules/toolsbutton";
import ToolsPreview from "./toolspreview";
import React, { useContext, useState } from "react";
import clsx from "clsx";
import { UserContext } from "../../Context";

type ButtonDataProps = {
  id: number;
  title: string;
  sub: string;
  icon: React.ReactNode;
};

const UseTools = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw { msg: "error" };
  }
  const { Theme } = context;
  const [Tools, setTools] = useState<number>(1);

  const ButttonData: ButtonDataProps[] = [
    {
      id: 1,
      title: "Find the cheapest days to fly",
      sub: "The Date grid and Price graph make it easy to see the best flight deals",
      icon: (
        <CalendarMonthOutlinedIcon sx={{ color: "#1a73e8", fontSize: 35 }} />
      ),
    },
    {
      id: 2,
      title: "See the whole picture with price insights",
      sub: "Price history and trend data show you when to book to get the best price on your flight",
      icon: <TimelineIcon sx={{ color: "#1a73e8", fontSize: 35 }} />,
    },
    {
      id: 3,
      title: "Track prices for a trip",
      sub: "Not ready to book yet? Observe price changes for a route or flight and get notified when prices drop.",
      icon: (
        <NotificationAddOutlinedIcon sx={{ color: "#1a73e8", fontSize: 35 }} />
      ),
    },
  ];

  return (
    <section className="mt-10">
      <h1 className="text-2xl font-medium text-[#202124] dark:text-[#e8eaed]">
        Useful tools to help you find the best deals
      </h1>
      <div className="mt-5 grid md:grid-cols-2 grid-cols-1">
        <div className="flex md:flex-col flex-row items-center gap-5 overflow-x-scroll overflow-y-hidden toolsbutton">
          {ButttonData.map((data: ButtonDataProps, index: number) => (
            <ToolsButton
              key={index}
              id={data.id}
              active={Tools}
              onClick={() => setTools(data.id)}
              title={data.title}
              sub={data.sub}
              icon={data.icon}
            />
          ))}
        </div>
        <ToolsPreview preview={Tools} />
      </div>
    </section>
  );
};

export default UseTools;

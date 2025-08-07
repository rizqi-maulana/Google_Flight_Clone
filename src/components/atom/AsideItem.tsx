import clsx from "clsx";
import React from "react";

type AsideItemsPorps = {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
};

const AsideItem = ({ icon, label, active }: AsideItemsPorps) => {
  return (
    <button
      className={clsx(
        "flex items-center dark:text-[#d4d6d9] text-[#5f6368] dark:hover:bg-[#3c4043] hover:bg-[#f1f3f4] w-11/12 h-[47px] rounded-r-full pl-7 gap-7 text-lg",
        {
          "dark:!bg-[#465062] !bg-[#e8f0fe] dark:!text-[#8ab4f8] !text-[#1967d2]":
            active,
        }
      )}
    >
      {icon}
      {label}
    </button>
  );
};

export default AsideItem;

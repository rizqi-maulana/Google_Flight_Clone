import clsx from "clsx";

type ToolsButtonProps = {
  icon: React.ReactNode;
  active: number;
  id: number;
  title: string;
  sub: string;
  onClick: () => void;
};

const ToolsButton = ({
  icon,
  title,
  sub,
  active,
  onClick,
  id,
}: ToolsButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="flex box-content items-start gap-5 p-6 xl:w-96 w-72 h-40 relative border dark:border-[#6581ae] border-[#d2e3fc] rounded-2xl bg-[#f3f7fe] dark:bg-[#2d333e]"
    >
      {icon}
      <div className="w-72 text-start text-[#202124] dark:text-[#e8eaed]">
        <h2 className="text-lg font-medium mb-1 text-[#202124] dark:text-[#e8eaed]">
          {title}
        </h2>
        <p>{sub}</p>
      </div>
      {active === id && (
        <div
          className="
    w-7 h-7 absolute rotate-45
    bg-[#f3f7fe] dark:bg-[#2d333e] dark:border-[#6581ae] border-[#d2e3fc]
    
    bottom-[-16px] left-1/2 -translate-x-1/2 border-t border-l

    md:top-1/2 md:left-auto md:-right-4 md:bottom-auto md:-translate-x-0 md:-translate-y-1/2
    md:border-l-0 md:border-r md:border-t
  "
        />
      )}
    </button>
  );
};

export default ToolsButton;

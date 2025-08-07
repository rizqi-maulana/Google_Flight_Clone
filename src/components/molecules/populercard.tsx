import { PopulerDataProps } from "../template/apptemp";
const PopulerCard = ({ image, title }: PopulerDataProps) => {
  return (
    <div className="relative w-[132px] h-[100px] flex-shrink-0 rounded-lg overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      <h3 className="absolute bottom-2 left-2 text-[#e8eaed] text-base font-semibold z-10">
        {title}
      </h3>
    </div>
  );
};

export default PopulerCard;

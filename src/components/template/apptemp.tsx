import Faq from "../organisms/Faq";
import FindCheap from "../organisms/FindCheap";
import HeroSection from "../organisms/herosection";
import PopulerSlider from "../organisms/populerslider";
import UseTools from "../organisms/tools";
import CheapPopuler from "../organisms/cheappopuler";
import Footer from "../organisms/footer";

export type PopulerDataProps = {
  image: string;
  title: string;
};

const PopulerData: PopulerDataProps[] = [
  {
    image:
      "https://img.freepik.com/free-photo/mountainous-landscape-with-fog_1150-18328.jpg?t=st=1754482319~exp=1754485919~hmac=f7930f49f65d20fab96b294c87365dc6160ec48ba2fbbf50683dc29ad174dcab&w=1480",
    title: "Lombok",
  },
  {
    image:
      "https://img.freepik.com/free-photo/cityscape-paris-sunlight-blue-sky-fra_181624-50289.jpg?t=st=1754481516~exp=1754485116~hmac=af0b71cdb03949932b6b3faaa1faea2108dd7242a880c21b3aae86d32c7e8cbd&w=1480",
    title: "Paris",
  },
  {
    image:
      "https://img.freepik.com/free-photo/central-park-manhattan-new-york-huge-beautiful-park-surrounded-by-skyscraper-with-pond_181624-50335.jpg?semt=ais_hybrid&w=740&q=80",
    title: "New York",
  },
  {
    image:
      "https://img.freepik.com/free-photo/famous-tower-bridge-evening-london-england_268835-1390.jpg?t=st=1754481623~exp=1754485223~hmac=b1f11a2523cc98cafcae00e69bb6298507c86c273d65fcde2a0389f7d611efe0&w=1480",
    title: "London",
  },
  {
    image:
      "https://img.freepik.com/premium-photo/downtown-sydney-skyline-australia-from-top-view-sunset_255553-124.jpg?w=1480",
    title: "Sydney",
  },
  {
    image:
      "https://img.freepik.com/premium-photo/downtown-sydney-skyline-australia-from-top-view-sunset_255553-124.jpg?w=1480",
    title: "Tokyo",
  },
  {
    image:
      "https://img.freepik.com/free-photo/merlion-statue-cityscape-singapore_335224-666.jpg?t=st=1754481836~exp=1754485436~hmac=b0860d7555be983e14025da403f77720ddf7f6bd15b2567ad544968509e9df38&w=1480",
    title: "Singapore",
  },
  {
    image:
      "https://img.freepik.com/free-photo/futuristic-dubai-landscape_23-2151339742.jpg?t=st=1754481869~exp=1754485469~hmac=96258eceade328103c2d89fd95e4ead404e954ed53253d67bbc6a2878c13fe7f&w=1480",
    title: "Dubai",
  },
  {
    image:
      "https://img.freepik.com/free-photo/breathtaking-shot-colosseum-amphitheatre-located-rome-italy_181624-41196.jpg?t=st=1754481902~exp=1754485502~hmac=3245b2e52bc6c3c50cf76ef0ed27e25bbcc48ebcf95d9cd92a8690428b5a7e36&w=1480",
    title: "Rome",
  },
  {
    image:
      "https://img.freepik.com/free-photo/port-barcelona-evening-spain_1398-4569.jpg?t=st=1754481927~exp=1754485527~hmac=4868687e22c47c280a0adf97d13e3df2397ae20f5d562875b624cce8664424a6&w=1480",
    title: "Barcelona",
  },
  {
    image:
      "https://img.freepik.com/free-photo/panoramic-istanbul-city-twilight-turkey_335224-1278.jpg?t=st=1754481952~exp=1754485552~hmac=22d3b9de648a6c5f02b12ac7561c2ea08ae14eae2b7575ea6f8f56f53f32aba2&w=1480",
    title: "Istanbul",
  },
  {
    image:
      "https://img.freepik.com/free-photo/cityscape-frankfurt-covered-modern-buildings-sunset-germany_181624-12287.jpg?t=st=1754481980~exp=1754485580~hmac=9e2fbda786d26b579c9ba14819acbd592bb5e5f7738205de94c511b462184459&w=1480",
    title: "Berlin",
  },
  {
    image:
      "https://img.freepik.com/free-photo/santorini-typographic-optical-illusion_23-2151005906.jpg?t=st=1754482008~exp=1754485608~hmac=cd0ef78e008d33389583da00bdaa3e0f4209cdfacda67aaebb9189f56932e868&w=1480",
    title: "Santorini",
  },
  {
    image:
      "https://img.freepik.com/free-photo/beautiful-shot-bicycles-leaned-again-fence-bridge-river_181624-3802.jpg?t=st=1754482029~exp=1754485629~hmac=ad82dd34618d6417f5b4118f8ab383c16a1938eaa14db80863471a6b44223499&w=1480",
    title: "Amsterdam",
  },
  {
    image:
      "https://img.freepik.com/free-photo/beautiful-architecture-building-exterior-cityscape-hong-kong-city-skyline_74190-7355.jpg?t=st=1754482049~exp=1754485649~hmac=c5748318396977c6bbfee15be0a16691462ed21ec563c40ee9c4fa8c1fd6815f&w=1480",
    title: "Hong Kong",
  },
  {
    image:
      "https://img.freepik.com/free-photo/beautiful-architecture-building-exterior-cityscape-hong-kong-city-skyline_74190-7355.jpg?t=st=1754482049~exp=1754485649~hmac=c5748318396977c6bbfee15be0a16691462ed21ec563c40ee9c4fa8c1fd6815f&w=1480",
    title: "San Francisco",
  },
  {
    image:
      "https://img.freepik.com/free-photo/wat-arun-temple-twilight-bangkok-thailand_335224-772.jpg?t=st=1754482088~exp=1754485688~hmac=d02ab24473fd6e66bbba5690bbeb63eb93de63bb9f5776e21c5088c2c9f87bd1&w=1480",
    title: "Bangkok",
  },
  {
    image:
      "https://img.freepik.com/premium-photo/kuala-lumpur-tower-skyline-malaysia_255544-997.jpg?w=1480",
    title: "Kuala Lumpur",
  },
  {
    image:
      "https://img.freepik.com/free-photo/young-man-walking-towards-great-sphinx-giza_181624-51674.jpg?semt=ais_hybrid&w=740&q=80",
    title: "Cairo",
  },
  {
    image:
      "https://img.freepik.com/free-photo/aerial-photo-rio-de-janeiro-surrounded-by-sea-hills-sunlight-brazil_181624-11362.jpg?t=st=1754482291~exp=1754485891~hmac=f5cb6fbb200f846646d202d6da256141bd0e6eb79b6c47bb55e52bf3c3e7a1f4&w=1480",
    title: "Rio de Janeiro",
  },
];

const AppTemp = () => {
  return (
    <section className="container mx-auto overflow-hidden">
      <HeroSection />
      <div className="max-w-6xl xl:px-0 px-3 mx-auto ">
        <FindCheap />
        <UseTools />
        <PopulerSlider data={PopulerData} />
        <Faq />
        <CheapPopuler />
        <Footer />
      </div>
    </section>
  );
};

export default AppTemp;

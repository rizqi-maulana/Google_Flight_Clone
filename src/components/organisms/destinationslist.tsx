import DestinationCard from "../molecules/DestionationCard";
const DestinationsList = () => {
  return (
    <div className="flex mt-5 xl:flex-row gap-5 flex-col items-center justify-between">
      <DestinationCard
        showtime
        picture="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcROfsFS2I965tbzfeiUqduc7Y3OUURfh7vhbL9Td2fq2LW4zRh5B5Yw_GQCTbw1_U9NvQjLN9wUPidfowSaUi3clzKnPEuh3u-NfFd-2A"
        destination="Singapore"
        date="Jan 16 - Jan 25"
        price={350}
      />
      <DestinationCard
        picture="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSKOoREm_2Tk6KsGaEzb1IWmmmMGCwrRIYOLinMnZ5b98honyGH6xyk4m4bH1YDOOPPBm3UJSfP2mq0hsnXPX5B7MCkyfvBel1awtUfzw"
        destination="Paris"
        date="Aug 10 - Aug 17"
      />
      <DestinationCard
        picture="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSAExWJ5EPerubHT1mQuLT9oD-81_tk_XEi5TxkAPSrqq1lyn3hRhZ2B_fSLWsb1j1m56-mfrfKDiV5W8b7NEjgN8NS1DhS1ACUz657lFc"
        destination="London"
        date="Aug 7 - Aug 13"
      />
      <DestinationCard
        picture="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQObphTn-RVziOMtVc8kgNvkG-RDhBZNBSgA0M14El2dsLToWLcsJK8f94xdvUR9nadEF36xpOeM7LOGPrDhTTQiggjgyIKNPNpsLWiuA"
        destination="New York"
        date="Aug 7 - Aug 13"
      />
    </div>
  );
};

export default DestinationsList;

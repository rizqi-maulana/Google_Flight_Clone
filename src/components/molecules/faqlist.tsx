import FaqItem from "../atom/faqitem";

interface FaqData {
  question: string;
  answer: string;
}

const FaqList = ({ faqs }: { faqs: FaqData[] }) => {
  return (
    <div className="mt-3">
      {faqs.map((faq, idx) => (
        <FaqItem key={idx} question={faq.question} answer={faq.answer} />
      ))}
    </div>
  );
};

export default FaqList;

export interface StatisticsThreeProps {
  amount: string;
  text: string;
}

const StatisticsThree = ({ amount, text }: StatisticsThreeProps) => {
  return (
    <div className="statistics-three">
      <h4 className="statistics-three__amount text-heading mb-0">{amount}</h4>
      <span className="statistics-three__text font-18 text-heading fw-500">{text}</span>
    </div>
  );
};

export default StatisticsThree;
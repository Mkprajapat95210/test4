interface DashboardWidgetProps {
  shapeOneSrc: string;
  shapeTwoSrc: string;
  iconSrc: string;
  number: string;
  text: string;
  chartIconSrc: string;
}
const DashboardWidget: React.FC<DashboardWidgetProps> = ({ shapeOneSrc, shapeTwoSrc, iconSrc, number, text, chartIconSrc }) => {
  return (
    <div className="dashboard-widget">
      <img src={shapeOneSrc} alt="" className="dashboard-widget__shape one" />
      <img src={shapeTwoSrc} alt="" className="dashboard-widget__shape two" />
      <span className="dashboard-widget__icon">
        <img src={iconSrc} alt="" />
      </span>
      <div className="dashboard-widget__content flx-between gap-1 align-items-end">
        <div>
          <h4 className="dashboard-widget__number mb-1 mt-3">{number}</h4>
          <span className="dashboard-widget__text font-14">{text}</span>
        </div>
        <img src={chartIconSrc} alt="" />
      </div>
    </div>
  );
};

export default DashboardWidget;
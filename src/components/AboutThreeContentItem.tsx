export interface AboutThreeContentItemProps {
  title: string;
  description: string;
}

const AboutThreeContentItem = ({ title, description }: AboutThreeContentItemProps) => {
  return (
    <div className="about-three-content__item d-flex align-items-start gap-sm-3 gap-2">
      <span className="about-three-content__icon flx-center flex-shrink-0"><i className="las la-check"></i></span>
      <div className="flex-grow-1">
        <h5 className="about-three-content__title mb-3">{title}</h5>
        <p className="about-three-content__desc">{description}</p>
      </div>
    </div>
  );
};

export default AboutThreeContentItem;
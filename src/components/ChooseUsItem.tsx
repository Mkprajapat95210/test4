export interface ChooseUsItemProps {
  imageSrc: string;
  iconSrc: string;
  title: string;
  description: string;
}

const ChooseUsItem = ({ imageSrc, iconSrc, title, description }: ChooseUsItemProps) => {
  return (
    <div className="choose-us-item">
      <div className="choose-us-item__thumb">
        <img src={imageSrc} alt="" />
      </div>
      <div className="choose-us-item__content text-center">
        <span className="choose-us-item__icon"><img src={iconSrc} alt="" /></span>
        <h5 className="choose-us-item__title my-3">{title}</h5>
        <p className="choose-us-item__desc">{description}</p>
      </div>
    </div>
  );
};

export default ChooseUsItem;
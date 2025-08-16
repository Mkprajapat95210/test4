import { Link } from 'react-router-dom';

export interface PricingPlanThreeItemProps {
  iconSrc: string;
  title: string;
  price: string;
  pricePeriod: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

const PricingPlanThreeItem = ({ iconSrc, title, price, pricePeriod, description, features, isPopular = false }: PricingPlanThreeItemProps) => {
  return (
    <div className="pricing-plan-three-item hover-bg-main">
      <img src="/assets/images/gradients/price-hover-bg.png" alt="" className="hover-bg" />
      <span className={`popular-badge ${isPopular ? '' : 'd-none'}`}>{isPopular ? 'Popular' : ''}</span>
      <div className="pricing-plan-three-item__top flx-align gap-3">
        <span className="pricing-plan-three-item__icon">
          <img src={iconSrc} alt="" />
        </span>
        <h6 className="pricing-plan-three-item__title mb-0 mt-2 fw-500">{title}</h6>
      </div>
      <div className="pricing-plan-three-item__content">
        <h5 className="pricing-plan-three-item__price mb-0"> {price} <span className="text font-14 text-body font-body fw-300">{pricePeriod}</span> </h5>
        <p className="pricing-plan-three-item__desc mt-32 fw-300">{description}</p>
      </div>
      <div className="pricing-plan-three-item__lists">
        <ul className="text-list">
          {features.map((feature, index) => (
            <li key={index} className="text-list__item text-heading">
              <span className="icon"><i className="fas fa-check"></i></span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <Link to="#" className="btn btn-outline-light mt-32 w-100 fw-400">Get Started</Link>
    </div>
  );
};

export default PricingPlanThreeItem;
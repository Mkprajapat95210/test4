interface PricingItemProps {
  iconSrc: string;
  title: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

const PricingItem: React.FC<PricingItemProps> = ({
  iconSrc,
  title,
  price,
  period,
  description,
  features,
  isPopular = false,
}) => {
  return (
    <div className="col-lg-4 col-sm-6">
      <div className="pricing-item box-shadow-lg hover-bg-main">
        <img src="/assets/images/gradients/price-hover-bg.png" alt="" className="hover-bg" />
        <div className="pricing-item__top">
          <div className="flx-between flex-nowrap">
            <span className="pricing-item__icon">
              <img src={iconSrc} alt="" />
            </span>
            <span className={`popular-badge ${isPopular ? '' : 'd-none'}`}>Most Popular</span>
          </div>
          <h5 className="pricing-item__title mb-0 mt-2">{title}</h5>
        </div>
        <div className="pricing-item__content">
          <h3 className="pricing-item__price mb-2"> {price} <span className="text font-14 text-body font-body fw-400">{period}</span> </h3>
          <p className="pricing-item__desc">{description}</p>
          <a href="#" className="btn btn-outline-light btn-lg pill w-100">Get Started</a>
        </div>
        <div className="pricing-item__lists">
          <ul className="text-list">
            {features.map((feature, index) => (
              <li key={index} className="text-list__item text-heading">
                <span className="icon"><i className="fas fa-check" /></span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

interface PricingPlanSectionProps {}

const PricingPlanSection: React.FC<PricingPlanSectionProps> = () => {
  const pricingPlans = [
    {
      iconSrc: '/assets/images/icons/price-icon1.svg',
      title: 'Basic Plan',
      price: '$1599.00',
      period: '/Per Month',
      description: 'Essential services to start your journey',
      features: [
        'Up to 30 members',
        'Collaboration',
        'Project management',
        'Case management',
        'Process management',
        'Workflow management',
        'Team management',
      ],
      isPopular: false,
    },
    {
      iconSrc: '/assets/images/icons/price-icon2.svg',
      title: 'Standard Plan',
      price: '$1799.00',
      period: '/Per Month',
      description: 'Essential services to start your journey',
      features: [
        'Up to 30 members',
        'Collaboration',
        'Project management',
        'Case management',
        'Process management',
        'Workflow management',
        'Team management',
      ],
      isPopular: true,
    },
    {
      iconSrc: '/assets/images/icons/price-icon3.svg',
      title: 'Premium Plan',
      price: '$1999.00',
      period: '/Per Month',
      description: 'Essential services to start your journey',
      features: [
        'Up to 30 members',
        'Collaboration',
        'Project management',
        'Case management',
        'Process management',
        'Workflow management',
        'Team management',
      ],
      isPopular: false,
    },
  ];

  return (
    <section className="pricing padding-y-120 position-relative z-index-1">
      <img src="/assets/images/shapes/element1.png" alt="" className="element one" />
      <img src="/assets/images/gradients/pricing-gradient-bg.png" alt="" className="bg--gradient" />
      <div className="container container-two">
        <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
          <div className="section-heading__inner w-lg">
            <h3 className="section-heading__title">Our Best Pricing Plan</h3>
            <p className="section-heading__desc">Every month we pick some best products for you. This month's best web themes & templates have arrived, chosen by our content specialists.</p>
          </div>
          <div className="pricing-tabs">
            <ul className="nav tab-gradient nav-pills mb-0" id="pills-tab-pricing" role="tablist">
              <li className="nav-item" role="presentation">
                <button className="nav-link pill active" id="pills-monthly-tab" data-bs-toggle="pill" data-bs-target="#pills-monthly" type="button" role="tab" aria-controls="pills-monthly" aria-selected="true">monthly</button>
              </li>
              <li className="nav-item" role="presentation">
                <button className="nav-link pill" id="pills-yearly-tab" data-bs-toggle="pill" data-bs-target="#pills-yearly" type="button" role="tab" aria-controls="pills-yearly" aria-selected="false">yearly</button>
              </li>
            </ul>
          </div>
        </div>
        <div className="tab-content" id="pills-tab-pricingContent">
          <div className="tab-pane fade show active" id="pills-monthly" role="tabpanel" aria-labelledby="pills-monthly-tab" tabIndex={0}>
            <div className="row gy-4">
              {pricingPlans.map((plan, index) => (
                <PricingItem key={index} {...plan} period="/Per Month" />
              ))}
            </div>
          </div>
          <div className="tab-pane fade" id="pills-yearly" role="tabpanel" aria-labelledby="pills-yearly-tab" tabIndex={0}>
            <div className="row gy-4">
              {pricingPlans.map((plan, index) => (
                <PricingItem key={index} {...plan} period="/Per Year" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPlanSection;
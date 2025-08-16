interface ServiceItemProps {
  iconSrc: string;
  title: string;
  description: string;
  link: string;
}

const ServiceItem: React.FC<ServiceItemProps> = ({ iconSrc, title, description, link }) => {
  return (
    <div className="col-lg-4 col-sm-6 col-xs-6">
      <div className="service-item hover-bg-main">
        <img src="/assets/images/gradients/service-hover-bg.png" alt="" className="hover-bg white-version" />
        <img src="/assets/images/gradients/service-hover-bg-dark.png" alt="" className="hover-bg dark-version" />
        <span className="service-item__icon">
          <img src={iconSrc} alt="" />
        </span>
        <h5 className="service-item__title my-3">{title}</h5>
        <p className="service-item__desc">{description}</p>
        <a href={link} className="btn-simple">Read More <span className="icon"><i className="las la-arrow-right" /></span> </a>
      </div>
    </div>
  );
};

interface ServiceSectionProps {}

const ServiceSection: React.FC<ServiceSectionProps> = () => {
  const services = [
    {
      iconSrc: '/assets/images/icons/service-icon1.svg',
      title: 'Website Design & Development',
      description: 'We help companies communicate with customers more effectively and efficiently. Help is a conversational customer support.',
      link: '#',
    },
    {
      iconSrc: '/assets/images/icons/service-icon2.svg',
      title: 'Management Systems Development',
      description: 'We help companies communicate with customers more effectively and efficiently. Help is a conversational customer support.',
      link: '#',
    },
    {
      iconSrc: '/assets/images/icons/service-icon3.svg',
      title: 'Digital Marketing & Video Editing',
      description: 'We help companies communicate with customers more effectively and efficiently. Help is a conversational customer support.',
      link: '#',
    },
    {
      iconSrc: '/assets/images/icons/service-icon4.svg',
      title: 'Graphic Design & UI/UX',
      description: 'We help companies communicate with customers more effectively and efficiently. Help is a conversational customer support.',
      link: '#',
    },
    {
      iconSrc: '/assets/images/icons/service-icon5.svg',
      title: 'Blockchain Crypto web3 Development',
      description: 'We help companies communicate with customers more effectively and efficiently. Help is a conversational customer support.',
      link: '#',
    },
    {
      iconSrc: '/assets/images/icons/service-icon6.svg',
      title: 'Content Creation & SEO',
      description: 'We help companies communicate with customers more effectively and efficiently. Help is a conversational customer support.',
      link: '#',
    },
  ];

  return (
    <section className="service padding-y-120 position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/shapes/curve-pattern3.png" alt="" className="position-absolute end-0 top-0 z-index--1" />
      <img src="/assets/images/shapes/element1.png" alt="" className="element two" />
      <div className="container container-two">
        <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
          <div className="section-heading__inner w-lg">
            <h3 className="section-heading__title">Best services we provide</h3>
            <p className="section-heading__desc">Every month we pick some best products for you. This month's best web themes & templates have arrived, chosen by our content specialists.</p>
          </div>
          <a href="#" className="btn btn-main btn-lg pill">See All Services</a>
        </div>
        <div className="row gy-4">
          {services.map((service, index) => (
            <ServiceItem key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
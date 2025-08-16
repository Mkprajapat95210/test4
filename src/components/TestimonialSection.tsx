interface TestimonialItemProps {
  clientImgSrc: string;
  clientName: string;
  clientDesignation: string;
}

const TestimonialItem: React.FC<TestimonialItemProps> = ({
  clientImgSrc,
  clientName,
  clientDesignation,
}) => {
  return (
    <div className="testimonial-item hover-bg-main">
      <img src="/assets/images/gradients/testimonial-bg.png" alt="" className="hover-bg white-version" />
      <img src="/assets/images/gradients/testimonial-bg.png" alt="" className="hover-bg dark-version" />
      <div className="testimonial-item__rating mb-3">
        <ul className="star-rating">
          <li className="star-rating__item"><i className="fas fa-star" /></li>
          <li className="star-rating__item"><i className="fas fa-star" /></li>
          <li className="star-rating__item"><i className="fas fa-star" /></li>
          <li className="star-rating__item"><i className="fas fa-star" /></li>
          <li className="star-rating__item"><i className="fas fa-star" /></li>
        </ul>
      </div>
      <p className="testimonial-item__desc">“Great quality products - Flags, programs for exceptional capacities, birthday, and occasion welcome are largely still mainstream on paper.”</p>
      <div className="testimonial-item__quote">
        <img src="/assets/images/icons/quote.svg" alt="" className="quote quote-white" />
        <img src="/assets/images/icons/quote-dark.svg" alt="" className="quote quote-dark" />
      </div>
      <div className="client-info d-flex align-items-center gap-3">
        <div className="client-info__thumb">
          <img src={clientImgSrc} alt="" />
        </div>
        <div className="client-info__content">
          <h5 className="client-info__name mb-2">{clientName}</h5>
          <span className="client-info__designation text-heading fw-500">{clientDesignation}</span>
        </div>
      </div>
    </div>
  );
};

interface TestimonialSectionProps {}

const TestimonialSection: React.FC<TestimonialSectionProps> = () => {
  const testimonials = [
    {
      clientImgSrc: '/assets/images/thumbs/client1.png',
      clientName: 'Michel John',
      clientDesignation: 'Market Expert',
    },
    {
      clientImgSrc: '/assets/images/thumbs/client2.png',
      clientName: 'Ralph Edwards',
      clientDesignation: 'Analytis',
    },
    {
      clientImgSrc: '/assets/images/thumbs/client3.png',
      clientName: 'Jacob Jones',
      clientDesignation: 'Market Expert',
    },
  ];

  return (
    <section className="testimonial padding-y-120 position-relative section-bg overflow-hidden">
      <img src="/assets/images/shapes/brush.png" alt="" className="element-brush" />
      <div className="container container-two">
        <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
          <div className="section-heading__inner w-lg">
            <h3 className="section-heading__title">Clients Feedback</h3>
          </div>
          <a href="#" className="btn btn-main btn-lg pill">More Feedback</a>
        </div>
        <div className="testimonial-slider">
          {testimonials.map((testimonial, index) => (
            <TestimonialItem key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
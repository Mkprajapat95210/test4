import SectionHeading from './SectionHeading';
import ChooseUsItem from './ChooseUsItem';

export interface WhyChooseUsProps {}

const WhyChooseUs = (props: WhyChooseUsProps) => {
  const items = [
    {
      imageSrc: "/assets/images/thumbs/choose-us-img1.png",
      iconSrc: "/assets/images/icons/choose-us-icon1.svg",
      title: "Dedicated & Professional High Quality Team",
      description: "We have highly skilled and dedicated agile for your Php Laravel Script, Laravel Ecommerce, Fundraising Script."
    },
    {
      imageSrc: "/assets/images/thumbs/choose-us-img2.png",
      iconSrc: "/assets/images/icons/choose-us-icon2.svg",
      title: "Dedicated & Professional High Quality Team",
      description: "We have highly skilled and dedicated agile for your Php Laravel Script, Laravel Ecommerce, Fundraising Script."
    },
    {
      imageSrc: "/assets/images/thumbs/choose-us-img3.png",
      iconSrc: "/assets/images/icons/choose-us-icon3.svg",
      title: "Dedicated & Professional High Quality Team",
      description: "We have highly skilled and dedicated agile for your Php Laravel Script, Laravel Ecommerce, Fundraising Script."
    }
  ];

  return (
    <section className="choose-us padding-y-120 position-relative z-index-1">
      <img src="/assets/images/shapes/footer-shape2.png" alt="" className="position-absolute start-0 bottom-0 z-index--1" />
      <div className="container container-two">
        <SectionHeading
          subtitle="Choose Us"
          title="Why Choose Us"
          description="Every month we pick some best products for you. This month's best web themes & templates have arrived, chosen by our content specialists."
          styleType="style-three"
        />
        <div className="row gy-4">
          {items.map((item, index) => (
            <div key={index} className="col-lg-4 col-sm-6">
              <ChooseUsItem {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
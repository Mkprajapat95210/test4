import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import AboutThreeContentItem from './AboutThreeContentItem';

export interface AboutThreeProps {}

const AboutThree = (props: AboutThreeProps) => {
  return (
    <section className="about-three padding-y-120 position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/shapes/element1.png" alt="" className="element one" />
      <div className="container container-two">
        <div className="row gy-sm-5 gy-4 flex-wrap-reverse">
          <div className="col-lg-6">
            <div className="about-three-thumb position-relative">
              <img src="/assets/images/shapes/dots.png" alt="" className="dotted-img style-three d-sm-block d-none" />
              <div className="about-three-thumb__img one">
                <img src="/assets/images/thumbs/about-img1.png" alt="" />
              </div>
              <div className="about-three-thumb__img two text-end">
                <img src="/assets/images/thumbs/about-img2.png" alt="" />
              </div>
              <div className="experience-content">
                <span className="experience-content__text fw-700 text-white">25+ Years Experiences</span>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-three-content">
              <SectionHeading
                subtitle="About us"
                title="Best services we provide"
                description="Every month we pick some best products for you. This month's best web themes &amp; templates have arrived, chosen by our content specialists."
                styleType="style-three style-left"
              />
              <div className="about-three-content__item-wrapper">
                <AboutThreeContentItem
                  title="Hight Quality Services"
                  description="Lorem ipsum dolor sit amet consectetur. Lobortis aliquet tincidunt donec turpis nibh nunc dolor feugiat tellus."
                />
                <AboutThreeContentItem
                  title="Top Tier Business Acquisition"
                  description="Lorem ipsum dolor sit amet consectetur. Lobortis aliquet tincidunt donec turpis nibh nunc dolor feugiat tellus."
                />
              </div>
              <Link to="/about-three" className="mt-48 btn btn-black btn-lg"> More About Us </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutThree;
import Header from '../components/Header';
import MobileMenu from '../components/MobileMenu';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SidebarOverlay from '../components/SidebarOverlay';
import ScrollToTop from '../components/ScrollToTop';
import BannerThree from '../components/BannerThree';
import BrandThree from '../components/BrandThree';
import AboutThree from '../components/AboutThree';
import ServiceThree from '../components/ServiceThree';
import FeaturedProducts from '../components/FeaturedProducts';
import WhyChooseUs from '../components/WhyChooseUs';
import WorkingProcess from '../components/WorkingProcess';
import LatestProject from '../components/LatestProject';
import Team from '../components/Team';
import PaymentMethodSection from '../components/PaymentMethodSection';
import TestimonialThree from '../components/TestimonialThree';
import PricingPlanThree from '../components/PricingPlanThree';
import BlogPost from '../components/BlogPost';
import NewsletterThree from '../components/NewsletterThree';
import FooterThree from '../components/FooterThree';
import BottomFooter from '../components/BottomFooter';

export interface IndexThreePageProps {}

const IndexThreePage = (props: IndexThreePageProps) => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SidebarOverlay />
      <ScrollToTop />
      <MobileMenu />

      <main className="main-wrapper index-three-wrapper position-relative z-index-1">
        <img src="/assets/images/shapes/border-box.png" alt="" className="border-box" />
        <Header />
        <BannerThree />
        <BrandThree />
        <AboutThree />
        <ServiceThree />
        <FeaturedProducts />
        <WhyChooseUs />
        <WorkingProcess />
        <LatestProject />
        <Team />
        <PaymentMethodSection />
        <TestimonialThree />
        <PricingPlanThree />
        <BlogPost />
        <NewsletterThree />
        <FooterThree />
        <BottomFooter />
      </main>
    </>
  );
};

export default IndexThreePage;
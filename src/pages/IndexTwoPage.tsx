import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SideOverlay from '../components/SideOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import SaleOffer from '../components/SaleOffer';
import Header from '../components/Header';
import BannerTwo from '../components/BannerTwo';
import PopularItemSection from '../components/PopularItemSection';
import SellingProducts from '../components/SellingProducts';
import NewArrivalProducts from '../components/NewArrivalProducts';
import FeaturedContributorSection from '../components/FeaturedContributorSection';
import ServiceSection from '../components/ServiceSection';
import TestimonialSection from '../components/TestimonialSection';
import PricingPlanSection from '../components/PricingPlanSection';
import BrandSection from '../components/BrandSection';
import BecomeSellerTwoSection from '../components/BecomeSellerTwoSection';
import ArticleSection from '../components/ArticleSection';
import ResourceSection from '../components/ResourceSection';
import NewsletterSection from '../components/NewsletterSection';
import FooterTwo from '../components/FooterTwo';

interface IndexTwoPageProps {}

const IndexTwoPage: React.FC<IndexTwoPageProps> = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SideOverlay />
      <ScrollToTop />
      <MobileMenu />
      <SaleOffer />
      <Header />
      <main>
        <BannerTwo />
        <PopularItemSection />
        <SellingProducts />
        <NewArrivalProducts />
        <FeaturedContributorSection />
        <ServiceSection />
        <TestimonialSection />
        <PricingPlanSection />
        <BrandSection />
        <BecomeSellerTwoSection />
        <ArticleSection />
        <ResourceSection />
        <NewsletterSection />
      </main>
      <FooterTwo />
    </>
  );
};

export default IndexTwoPage;
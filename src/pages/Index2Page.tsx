import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SideOverlay from '../components/SideOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import SaleOffer from '../components/SaleOffer';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import PopularCategories from '../components/PopularCategories';
import NewArrivalProducts from '../components/NewArrivalProducts';
import FeaturedProducts from '../components/FeaturedProducts';
import SellingProducts from '../components/SellingProducts';
import TopFeaturedAuthor from '../components/TopFeaturedAuthor';
import TopPerformance from '../components/TopPerformance';
import BlogSection from '../components/BlogSection';
import BecomeSellerSection from '../components/BecomeSellerSection';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';

export interface IndexPageProps {}

const IndexPage: React.FC<IndexPageProps> = () => {
    return (
        <>
            <Preloader />
            <Overlay />
            <SideOverlay />
            <ScrollToTop />
            <MobileMenu />
            <main className="change-gradient">
                <SaleOffer />
                <Header />
                <HeroSection />
                <PopularCategories />
                <NewArrivalProducts />
                <FeaturedProducts />
                <SellingProducts />
                <TopFeaturedAuthor />
                <TopPerformance />
                <BlogSection />
                <BecomeSellerSection />
                <BrandSection />
            </main>
            <Footer />
            <BottomFooter />
        </>
    );
};

export default IndexPage;
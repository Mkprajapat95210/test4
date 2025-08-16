import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SideOverlay from '../components/SideOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import Header from '../components/Header';
import BreadcrumbTwo from '../components/BreadcrumbTwo';
import ProductDetailsContent from '../components/ProductDetailsContent';
import ProductReview from '../components/ProductReview';
import Comment from '../components/Comment';
import ProductSidebar from '../components/ProductSidebar';
import Brand from '../components/Brand';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';

const ProductDetailsPage = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SideOverlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <BreadcrumbTwo />

      <div className="product-details mt-32 padding-b-120">
        <div className="container container-two">
          <div className="row gy-4">
            <div className="col-lg-8">
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane fade show active" id="pills-product-details" role="tabpanel" aria-labelledby="pills-product-details-tab" tabIndex={0}>
                  <ProductDetailsContent />
                </div>
                <div className="tab-pane fade" id="pills-rating" role="tabpanel" aria-labelledby="pills-rating-tab" tabIndex={0}>
                  <ProductReview />
                </div>
                <div className="tab-pane fade" id="pills-comments" role="tabpanel" aria-labelledby="pills-comments-tab" tabIndex={0}>
                  <Comment />
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <ProductSidebar />
            </div>
          </div>
        </div>
      </div>

      <Brand />
      <Footer />
      <BottomFooter />
    </>
  );
};

export default ProductDetailsPage;

import Header from '../components/Header';
import MobileMenu from '../components/MobileMenu';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import ScrollToTop from '../components/ScrollToTop';
import BlogDetailsSection from '../components/BlogDetailsSection';
import BlogSidebar from '../components/BlogSidebar';
import ArticleSection from '../components/ArticleSection';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';

const BlogDetailsSidebarPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <section className="blog-details padding-y-120 position-relative overflow-hidden">
        <div className="container container-two">
          <div className="blog-details-top mb-64">
            <div className="blog-details-top__info flx-align gap-3 mb-4">
              <div className="blog-details-top__thumb flx-align gap-2">
                <img src="/assets/images/thumbs/blog-details-user.png" alt="" />
                <span className="text-heading fw-500">Michel Smith</span>
              </div>
              <span className="blog-details-top__date flx-align gap-2">
                <img src="/assets/images/icons/clock.svg" alt="" />
                25 Jan 2024
              </span>
            </div>
            <h2 className="blog-details-top__title mb-4 text-capitalize">How to hire a right business executive for your company</h2>
            <p className="blog-details-top__desc">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit proin mi pellentesque lorem turpis feugiat non sed sed sed aliquam lectus
              sodales gravida turpis maassa odio faucibus accumsan.
            </p>
          </div>
          <div className="row gy-4">
            <BlogDetailsSection />
            <BlogSidebar />
          </div>
        </div>
      </section>
      <ArticleSection />
      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
};

export default BlogDetailsSidebarPage;
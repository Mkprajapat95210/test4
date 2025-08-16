import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SidebarOverlay from '../components/SidebarOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import Header from '../components/Header';
import BlogDetailsContent from '../components/BlogDetailsContent';
import ArticleItem from '../components/ArticleItem';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';
import { Link } from 'react-router-dom';

interface NavSubMenuItem {
  title: string;
  to: string;
}

interface NavMenuItem {
  title: string;
  to: string;
  submenu?: NavSubMenuItem[];
}

const blogMenuItems: NavMenuItem[] = [
  {
    title: "Home",
    to: "javascript:void(0)",
    submenu: [
      { title: "Home One", to: "index-2.html" },
      { title: "Home Two", to: "index-two.html" },
      { title: "Home Three", to: "index-three.html" }
    ]
  },
  {
    title: "Products",
    to: "javascript:void(0)",
    submenu: [
      { title: "All Products", to: "all-product.html" },
      { title: "Product Details", to: "product-details.html" }
    ]
  },
  {
    title: "Pages",
    to: "javascript:void(0)",
    submenu: [
      { title: "Profile", to: "profile.html" },
      { title: "Shopping Cart", to: "cart.html" },
      { title: "Mailing Address", to: "cart-personal.html" },
      { title: "Payment Method", to: "cart-payment.html" },
      { title: "Preview Order", to: "cart-thank-you.html" },
      { title: "Dashboard", to: "dashboard.html" }
    ]
  },
  {
    title: "Blog",
    to: "javascript:void(0)",
    submenu: [
      { title: "Blog", to: "blog.html" },
      { title: "Blog Details", to: "blog-details.html" },
      { title: "Blog Details Sidebar", to: "blog-details-sidebar.html" }
    ]
  },
  { title: "Contact", to: "contact.html" }
];

const articleItemsData = [
  {
    userThumb: "/assets/images/thumbs/user-info-img1.png",
    userName: "Ralph Edwards",
    tags: ["Startup", "Marketing"],
    date: "June 24, 2024",
    title: "Data-Driven Insights Unlock The Hidden Potential",
    description: "Etiam id euismod odio. Ut euismod sem a lacus ringill a hendrerit. facilisi orbi a arcu turpis...",
    image: "/assets/images/thumbs/blog1.png",
    blogDetailsLink: "/blog-details",
    blogCategoryLink: "/blog"
  },
  {
    userThumb: "/assets/images/thumbs/user-info-img2.png",
    userName: "Jacob Jones",
    tags: ["Startup", "Marketing"],
    date: "June 24, 2024",
    title: "we offer best training for individuals and teams",
    description: "Etiam id euismod odio. Ut euismod sem a lacus ringill a hendrerit. facilisi orbi a arcu turpis...",
    image: "/assets/images/thumbs/blog2.png",
    blogDetailsLink: "/blog-details",
    blogCategoryLink: "/blog"
  },
  {
    userThumb: "/assets/images/thumbs/user-info-img1.png",
    userName: "Jenny Wilson",
    tags: ["Startup", "Marketing"],
    date: "June 24, 2024",
    title: "The analytics feature is like having a personal fortune.",
    description: "Etiam id euismod odio. Ut euismod sem a lacus ringill a hendrerit. facilisi orbi a arcu turpis...",
    image: "/assets/images/thumbs/blog3.png",
    blogDetailsLink: "/blog-details",
    blogCategoryLink: "/blog"
  }
];

const brandItemsData = [
  { whiteVersionImg: "/assets/images/thumbs/brand-img1.png", darkVersionImg: "/assets/images/thumbs/brand-white-img1.png", alt: "Brand Image" },
  { whiteVersionImg: "/assets/images/thumbs/brand-img2.png", darkVersionImg: "/assets/images/thumbs/brand-white-img2.png", alt: "Brand Image" },
  { whiteVersionImg: "/assets/images/thumbs/brand-img3.png", darkVersionImg: "/assets/images/thumbs/brand-white-img3.png", alt: "Brand Image" },
  { whiteVersionImg: "/assets/images/thumbs/brand-img4.png", darkVersionImg: "/assets/images/thumbs/brand-white-img4.png", alt: "Brand Image" },
  { whiteVersionImg: "/assets/images/thumbs/brand-img5.png", darkVersionImg: "/assets/images/thumbs/brand-white-img5.png", alt: "Brand Image" },
  { whiteVersionImg: "/assets/images/thumbs/brand-img3.png", darkVersionImg: "/assets/images/thumbs/brand-white-img3.png", alt: "Brand Image" }
];


const BlogDetailsPage = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SidebarOverlay />
      <ScrollToTop />
      <MobileMenu menuItems={blogMenuItems} />
      <Header menuItems={blogMenuItems} />

      <section className="blog-details padding-y-120 position-relative overflow-hidden">
        <div className="container container-two">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="blog-details-top mb-64">
                <div className="blog-details-top__info flx-align gap-3 mb-4">
                  <div className="blog-details-top__thumb flx-align gap-2">
                    <img src="/assets/images/thumbs/blog-details-user.png" alt="User Thumbnail" />
                    <span className="text-heading fw-500">Michel Smith</span>
                  </div>
                  <span className="blog-details-top__date flx-align gap-2">
                    <img src="/assets/images/icons/clock.svg" alt="Clock Icon" />
                    25 Jan 2024
                  </span>
                </div>
                <h2 className="blog-details-top__title mb-4 text-capitalize">How to hire a right business executive for your company</h2>
                <p className="blog-details-top__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit proin mi pellentesque lorem turpis feugiat non sed sed sed aliquam lectus sodales gravida turpis maassa odio faucibus accumsan.</p>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <BlogDetailsContent />
            </div>
          </div>
        </div>
      </section>

      <section className="article padding-y-120 section-bg">
        <div className="container container-two">
          <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
            <div className="section-heading__inner">
              <h3 className="section-heading__title">Browse all latest blogs and articles</h3>
            </div>
            <Link to="/blog" className="btn btn-outline-light btn-lg pill">Browse All Articles</Link>
          </div>
          <div className="article-item-wrapper">
            {articleItemsData.map((item, index) => (
              <ArticleItem key={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      <BrandSection brands={brandItemsData} />

      <Footer />
      <BottomFooter />
    </>
  );
};

export default BlogDetailsPage;
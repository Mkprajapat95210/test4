import { Link } from 'react-router-dom';
import SocialIconList from './SocialIconList';
import FooterLists from './FooterLists';

export interface FooterThreeProps {}

const FooterThree = (props: FooterThreeProps) => {
  const usefulLinks = [
    { label: "Product", to: "all-product.html" },
    { label: "Product Details", to: "product-details.html" },
    { label: "Profile", to: "profile.html" },
    { label: "Shopping Cart", to: "cart.html" },
    { label: "Dashboard", to: "dashboard.html" },
  ];

  const quickLinks = [
    { label: "Dashboard", to: "dashboard.html" },
    { label: "Login", to: "login.html" },
    { label: "Register", to: "register.html" },
    { label: "Blog", to: "blog.html" },
    { label: "Blog Details", to: "blog-details.html" },
  ];

  return (
    <footer className="footer-three bg-black position-relative">
      <img src="/assets/images/gradients/footer-gradient.png" alt="" className="bg--gradient" />
      <img src="/assets/images/shapes/element2.png" alt="" className="element one" />
      <img src="/assets/images/shapes/element3.png" alt="" className="element two" />
      <img src="/assets/images/shapes/footer-shape4.png" alt="" className="position-absolute end-0 top-0" />

      <div className="text-slider-section overflow-hidden">
        <div className="text-slider d-flex align-items-center gap-4">
          <div className="text-slider__item flex-nowrap flex-shrink-0 flx-align gap-3">
            <span className="icon flex-shrink-0"><i className="las la-star-of-life"></i></span>
            <span className="text flex-grow-1">Web Application</span>
          </div>
          <div className="text-slider__item flex-nowrap flex-shrink-0 flx-align gap-3">
            <span className="icon flex-shrink-0"><i className="las la-star-of-life"></i></span>
            <span className="text flex-grow-1"> mobile application</span>
          </div>
          <div className="text-slider__item flex-nowrap flex-shrink-0 flx-align gap-3">
            <span className="icon flex-shrink-0"><i className="las la-star-of-life"></i></span>
            <span className="text flex-grow-1"> domain & hosting</span>
          </div>
          <div className="text-slider__item flex-nowrap flex-shrink-0 flx-align gap-3">
            <span className="icon flex-shrink-0"><i className="las la-star-of-life"></i></span>
            <span className="text flex-grow-1"> tech consultancy</span>
          </div>
          <div className="text-slider__item flex-nowrap flex-shrink-0 flx-align gap-3">
            <span className="icon flex-shrink-0"><i className="las la-star-of-life"></i></span>
            <span className="text flex-grow-1"> Our Services</span>
          </div>
          <div className="text-slider__item flex-nowrap flex-shrink-0 flx-align gap-3">
            <span className="icon flex-shrink-0"><i className="las la-star-of-life"></i></span>
            <span className="text flex-grow-1"> Our Services</span>
          </div>
        </div>
      </div>

      <div className="footer-inner">
        <div className="container container-two">
          <div className="row gy-5">
            <div className="col-xl-3 col-sm-6">
              <div className="footer-widget">
                <div className="footer-widget__logo">
                  <Link to="/index-2"> <img src="/assets/images/logo/white-logo.png" alt=""/></Link>
                </div>
                <p className="footer-widget__desc">Lorem consultancy elitsed do eiusmod tempor inci didunt ut labore dolore magna aliqua sed do eiusmod.</p>
                <div className="footer-widget__social">
                  <SocialIconList />
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-sm-6 col-xs-6">
              <div className="footer-widget">
                <h5 className="footer-widget__title text-white">Useful Link</h5>
                <FooterLists items={usefulLinks} />
              </div>
            </div>
            <div className="col-xl-3 col-sm-6 col-xs-6 ps-xl-5">
              <div className="footer-widget">
                <h5 className="footer-widget__title text-white">Quick Links</h5>
                <FooterLists items={quickLinks} />
              </div>
            </div>
            <div className="col-xl-4 col-sm-6">
              <div className="footer-widget">
                <h5 className="footer-widget__title text-white">Subscribe</h5>
                <p className="footer-widget__desc">Subscribe our newsletter to get updated the latest news</p>
                <form action="#" className="mt-4 subscribe-box d-flex align-items-center flex-column gap-2">
                  <input type="text" className="form-control common-input pill text-white" placeholder="Enter Mail" />
                  <button type="submit" className="btn btn-main btn-lg w-100 pill">Subscribe Now</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterThree;
import { Link } from 'react-router-dom';
import SocialIconList from './SocialIconList';

const Footer: React.FC = () => {
  return (
    <footer className="footer-section ">
      <img src="/assets/images/shapes/pattern.png" alt="Pattern" className="bg-pattern" />
      <img src="/assets/images/shapes/element1.png" alt="Element 1" className="element one" />
      <img src="/assets/images/shapes/element2.png" alt="Element 2" className="element two" />
      <img src="/assets/images/gradients/footer-gradient.png" alt="Footer Gradient" className="bg--gradient" />

      <div className="container container-two">
        <div className="row gy-5">
          <div className="col-xl-3 col-sm-6">
            <div className="footer-widget">
              <div className="footer-widget__logo">
                <Link to="/index-2"> <img src="/assets/images/logo/white-logo.png" alt="Logo" /></Link>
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
              <ul className="footer-lists">
                <li className="footer-lists__item"><Link to="/all-product" className="footer-lists__link">Product </Link></li>
                <li className="footer-lists__item"><Link to="/product-details" className="footer-lists__link">Product Details</Link></li>
                <li className="footer-lists__item"><Link to="/profile" className="footer-lists__link">Profile </Link></li>
                <li className="footer-lists__item"><Link to="/cart" className="footer-lists__link">Shopping Cart</Link></li>
                <li className="footer-lists__item"><Link to="/dashboard" className="footer-lists__link">Dashboard</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-xl-3 col-sm-6 col-xs-6 ps-xl-5">
            <div className="footer-widget">
              <h5 className="footer-widget__title text-white">Quick Links</h5>
              <ul className="footer-lists">
                <li className="footer-lists__item"><Link to="/dashboard" className="footer-lists__link">Dashboard </Link></li>
                <li className="footer-lists__item"><Link to="/login" className="footer-lists__link">Login </Link></li>
                <li className="footer-lists__item"><Link to="/register" className="footer-lists__link">Register</Link></li>
                <li className="footer-lists__item"><Link to="/blog" className="footer-lists__link">Blog </Link></li>
                <li className="footer-lists__item"><Link to="/blog-details" className="footer-lists__link">Blog Details</Link></li>
              </ul>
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
    </footer>
  );
};

export default Footer;
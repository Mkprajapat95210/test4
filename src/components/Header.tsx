import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import LanguageSelect from '../components/LanguageSelect';

const Header: React.FC = () => {
  const menuItems = [
    {
      label: 'Home',
      to: 'javascript:void(0)',
      submenu: [
        { label: 'Home One', to: '/index-2' },
        { label: 'Home Two', to: '/index-two' },
        { label: 'Home Three', to: '/index-three' },
      ],
    },
    {
      label: 'Products',
      to: 'javascript:void(0)',
      submenu: [
        { label: 'All Products', to: '/all-product' },
        { label: 'Product Details', to: '/product-details' },
      ],
    },
    {
      label: 'Pages',
      to: 'javascript:void(0)',
      submenu: [
        { label: 'Profile', to: '/profile' },
        { label: 'Shopping Cart', to: '/cart' },
        { label: 'Mailing Address', to: '/cart-personal' },
        { label: 'Payment Method', to: '/cart-payment' },
        { label: 'Preview Order', to: '/cart-thank-you' },
        { label: 'Dashboard', to: '/dashboard' },
      ],
    },
    {
      label: 'Blog',
      to: 'javascript:void(0)',
      submenu: [
        { label: 'Blog', to: '/blog' },
        { label: 'Blog Details', to: '/blog-details' },
        { label: 'Blog Details Sidebar', to: '/blog-details-sidebar' },
      ],
    },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <header className="header">
      <div className="container container-full">
        <nav className="header-inner flx-between">
          <div className="logo">
            <Link to="/index-2" className="link white-version">
              <img src="/assets/images/logo/logo.png" alt="Logo" />
            </Link>
            <Link to="/index-2" className="link dark-version">
              <img src="/assets/images/logo/white-logo.png" alt="Logo" />
            </Link>
          </div>

          <div className="header-menu d-lg-block d-none">
            <NavBar menuItems={menuItems} />
          </div>

          <div className="header-right flx-align">
            <Link to="/cart" className="header-right__button cart-btn position-relative">
              <img src="/assets/images/icons/cart.svg" alt="Cart" className="white-version" />
              <img src="/assets/images/icons/cart-white.svg" alt="Cart" className="dark-version" />
              <span className="qty-badge font-12">0</span>
            </Link>

            <div className="theme-switch-wrapper position-relative">
              <label className="theme-switch" htmlFor="checkbox">
                <input type="checkbox" className="d-none" id="checkbox" />
                <span className="slider text-black header-right__button white-version">
                  <img src="/assets/images/icons/sun.svg" alt="Sun Icon" />
                </span>
                <span className="slider text-black header-right__button dark-version">
                  <img src="/assets/images/icons/moon.svg" alt="Moon Icon" />
                </span>
              </label>
            </div>

            <div className="header-right__inner gap-3 flx-align d-lg-flex d-none">
              <Link to="/register" className="btn btn-main pill">
                <span className="icon-left icon">
                  <img src="/assets/images/icons/user.svg" alt="User Icon" />
                </span>
                Create Account
              </Link>
              <LanguageSelect />
            </div>
            <button type="button" className="toggle-mobileMenu d-lg-none">
              <i className="las la-bars"></i>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
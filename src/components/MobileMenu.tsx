import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import LanguageSelect from '../components/LanguageSelect';

const MobileMenu: React.FC = () => {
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
    <div className="mobile-menu d-lg-none d-block">
      <button type="button" className="close-button">
        <i className="las la-times"></i>
      </button>
      <div className="mobile-menu__inner">
        <Link to="/index-2" className="mobile-menu__logo">
          <img src="/assets/images/logo/logo.png" alt="Logo" className="white-version" />
          <img src="/assets/images/logo/white-logo-two.png" alt="Logo" className="dark-version" />
        </Link>
        <div className="mobile-menu__menu">
          <NavBar menuItems={menuItems} isMobile={true} />
          <div className="header-right__inner d-lg-none my-3 gap-1 d-flex flx-align">
            <Link to="/register" className="btn btn-main pill">
              <span className="icon-left icon">
                <img src="/assets/images/icons/user.svg" alt="User Icon" />
              </span>
              Create Account
            </Link>
            <LanguageSelect />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
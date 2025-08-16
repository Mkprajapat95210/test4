import { Link } from 'react-router-dom';

interface NavLinkMenuProps {
  isMobile?: boolean;
}

const NavLinkMenu: React.FC<NavLinkMenuProps> = ({ isMobile }) => {
  const ulClassName = isMobile ? "nav-menu flx-align nav-menu--mobile" : "nav-menu flx-align ";

  return (
    <ul className={ulClassName}>
      <li className="nav-menu__item has-submenu">
        <Link to="#" className="nav-menu__link">Home</Link>
        <ul className="nav-submenu">
          <li className="nav-submenu__item">
            <Link to="/" className="nav-submenu__link"> Home One</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/index-two" className="nav-submenu__link"> Home Two</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/index-three" className="nav-submenu__link"> Home Three</Link>
          </li>
        </ul>
      </li>
      <li className="nav-menu__item has-submenu">
        <Link to="#" className="nav-menu__link">Products</Link>
        <ul className="nav-submenu">
          <li className="nav-submenu__item">
            <Link to="/all-product" className="nav-submenu__link"> All Products</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/product-details" className="nav-submenu__link"> Product Details</Link>
          </li>
        </ul>
      </li>
      <li className="nav-menu__item has-submenu activePage">
        <Link to="#" className="nav-menu__link">Pages</Link>
        <ul className="nav-submenu">
          <li className="nav-submenu__item">
            <Link to="/profile" className="nav-submenu__link"> Profile</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/cart" className="nav-submenu__link"> Shopping Cart</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/cart-personal" className="nav-submenu__link"> Mailing Address</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/cart-payment" className="nav-submenu__link"> Payment Method</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/cart-thank-you" className="nav-submenu__link"> Preview Order</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/dashboard" className="nav-submenu__link"> Dashboard</Link>
          </li>
        </ul>
      </li>
      <li className="nav-menu__item has-submenu">
        <Link to="#" className="nav-menu__link">Blog</Link>
        <ul className="nav-submenu">
          <li className="nav-submenu__item">
            <Link to="/blog" className="nav-submenu__link"> Blog</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/blog-details" className="nav-submenu__link"> Blog Details</Link>
          </li>
          <li className="nav-submenu__item">
            <Link to="/blog-details-sidebar" className="nav-submenu__link"> Blog Details Sidebar</Link>
          </li>
        </ul>
      </li>
      <li className="nav-menu__item">
        <Link to="/contact" className="nav-menu__link">Contact</Link>
      </li>
    </ul>
  );
};

export default NavLinkMenu;

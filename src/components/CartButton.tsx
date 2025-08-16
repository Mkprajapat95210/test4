import { Link } from 'react-router-dom';

const CartButton: React.FC = () => {
  return (
    <Link to="/cart" className="header-right__button cart-btn position-relative">
      <img src="/assets/images/icons/cart.svg" alt="" className="white-version" />
      <img src="/assets/images/icons/cart-white.svg" alt="" className="dark-version" />
      <span className="qty-badge font-12">0</span>
    </Link>
  );
};

export default CartButton;

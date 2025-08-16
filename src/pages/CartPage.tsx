import Header from '../components/Header';
import MobileMenu from '../components/MobileMenu';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import ScrollToTop from '../components/ScrollToTop';
import BreadcrumbFour from '../components/BreadcrumbFour';
import CartItem from '../components/CartItem';
import BrandSlider from '../components/BrandSlider';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const CartPage = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <div className="side-overlay" />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <BreadcrumbFour />

      <div className="cart padding-y-120">
        <div className="container">
          <div className="cart-content">
            <div className="table-responsive">
              <table className="table style-two">
                <thead>
                  <tr>
                    <th>Product Details</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  <CartItem
                    imageSrc="/assets/images/thumbs/product-img2.png"
                    productName="Digital product name here"
                    category="WordPress"
                    price="$28.00"
                    totalPrice="$56.00"
                    quantity={2}
                  />
                  <CartItem
                    imageSrc="/assets/images/thumbs/product-img3.png"
                    productName="Digital product name here"
                    category="WordPress"
                    price="$28.00"
                    totalPrice="$56.00"
                    quantity={2}
                  />
                  <CartItem
                    imageSrc="/assets/images/thumbs/product-img4.png"
                    productName="Digital product name here"
                    category="WordPress"
                    price="$28.00"
                    totalPrice="$96.00"
                    quantity={3}
                  />
                </tbody>
              </table>
            </div>

            <div className="cart-content__bottom flx-between gap-2">
              <Link to="/all-product" className="btn btn-outline-light flx-align gap-2 pill btn-lg">
                <span className="icon line-height-1 font-20"><i className="las la-arrow-left" /></span>
                Continue Shopping
              </Link>
              <Link to="/cart-personal" className="btn btn-main flx-align gap-2 pill btn-lg">
                Next
                <span className="icon line-height-1 font-20"><i className="las la-arrow-right" /></span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <BrandSlider />
      <Footer />
    </>
  );
};

export default CartPage;

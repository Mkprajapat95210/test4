import { Link } from 'react-router-dom';

interface CartItemProps {
  imageSrc: string;
  productName: string;
  category: string;
  price: string;
  totalPrice: string;
  quantity: number;
}

const CartItem = ({ imageSrc, productName, category, price, totalPrice, quantity }: CartItemProps) => {
  return (
    <tr>
      <td>
        <div className="cart-item">
          <div className="d-flex align-items-center gap-3">
            <div className="cart-item__thumb">
              <Link to="/product-details" className="link">
                <img src={imageSrc} alt="" className="cover-img" />
              </Link>
            </div>
            <div className="cart-item__content">
              <h6 className="cart-item__title font-heading fw-700 text-capitalize font-18 mb-4"> <Link to="/product-details" className="link">{productName}</Link></h6>
              <span className="cart-item__price font-18 text-heading fw-500">Category: <span className="text-body font-14">{category}</span></span>
            </div>
          </div>
          <div className="flx-align gap-4 mt-3 mt-lg-4">
            <div className="flx-align gap-2">
              <button type="button" className="product-item__wishlist style-two"><i className="fas fa-heart" /></button>
              <span className="text-body">Add to wishlist</span>
            </div>
            <button type="button" className="rounded-btn delete-btn text-danger hover-text-decoration-underline">Remove</button>
          </div>
        </div>
      </td>
      <td>
        <div className="cart-item__count">
          <button data-decrease="data-decrease"> <i className="fas fa-minus" /></button>
          <input data-value="data-value" type="number" defaultValue={quantity} />
          <button data-increase="data-increase"><i className="fas fa-plus" /></button>
        </div>
      </td>
      <td>
        <span className="cart-item__totalPrice text-body font-18 fw-400 mb-0">{price}</span>
      </td>
      <td>
        <span className="cart-item__totalPrice text-body font-18 fw-400 mb-0">{totalPrice}</span>
      </td>
    </tr>
  );
};

export default CartItem;

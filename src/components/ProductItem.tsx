import { Link } from 'react-router-dom';

interface IProductItemProps {
  image: string;
  title: string;
  author: string;
  authorProfileLink: string;
  price: string;
  prevPrice: string;
  sales: string;
  rating: number; // For rendering stars
  reviewsCount: number;
  detailsLink: string;
  liveDemoLink: string;
}

const ProductItem: React.FC<IProductItemProps> = ({
  image,
  title,
  author,
  authorProfileLink,
  price,
  prevPrice,
  sales,
  rating,
  reviewsCount,
  detailsLink,
  liveDemoLink,
}) => {
  const renderStars = () => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <li key={i} className="star-rating__item font-11">
          <i className="fas fa-star"></i>
        </li>
      );
    }
    return stars;
  };

  return (
    <div className="product-item section-bg">
      <div className="product-item__thumb d-flex">
        <Link to={detailsLink} className="link w-100">
          <img src={image} alt={title} className="cover-img" />
        </Link>
        <button type="button" className="product-item__wishlist">
          <i className="fas fa-heart"></i>
        </button>
      </div>
      <div className="product-item__content">
        <h6 className="product-item__title">
          <Link to={detailsLink} className="link">
            {title}
          </Link>
        </h6>
        <div className="product-item__info flx-between gap-2">
          <span className="product-item__author">
            by
            <Link to={authorProfileLink} className="link hover-text-decoration-underline">
              {' '}{author}
            </Link>
          </span>
          <div className="flx-align gap-2">
            <h6 className="product-item__price mb-0">{price}</h6>
            <span className="product-item__prevPrice text-decoration-line-through">{prevPrice}</span>
          </div>
        </div>
        <div className="product-item__bottom flx-between gap-2">
          <div>
            <span className="product-item__sales font-14 mb-2">{sales}</span>
            <div className="d-flex align-items-center gap-1">
              <ul className="star-rating">
                {renderStars()}
              </ul>
              <span className="star-rating__text text-heading fw-500 font-14"> ({reviewsCount})</span>
            </div>
          </div>
          <Link to={liveDemoLink} className="btn btn-outline-light btn-sm pill">Live Demo</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
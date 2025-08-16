import { Link } from 'react-router-dom';

interface PopularItemCardProps {
  imageUrl: string;
  title: string;
  sales: string;
  author: string;
  profileLink: string;
  productDetailsLink: string;
}

const PopularItemCard: React.FC<PopularItemCardProps> = ({ imageUrl, title, sales, author, profileLink, productDetailsLink }) => {
  return (
    <div className="col-xl-3 col-lg-4 col-sm-6 col-xs-6">
      <div className="popular-item-card">
        <div className="popular-item-card__thumb">
          <Link to={productDetailsLink} className="link w-100">
            <img src={imageUrl} alt="" />
          </Link>
          <div className="product-item__bottom flx-between gap-2">
            <div>
              <span className="product-item__sales font-14 mb-0 text-white">{sales}</span>
              <div className="d-flex align-items-center gap-1">
                <ul className="star-rating">
                  <li className="star-rating__item font-11"><i className="fas fa-star" /></li>
                  <li className="star-rating__item font-11"><i className="fas fa-star" /></li>
                  <li className="star-rating__item font-11"><i className="fas fa-star" /></li>
                  <li className="star-rating__item font-11"><i className="fas fa-star" /></li>
                  <li className="star-rating__item font-11"><i className="fas fa-star" /></li>
                </ul>
                <span className="star-rating__text text-white fw-500 font-14"> (16)</span>
              </div>
            </div>
            <span className="product-item__author">
              by
              <Link to={profileLink} className="link text-decoration-underline"> {author}</Link>
            </span>
          </div>
        </div>
        <div className="popular-item-card__content d-flex align-items-center justify-content-between gap-2 text-start">
          <h6 className="popular-item-card__title mb-0">
            <Link to={productDetailsLink} className="link"> {title}</Link>
          </h6>
          <Link to={productDetailsLink} className="btn-link line-height-1 flex-shrink-0">
            <img src="/assets/images/icons/link.svg" alt="" className="white-version" />
            <img src="/assets/images/icons/link-light.svg" alt="" className="dark-version" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PopularItemCard;
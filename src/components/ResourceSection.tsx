import { Link } from 'react-router-dom';

interface IProductData {
  id: number;
  image: string;
  title: string;
  author: string;
  authorProfileLink: string;
  price: string;
  prevPrice: string;
  sales: string;
  rating: number; // 1-5 for stars
  reviewsCount: number;
  detailsLink: string;
  liveDemoLink: string;
}

interface IResourceSectionProps {
  items: IProductData[];
}

const ResourceSection: React.FC<IResourceSectionProps> = ({ items }) => {
  return (
    <section className="resource style-two padding-y-120 section-bg position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/shapes/element-moon1.png" alt="Moon Element" className="element one" />
      <img src="/assets/images/shapes/curve-pattern3.png" alt="Curve Pattern" className="d-none position-absolute end-0 top-0 z-index--1" />

      <div className="container container-two">
        <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
          <div className="section-heading__inner w-lg">
            <h3 className="section-heading__title">Free Resources</h3>
            <p className="section-heading__desc">Every month we pick some best products for you. This month's best web themes &amp; templates have arrived, chosen by our content specialists.</p>
          </div>
          <Link to="#" className="btn btn-main btn-lg pill">View All Items</Link>
        </div>
        <div className="resource-slider gy-4">
          {/* Note: The original HTML uses a slick-slider class here, implying a JS carousel. */}
          {/* For static conversion, we just render the items. If dynamic carousel needed, a library like react-slick would be integrated. */}
          <div className="row">
            {items.map(item => (
              <div className="col-xl-4 col-sm-6" key={item.id}>
                <div className="product-item shadow-sm">
                  <div className="product-item__thumb d-flex">
                    <Link to={item.detailsLink} className="link w-100">
                      <img src={item.image} alt={item.title} className="cover-img" />
                    </Link>
                    <button type="button" className="product-item__wishlist"><i className="fas fa-heart"></i></button>
                  </div>
                  <div className="product-item__content">
                    <h6 className="product-item__title">
                      <Link to={item.detailsLink} className="link">{item.title}</Link>
                    </h6>
                    <div className="product-item__info flx-between gap-2">
                      <span className="product-item__author">
                        by
                        <Link to={item.authorProfileLink} className="link hover-text-decoration-underline"> {item.author}</Link>
                      </span>
                      <div className="flx-align gap-2">
                        <h6 className="product-item__price mb-0">{item.price}</h6>
                        <span className="product-item__prevPrice text-decoration-line-through">{item.prevPrice}</span>
                      </div>
                    </div>
                    <div className="product-item__bottom flx-between gap-2">
                      <div>
                        <span className="product-item__sales font-14 mb-2">{item.sales}</span>
                        <div className="d-flex align-items-center gap-1">
                          <ul className="star-rating">
                            {Array.from({ length: item.rating }).map((_, i) => (
                              <li key={i} className="star-rating__item font-11"><i className="fas fa-star"></i></li>
                            ))}
                          </ul>
                          <span className="star-rating__text text-heading fw-500 font-14"> ({item.reviewsCount})</span>
                        </div>
                      </div>
                      <Link to={item.liveDemoLink} className="btn btn-outline-light btn-sm pill">Live Demo</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResourceSection;
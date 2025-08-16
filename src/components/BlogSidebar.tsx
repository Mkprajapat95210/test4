import { Link } from 'react-router-dom';

const BlogSidebar: React.FC = () => {
  return (
    <div className="col-lg-4">
      <div className="common-sidebar-wrapper">
        <div className="common-sidebar p-0">
          <form action="#" autoComplete="off">
            <div className="search-box w-100">
              <input type="text" className="common-input border-0" placeholder="Type here..." />
              <button type="submit" className="icon line-height-1 rounded-icon white-version">
                <img src="/assets/images/icons/search-dark.svg" alt="" />
              </button>
              <button type="submit" className="icon line-height-1 rounded-icon dark-version">
                <img src="/assets/images/icons/search-dark-white.svg" alt="" />
              </button>
            </div>
          </form>
        </div>

        <div className="common-sidebar">
          <h6 className="common-sidebar__title">Recent News</h6>
          <div className="latest-blog">
            <div className="latest-blog__thumb">
              <Link to="/blog-details"> <img src="/assets/images/thumbs/latest-blog1.png" className="cover-img" alt="" /></Link>
            </div>
            <div className="latest-blog__content">
              <span className="latest-blog__date font-14 mb-2">January 15, 2024</span>
              <h6 className="latest-blog__title fw-500 font-body font-16">
                <Link to="/blog-details">There are many variations of business consulting.</Link>
              </h6>
            </div>
          </div>
          <div className="latest-blog">
            <div className="latest-blog__thumb">
              <Link to="/blog-details"> <img src="/assets/images/thumbs/latest-blog2.png" className="cover-img" alt="" /></Link>
            </div>
            <div className="latest-blog__content">
              <span className="latest-blog__date font-14 mb-2">January 15, 2024</span>
              <h6 className="latest-blog__title fw-500 font-body font-16">
                <Link to="/blog-details">Maecenas malesuada mauris libero, ultricies vehicula.</Link>
              </h6>
            </div>
          </div>
          <div className="latest-blog">
            <div className="latest-blog__thumb">
              <Link to="/blog-details"> <img src="/assets/images/thumbs/latest-blog3.png" className="cover-img" alt="" /></Link>
            </div>
            <div className="latest-blog__content">
              <span className="latest-blog__date font-14 mb-2">January 15, 2024</span>
              <h6 className="latest-blog__title fw-500 font-body font-16">
                <Link to="/blog-details">Phasellus sollicitudin massa aliquet ultricies condimentum.</Link>
              </h6>
            </div>
          </div>
        </div>

        <div className="common-sidebar">
          <h6 className="common-sidebar__title"> Categories </h6>
          <ul className="category-list">
            <li className="category-list__item">
              <Link to="/blog" className="category-list__link flx-align flex-nowrap gap-2 text-body hover-text-main">
                <span className="icon font-12"> <i className="fas fa-chevron-right"></i></span>
                <span className="text">WordPress (12)</span>
              </Link>
            </li>
            <li className="category-list__item">
              <Link to="/blog" className="category-list__link flx-align flex-nowrap gap-2 text-body hover-text-main">
                <span className="icon font-12"> <i className="fas fa-chevron-right"></i></span>
                <span className="text">App & Saas (6)</span>
              </Link>
            </li>
            <li className="category-list__item">
              <Link to="/blog" className="category-list__link flx-align flex-nowrap gap-2 text-body hover-text-main">
                <span className="icon font-12"> <i className="fas fa-chevron-right"></i></span>
                <span className="text">Web Development (6)</span>
              </Link>
            </li>
            <li className="category-list__item">
              <Link to="/blog" className="category-list__link flx-align flex-nowrap gap-2 text-body hover-text-main">
                <span className="icon font-12"> <i className="fas fa-chevron-right"></i></span>
                <span className="text">Graphics (6)</span>
              </Link>
            </li>
            <li className="category-list__item">
              <Link to="/blog" className="category-list__link flx-align flex-nowrap gap-2 text-body hover-text-main">
                <span className="icon font-12"> <i className="fas fa-chevron-right"></i></span>
                <span className="text">IOS/Android Design (6)</span>
              </Link>
            </li>
            <li className="category-list__item">
              <Link to="/blog" className="category-list__link flx-align flex-nowrap gap-2 text-body hover-text-main">
                <span className="icon font-12"> <i className="fas fa-chevron-right"></i></span>
                <span className="text">Web Design (6)</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="common-sidebar">
          <h6 className="common-sidebar__title"> Popular Tags </h6>
          <ul className="tag-list flx-align gap-2">
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Digital</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Template</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Web Design</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">SaaS</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Products</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">App</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Development</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">UI/UX</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Marketing</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">HTML</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Web App</Link>
            </li>
            <li className="tag-list__item">
              <Link to="/blog" className="tag-list__link pill px-3 py-2 font-14 fw-500">Design</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BlogSidebar;
import { Link } from 'react-router-dom';

export interface LatestProjectItemProps {
  title: string;
  tags: string[];
  imageSrc: string;
}

const LatestProjectItem = ({ title, tags, imageSrc }: LatestProjectItemProps) => {
  return (
    <div className="latest-project-item">
      <div className="latest-project-item__content">
        <h5 className="latest-project-item__title mb-3">
          <Link to="#" className="link w-100 d-block">{title}</Link>
        </h5>
        <ul className="tag-list flx-align gap-2">
          {tags.map((tag, index) => (
            <li key={index} className="tag-list__item">
              <Link to="#" className="tag-list__link">{tag}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="latest-project-item__thumb">
        <Link to="#" className="link w-100 d-block">
          <img src={imageSrc} alt="" />
        </Link>
      </div>
      <div className="latest-project-item__bottom flx-between gap-2">
        <Link to="/register" className="btn btn-main btn-lg-icon">
          Get Started
          <span className="icon-right icon">
            <img src="/assets/images/icons/arrow-right-white.svg" alt="" />
          </span>
        </Link>
        <button type="button" className="bookmark-btn">
          <img src="/assets/images/icons/bookmark.svg" alt="" />
        </button>
      </div>
    </div>
  );
};

export default LatestProjectItem;
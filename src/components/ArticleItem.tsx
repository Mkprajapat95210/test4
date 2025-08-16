import { Link } from 'react-router-dom';

interface ArticleItemProps {
  userThumb: string;
  userName: string;
  tags: string[];
  date: string;
  title: string;
  description: string;
  image: string;
  blogDetailsLink: string;
  blogCategoryLink: string; 
}

const ArticleItem = ({
  userThumb,
  userName,
  tags,
  date,
  title,
  description,
  image,
  blogDetailsLink,
  blogCategoryLink,
}: ArticleItemProps) => {
  return (
    <div className="article-item">
      <div className="article-item__inner d-flex position-relative">
        <div className="article-item__start">
          <div className="user-info">
            <div className="user-info__thumb">
              <img src={userThumb} alt="User Thumbnail" />
            </div>
            <span className="user-info__text mt-2 mb-1 font-14 text-heading">Posted by</span>
            <h6 className="user-info__name font-16 font-body fw-600 mb-0">
              {userName}
            </h6>
          </div>
        </div>
        <div className="article-item__center d-flex align-items-center">
          <div className="article-item__content">
            <div className="article-item__top flx-align">
              {tags.map((tag, index) => (
                <Link key={index} to={blogCategoryLink} className="article-item__tag font-14">{tag}</Link>
              ))}
              <span className="text-heading font-16 fw-500">{date}</span>
            </div>
            <h4 className="article-item__title mb-3">
              <Link to={blogDetailsLink} className="link"> {title}</Link>
            </h4>
            <p className="article-item__desc">{description}</p>
          </div>

          <div className="article-item__thumb">
            <img src={image} alt="Article Thumbnail" />
          </div>
        </div>
      </div>
      <div className="article-item__end flex-shrink-0">
        <Link to={blogDetailsLink} className="btn-simple">Read More <span className="icon font-26"><i className="las la-arrow-right" /></span> </Link>
      </div>
    </div>
  );
};
export default ArticleItem;
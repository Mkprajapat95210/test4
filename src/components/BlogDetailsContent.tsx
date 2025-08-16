import { Link } from 'react-router-dom';
import CommentForm from './CommentForm';
import CommentList from './CommentList';
import SocialIconList from './SocialIconList';

const BlogDetailsContent = () => {
  const socialItems = [
    { href: "https://www.facebook.com/", iconClass: "fab fa-facebook-f" },
    { href: "https://www.linkedin.com/", iconClass: "fab fa-linkedin-in" },
    { href: "https://www.twitter.com/", iconClass: "fab fa-twitter" }
  ];

  return (
    <div className="blog-details-content">
      <div className="blog-details-content__thumb mb-32">
        <img src="/assets/images/thumbs/blog-details-thumb1.png" alt="Blog Post Thumbnail" />
      </div>
      <p className="blog-details-content__desc mb-40">Design and development may seem like two separate worlds, but they can work together seamlessly to create stunning and functional software. In this post, we'll explore the benefits of integrating design and development early on in a project.</p>

      <h4 className="blog-details-content__title mb-24">Interview multiple candidates</h4>
      <p className="blog-details-content__desc mb-40">Lorem ipsum dolor sit amet, consectetur adipiscing elit proin mi pellentesque lorem turpis feugiat non sed sed sed aliquam lectus sodales gravida turpis maassa.</p>

      <div className="blog-details-content__thumbs mb-40">
        <div className="row gy-4">
          <div className="col-sm-5 col-6">
            <div className="blog-details-content__thumb">
              <img src="/assets/images/thumbs/blog-details-thumb2.jpg" alt="Blog Detail Thumbnail 2" />
            </div>
          </div>
          <div className="col-sm-7 col-6">
            <div className="blog-details-content__thumb">
              <img src="/assets/images/thumbs/blog-details-thumb3.jpg" alt="Blog Detail Thumbnail 3" />
            </div>
          </div>
        </div>
      </div>

      <h5 className="blog-details-content__title mb-3">Search for the right experience</h5>
      <p className="blog-details-content__desc mb-32">Lorem ipsum dolor sit amet, consectetur adipiscing elit proin mi pellentesque lorem turpis feugiat non sed sed sed aliquam lectus sodales gravida turpis maassa odio. we'll explore the importance of design in the software development process and how it can lead to more successful projects.</p>
      <p className="blog-details-content__desc mb-24">Lorem ipsum dolor sit amet consectetur. Ipsum vitae tincidunt adipiscing sed tellus nulla sit ultrices. Arcu maecenas quam iaculis ullamcorper id posuere. Leo congue nulla quam pharetra. Pellentesque morbi dictumst congue risus luctus.</p>

      <ul className="product-list mb-40">
        <li className="product-list__item font-18 fw-500 text-heading">Morbi dictumst congue risus luctus</li>
        <li className="product-list__item font-18 fw-500 text-heading">Porttitor nibh est vulputate vitae sem vitae.</li>
        <li className="product-list__item font-18 fw-500 text-heading">Amet tellus nisl risus lorem vulputate velit eget.</li>
        <li className="product-list__item font-18 fw-500 text-heading">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
      </ul>

      <div className="quote-text mb-40">
        <img src="/assets/images/icons/quote-icon.svg" alt="Quote Icon" className="quote-text__icon" />
        <p className="quote-text__desc mb-3 font-20 fw-500 text-heading">“Through their vision, determination, and exacting standards, the winning young developers inspire not only their peers in the Apple developer.</p>
        <h6 className="quote-text__name">Esabela Marun</h6>
      </div>

      <h5 className="blog-details-content__title mb-3">Once you hire them, give them access for all tools &amp; resources for success</h5>
      <p className="blog-details-content__desc mb-40">Lorem ipsum dolor sit amet, consectetur adipiscing elit ut suspendisse convallis enim tincidunt nunc condimentum facilisi accumsan tempor donec.</p>

      <div className="flx-between gap-2 mb-40 mt-40">
        <div className="post-tag flx-align gap-3">
          <span className="post-tag__text text-heading fw-500">Post Tag: </span>
          <ul className="post-tag__list flx-align gap-2">
            <li className="post-tag__item">
              <Link to="/blog" className="post-tag__link font-14 text-heading pill fw-500">Business</Link>
            </li>
            <li className="post-tag__item">
              <Link to="/blog" className="post-tag__link font-14 text-heading pill fw-500">Marketing</Link>
            </li>
            <li className="post-tag__item">
              <Link to="/blog" className="post-tag__link font-14 text-heading pill fw-500">Strategy</Link>
            </li>
          </ul>
        </div>
        <div className="socail-share flx-align gap-3">
          <span className="socail-share__text text-heading fw-500">Share On: </span>
          <SocialIconList items={socialItems} className="colorful-style" />
        </div>
      </div>

      <div className="advisor p-3 p-lg-4 mt-40 mb-64 section-bg d-flex flex-sm-row flex-column align-items-start gap-md-4 gap-3">
        <div className="advisor__thumb flex-shrink-0">
          <img src="/assets/images/thumbs/advisor-img.png" alt="Advisor Image" />
        </div>
        <div className="advisor__content flex-grow-1">
          <h6 className="advisor__name font-18 mb-2">Brooklyn Simmons</h6>
          <span className="advisor__designation text-heading mb-3 fw-500">Chief Advisor </span>
          <p className="advisor__desc">Lorem ipsum dolor sit amet consectetur. Nec nunc pellentesque massa pretium. Quam sapien nec venenatis vivamus sed cras faucibus.</p>
        </div>
      </div>

      <CommentForm />
      <CommentList />
    </div>
  );
};
export default BlogDetailsContent;
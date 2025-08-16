import { Link } from 'react-router-dom';

const BlogDetailsSection: React.FC = () => {
  return (
    <section className="blog-details padding-y-120 position-relative overflow-hidden">
      <div className="container container-two">
        <div className="blog-details-top mb-64">
          <div className="blog-details-top__info flx-align gap-3 mb-4">
            <div className="blog-details-top__thumb flx-align gap-2">
              <img src="/assets/images/thumbs/blog-details-user.png" alt="" />
              <span className="text-heading fw-500">Michel Smith</span>
            </div>
            <span className="blog-details-top__date flx-align gap-2">
              <img src="/assets/images/icons/clock.svg" alt="" />
              25 Jan 2024
            </span>
          </div>
          <h2 className="blog-details-top__title mb-4 text-capitalize">How to hire a right business executive for your company</h2>
          <p className="blog-details-top__desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit proin mi pellentesque lorem turpis feugiat non sed sed sed aliquam lectus
            sodales gravida turpis maassa odio faucibus accumsan.
          </p>
        </div>
        <div className="row gy-4">
          <div className="col-lg-8 pe-lg-5">
            <div className="blog-details-content">
              <div className="blog-details-content__thumb mb-32">
                <img src="/assets/images/thumbs/blog-details-thumb1.png" alt="" />
              </div>
              <p className="blog-details-content__desc mb-40">
                Design and development may seem like two separate worlds, but they can work together seamlessly to create stunning and functional
                software. In this post, we'll explore the benefits of integrating design and development early on in a project.
              </p>

              <h4 className="blog-details-content__title mb-24">Interview multiple candidates</h4>
              <p className="blog-details-content__desc mb-40">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit proin mi pellentesque lorem turpis feugiat non sed sed sed aliquam lectus
                sodales gravida turpis maassa.
              </p>

              <div className="blog-details-content__thumbs mb-40">
                <div className="row gy-4">
                  <div className="col-sm-5 col-6">
                    <div className="blog-details-content__thumb">
                      <img src="/assets/images/thumbs/blog-details-thumb2.jpg" alt="" />
                    </div>
                  </div>
                  <div className="col-sm-7 col-6">
                    <div className="blog-details-content__thumb">
                      <img src="/assets/images/thumbs/blog-details-thumb3.jpg" alt="" />
                    </div>
                  </div>
                </div>
              </div>

              <h5 className="blog-details-content__title mb-3">Search for the right experience</h5>
              <p className="blog-details-content__desc mb-32">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit proin mi pellentesque lorem turpis feugiat non sed sed sed aliquam lectus
                sodales gravida turpis maassa odio. we'll explore the importance of design in the software development process and how it can lead
                to more successful projects.
              </p>
              <p className="blog-details-content__desc mb-24">
                Lorem ipsum dolor sit amet consectetur. Ipsum vitae tincidunt adipiscing sed tellus nulla sit ultrices. Arcu maecenas quam iaculis
                ullamcorper id posuere. Leo congue nulla quam pharetra. Pellentesque morbi dictumst congue risus luctus.
              </p>

              <ul className="product-list mb-40">
                <li className="product-list__item font-18 fw-500 text-heading">Morbi dictumst congue risus luctus</li>
                <li className="product-list__item font-18 fw-500 text-heading">Porttitor nibh est vulputate vitae sem vitae.</li>
                <li className="product-list__item font-18 fw-500 text-heading">Amet tellus nisl risus lorem vulputate velit eget.</li>
                <li className="product-list__item font-18 fw-500 text-heading">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </li>
              </ul>

              <div className="quote-text mb-40">
                <img src="/assets/images/icons/quote-icon.svg" alt="" className="quote-text__icon" />
                <p className="quote-text__desc mb-3 font-20 fw-500 text-heading">
                  “Through their vision, determination, and exacting standards, the winning young developers inspire not only their peers in the
                  Apple developer.
                </p>
                <h6 className="quote-text__name">Esabela Marun</h6>
              </div>

              <h5 className="blog-details-content__title mb-3">
                Once you hire them, give them access for all tools & resources for success
              </h5>
              <p className="blog-details-content__desc mb-40">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit ut suspendisse convallis enim tincidunt nunc condimentum facilisi accumsan
                tempor donec.
              </p>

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
                  <ul className="social-icon-list colorful-style">
                    <li className="social-icon-list__item">
                      <a href="https://www.facebook.com/" className="social-icon-list__link text-heading font-16 flex-center">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                    </li>
                    <li className="social-icon-list__item">
                      <a href="https://www.twitter.com/" className="social-icon-list__link text-heading font-16 flex-center">
                        {' '}
                        <i className="fab fa-linkedin-in"></i>
                      </a>
                    </li>
                    <li className="social-icon-list__item">
                      <a href="https://www.google.com/" className="social-icon-list__link text-heading font-16 flex-center">
                        {' '}
                        <i className="fab fa-twitter"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="advisor p-3 p-lg-4 mt-40 mb-64 section-bg d-flex flex-sm-row flex-column align-items-start gap-md-4 gap-3">
                <div className="advisor__thumb flex-shrink-0">
                  <img src="/assets/images/thumbs/advisor-img.png" alt="" />
                </div>
                <div className="advisor__content flex-grow-1">
                  <h6 className="advisor__name font-18 mb-2">Brooklyn Simmons</h6>
                  <span className="advisor__designation text-heading mb-3 fw-500">Chief Advisor </span>
                  <p className="advisor__desc">
                    Lorem ipsum dolor sit amet consectetur. Nec nunc pellentesque massa pretium. Quam sapien nec venenatis vivamus sed cras
                    faucibus.
                  </p>
                </div>
              </div>

              <div className="comment-form mt-64 mb-64" id="comment-box">
                <h5 className="mb-32">Post a comment</h5>
                <form action="#" autoComplete="off">
                  <div className="row gy-4">
                    <div className="col-sm-6 col-xs-6">
                      <label htmlFor="name" className="form-label mb-2 font-18 font-heading fw-600">Full Name</label>
                      <input type="text" className="common-input common-input--grayBg border" id="name" placeholder="Your name here" />
                    </div>
                    <div className="col-sm-6 col-xs-6">
                      <label htmlFor="email" className="form-label mb-2 font-18 font-heading fw-600">Your Mail</label>
                      <input type="email" className="common-input common-input--grayBg border" id="email" placeholder="Your email here " />
                    </div>
                    <div className="col-sm-12">
                      <label htmlFor="comment" className="form-label mb-2 font-18 font-heading fw-600">Your Comment</label>
                      <textarea className="common-input common-input--grayBg border" id="comment" placeholder="Type your comment"></textarea>
                    </div>
                    <div className="col-sm-12">
                      <div className="common-check">
                        <input className="form-check-input" type="checkbox" name="checkbox" id="agree" />
                        <label className="form-check-label mb-0 fw-400 font-16 text-body" htmlFor="agree">
                          Save my details for future purchase
                        </label>
                      </div>
                    </div>
                    <div className="col-sm-12">
                      <button className="btn btn-main btn-lg pill">
                        {' '}
                        Submit
                        <span className="icon icon-right line-height-1 font-20">
                          <i className="las la-arrow-right"></i>
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              <div className="comment mt-64 mb-64">
                <h5 className="mb-32">2 Comments</h5>
                <ul className="comment-list">
                  <li className="comment-list__item d-flex align-items-start gap-sm-4 gap-3">
                    <div className="comment-list__thumb flex-shrink-0">
                      <img src="/assets/images/thumbs/comment1.png" className="cover-img" alt="" />
                    </div>
                    <div className="comment-list__content">
                      <div className="flx-between gap-2 align-items-start">
                        <div>
                          <h6 className="comment-list__name font-18 mb-sm-2 mb-1">Jenny Wilson</h6>
                          <span className="comment-list__date font-14">Jan 21, 2024 at 11:25 pm</span>
                        </div>
                        <a className="comment-list__reply fw-500 flx-align gap-2 hover-text-decoration-underline" href="#comment-box">
                          {' '}
                          Reply
                          <span className="icon">
                            <img src="/assets/images/icons/reply-icon.svg" alt="" />
                          </span>
                        </a>
                      </div>
                      <p className="comment-list__desc mt-3">
                        Lorem ipsum dolor sit amet consectetur. Nec nunc pellentesque massa pretium. Quam sapien nec venenatis vivamus sed cras
                        faucibus mi viverra. Quam faucibus morbi cras vitae neque. Necnunc pellentesque massa pretium.
                      </p>
                    </div>
                  </li>
                  <li>
                    <ul className="comment-list comment-list--two">
                      <li className="comment-list__item d-flex align-items-start gap-sm-4 gap-3">
                        <div className="comment-list__thumb flex-shrink-0">
                          <img src="/assets/images/thumbs/comment2.png" className="cover-img" alt="" />
                        </div>
                        <div className="comment-list__content">
                          <div className="flx-between gap-2 align-items-start">
                            <div>
                              <h6 className="comment-list__name font-18 mb-sm-2 mb-1">Courtney Henry</h6>
                              <span className="comment-list__date font-14">Jan 21, 2024 at 11:25 pm</span>
                            </div>
                            <a className="comment-list__reply fw-500 flx-align gap-2 hover-text-decoration-underline" href="#comment-box">
                              {' '}
                              Reply
                              <span className="icon">
                                <img src="/assets/images/icons/reply-icon.svg" alt="" />
                              </span>
                            </a>
                          </div>
                          <p className="comment-list__desc mt-3">
                            Lorem ipsum dolor sit amet consectetur. Nec nunc pellentesque massa pretium. Quam sapien nec venenatis vivamus sed
                            cras faucibus.
                          </p>
                        </div>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetailsSection;
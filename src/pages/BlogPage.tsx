import Header from '../components/Header';
import MobileMenu from '../components/MobileMenu';
import BreadcrumbTwo from '../components/BreadcrumbTwo';
import PostItem from '../components/PostItem';
import Pagination from '../components/Pagination';
import BrandSlider from '../components/BrandSlider';
import Footer from '../components/Footer';
import Preloader from '../components/Preloader';
import ScrollToTop from '../components/ScrollToTop';

const BlogPage: React.FC = () => {
  const blogPosts = [
    {
      imageSrc: "/assets/images/thumbs/blog1.png",
      tag: "Hiring",
      title: "How to hire a right business executive for your company",
      link: "/blog-details",
    },
    {
      imageSrc: "/assets/images/thumbs/blog2.png",
      tag: "Workshop",
      title: "The Gig Economy: Adapting to a Flexible Workforce",
      link: "/blog-details",
    },
    {
      imageSrc: "/assets/images/thumbs/blog3.png",
      tag: "Project Management",
      title: "The Future of Remote Work: Strategies for Success",
      link: "/blog-details",
    },
    {
      imageSrc: "/assets/images/thumbs/blog3.png",
      tag: "Project Management",
      title: "The Future of Remote Work: Strategies for Success",
      link: "/blog-details",
    },
    {
      imageSrc: "/assets/images/thumbs/blog1.png",
      tag: "Hiring",
      title: "How to hire a right business executive for your company",
      link: "/blog-details",
    },
    {
      imageSrc: "/assets/images/thumbs/blog2.png",
      tag: "Workshop",
      title: "The Gig Economy: Adapting to a Flexible Workforce",
      link: "/blog-details",
    },
    {
      imageSrc: "/assets/images/thumbs/blog1.png",
      tag: "Hiring",
      title: "How to hire a right business executive for your company",
      link: "/blog-details",
    },
    {
      imageSrc: "/assets/images/thumbs/blog2.png",
      tag: "Workshop",
      title: "The Gig Economy: Adapting to a Flexible Workforce",
      link: "/blog-details",
    },
    {
      imageSrc: "/assets/images/thumbs/blog3.png",
      tag: "Project Management",
      title: "The Future of Remote Work: Strategies for Success",
      link: "/blog-details",
    },
  ];

  return (
    <>
      <Preloader />
      <div className="overlay"></div>
      <div className="side-overlay"></div>
      <ScrollToTop />
      <MobileMenu />
      <Header />

      <BreadcrumbTwo />

      <section className="blog padding-y-120 section-bg position-relative z-index-1 overflow-hidden">
        <img src="/assets/images/shapes/pattern-five.png" className="position-absolute end-0 top-0 z-index--1" alt="" />
        <div className="container container-two">
          <div className="row gy-4">
            {blogPosts.map((post, index) => (
              <PostItem
                key={index}
                imageSrc={post.imageSrc}
                tag={post.tag}
                title={post.title}
                link={post.link}
              />
            ))}
          </div>
          <Pagination />
        </div>
      </section>

      <BrandSlider />

      <Footer />
    </>
  );
};

export default BlogPage;

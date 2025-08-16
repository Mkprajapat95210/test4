import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import PostItem from './PostItem';

export interface BlogPostProps {}

const BlogPost = (props: BlogPostProps) => {
  const posts = [
    {
      imageSrc: "/assets/images/thumbs/blog1.png",
      tag: "Hiring",
      date: "Jan 17, 2024",
      title: "How to hire a right business executive for your company",
    },
    {
      imageSrc: "/assets/images/thumbs/blog2.png",
      tag: "Workshop",
      date: "Jan 17, 2024",
      title: "The Gig Economy: Adapting to a Flexible Workforce",
    },
    {
      imageSrc: "/assets/images/thumbs/blog3.png",
      tag: "Project Management",
      date: "Jan 17, 2024",
      title: "The Future of Remote Work: Strategies for Success",
    },
  ];

  return (
    <section className="blog padding-y-120 section-bg position-relative z-index-1 overflow-hidden">
      <img src="/assets/images/shapes/pattern-five.png" className="position-absolute end-0 top-0 z-index--1" alt="" />
      <div className="container container-two">
        <div className="section-heading style-left style-flex flx-between align-items-end gap-3">
          <div className="section-heading__inner">
            <h3 className="section-heading__title">Browse all latest blogs and articles</h3>
          </div>
          <Link to="/blog" className="btn btn-main btn-lg pill">Browse All Articles </Link>
        </div>
        <div className="row gy-4">
          {posts.map((post, index) => (
            <div key={index} className="col-lg-4 col-sm-6">
              <PostItem {...post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPost;
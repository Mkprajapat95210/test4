import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import FollowItem from '../components/FollowItem';
import DashboardFooter from '../components/DashboardFooter';

const FollowingPage = () => {
  const commonFollowItemProps = {
    authorThumbSrc: "/assets/images/thumbs/author-details-img.png",
    badgeSrcs: [
      "/assets/images/thumbs/badge1.png",
      "/assets/images/thumbs/badge2.png",
      "/assets/images/thumbs/badge3.png",
      "/assets/images/thumbs/badge4.png",
      "/assets/images/thumbs/badge5.png",
      "/assets/images/thumbs/badge6.png",
      "/assets/images/thumbs/badge7.png",
      "/assets/images/thumbs/badge8.png"
    ],
    itemsCount: 77,
    followersCount: 100,
    memberSince: "September 2018",
    freelanceAvailable: true,
    sales: 15830,
    ratings: 5,
    ratingCount: 116
  };

  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />
          <div className="dashboard-body">
            <DashboardNav />
            <div className="dashboard-body__content">
              <div className="card common-card">
                <div className="card-body">
                  <div className="follow-wrapper">
                    {/* Render multiple FollowItem components using spread props for common data */}
                    <FollowItem authorName="Oviousdev" {...commonFollowItemProps} />
                    <FollowItem authorName="Oviousdev" {...commonFollowItemProps} />
                    <FollowItem authorName="Oviousdev" {...commonFollowItemProps} />
                    <FollowItem authorName="Oviousdev" {...commonFollowItemProps} />
                    <FollowItem authorName="Oviousdev" {...commonFollowItemProps} />
                    <FollowItem authorName="Oviousdev" {...commonFollowItemProps} />
                    <FollowItem authorName="Oviousdev" {...commonFollowItemProps} />
                  </div>
                </div>
              </div>
            </div>
            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
};
export default FollowingPage;
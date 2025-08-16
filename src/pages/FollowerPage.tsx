import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import FollowItem from '../components/FollowItem';
import DashboardFooter from '../components/DashboardFooter';

const FollowerPage = () => {
  const commonBadgeSrcs = [
    "/assets/images/thumbs/badge1.png",
    "/assets/images/thumbs/badge2.png",
    "/assets/images/thumbs/badge3.png",
    "/assets/images/thumbs/badge4.png",
    "/assets/images/thumbs/badge5.png",
    "/assets/images/thumbs/badge6.png",
    "/assets/images/thumbs/badge7.png",
    "/assets/images/thumbs/badge8.png"
  ];

  return (
    <>
      <Preloader />
      <Overlay />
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
                    <FollowItem
                      authorThumbSrc="/assets/images/thumbs/author-details-img.png"
                      authorName="Oviousdev"
                      badgeSrcs={commonBadgeSrcs}
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      freelanceAvailable={true}
                      salesCount={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorThumbSrc="/assets/images/thumbs/author-details-img.png"
                      authorName="Oviousdev"
                      badgeSrcs={commonBadgeSrcs}
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      freelanceAvailable={true}
                      salesCount={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorThumbSrc="/assets/images/thumbs/author-details-img.png"
                      authorName="Oviousdev"
                      badgeSrcs={commonBadgeSrcs}
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      freelanceAvailable={true}
                      salesCount={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorThumbSrc="/assets/images/thumbs/author-details-img.png"
                      authorName="Oviousdev"
                      badgeSrcs={commonBadgeSrcs}
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      freelanceAvailable={true}
                      salesCount={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorThumbSrc="/assets/images/thumbs/author-details-img.png"
                      authorName="Oviousdev"
                      badgeSrcs={commonBadgeSrcs}
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      freelanceAvailable={true}
                      salesCount={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorThumbSrc="/assets/images/thumbs/author-details-img.png"
                      authorName="Oviousdev"
                      badgeSrcs={commonBadgeSrcs}
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      freelanceAvailable={true}
                      salesCount={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorThumbSrc="/assets/images/thumbs/author-details-img.png"
                      authorName="Oviousdev"
                      badgeSrcs={commonBadgeSrcs}
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      freelanceAvailable={true}
                      salesCount={15830}
                      ratingsCount={116}
                    />
                  </div>
                </div>
              </div>
            </div>
            <DashboardFooter />
          </div>
        </div>
      </section>
      <ScrollToTop />
    </>
  );
};

export default FollowerPage;
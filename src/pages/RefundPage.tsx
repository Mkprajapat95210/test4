import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SideOverlay from '../components/SideOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import DashboardFooter from '../components/DashboardFooter';
import RefundFeedback from '../components/RefundFeedback';
import ProfileSidebar from '../components/ProfileSidebar';

const RefundPage = () => {
  return (
    <>
      <Preloader />

      <Overlay />

      <SideOverlay />

      <ScrollToTop />

      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />

          <div className="dashboard-body">
            <DashboardNav />

            <div className="dashboard-body__content">
              <div className="row gy-4">
                <div className="col-lg-8">
                  <RefundFeedback />
                </div>
                <div className="col-lg-4">
                  <ProfileSidebar />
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

export default RefundPage;

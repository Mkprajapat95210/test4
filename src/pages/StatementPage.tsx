import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SideOverlay from '../components/SideOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import StatementSection from '../components/StatementSection';
import DashboardFooter from '../components/DashboardFooter';

interface StatementPageProps {}

const StatementPage: React.FC<StatementPageProps> = () => {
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
            <StatementSection />
            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
};

export default StatementPage;
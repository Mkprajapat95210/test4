import Preloader from '../components/Preloader';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import DashboardFooter from '../components/DashboardFooter';
import SettingSidebar from '../components/SettingSidebar';
import PersonalInformationCard from '../components/PersonalInformationCard';
import ProfileCard from '../components/ProfileCard';
import PaymentMethodCard from '../components/PaymentMethodCard';
import EmailSettingCard from '../components/EmailSettingCard';
import SocialNetworkCard from '../components/SocialNetworkCard';

interface SettingPageProps {}

const SettingPage: React.FC<SettingPageProps> = () => {
  return (
    <>
      <Preloader />
      <div className="overlay" />
      <div className="side-overlay" />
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
                  <div className="row gy-4">
                    <SettingSidebar />
                    <div className="col-lg-8">
                      <div className="setting-content" data-bs-spy="scroll" data-bs-target="#sidebar-scroll-spy">
                        <PersonalInformationCard />
                        <ProfileCard />
                        <PaymentMethodCard />
                        <EmailSettingCard />
                        <SocialNetworkCard />
                        <button type="button" className="btn w-100 btn-main btn-md">Save Information</button>
                      </div>
                    </div>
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

export default SettingPage;
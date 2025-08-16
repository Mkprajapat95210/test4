import Preloader from '../components/Preloader';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import ProfileInfo from '../components/ProfileInfo';
import PersonalInfoTab from '../components/PersonalInfoTab';
import PayoutsTab from '../components/PayoutsTab';
import ChangePasswordTab from '../components/ChangePasswordTab';
import DashboardFooter from '../components/DashboardFooter';

const DashboardProfilePage = () => {
  return (
    <>
      <Preloader />
      <div className="overlay"></div>
      <div className="side-overlay"></div>
      <ScrollToTop />
      <MobileMenu />
      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />
          <div className="dashboard-body">
            <DashboardNav />
            {/* Cover Photo Start */}
            <div className="cover-photo position-relative z-index-1 overflow-hidden">
              <div className="avatar-upload">
                <div className="avatar-edit">
                  <input type='file' id="imageUploadTwo" accept=".png, .jpg, .jpeg" />
                  <label htmlFor="imageUploadTwo">
                    <span className="icon"> <img src="/assets/images/icons/camera-two.svg" alt="" /> </span>
                    <span className="text">Change Cover</span>
                  </label>
                </div>
                <div className="avatar-preview">
                  <div id="imagePreviewTwo"></div>
                </div>
              </div>
            </div>
            {/* Cover Photo End */}
            <div className="dashboard-body__content profile-content-wrapper z-index-1 position-relative mt--100">
              {/* Profile Content Start */}
              <div className="profile">
                <div className="row gy-4">
                  <div className="col-xxl-3 col-xl-4">
                    <ProfileInfo />
                  </div>
                  <div className="col-xxl-9 col-xl-8">
                    <div className="dashboard-card">
                      <div className="dashboard-card__header pb-0">
                        <ul className="nav tab-bordered nav-pills" id="pills-tab" role="tablist">
                          <li className="nav-item" role="presentation">
                            <button className="nav-link font-18 font-heading active" id="pills-personalInfo-tab" data-bs-toggle="pill" data-bs-target="#pills-personalInfo" type="button" role="tab" aria-controls="pills-personalInfo" aria-selected="true">Personal Info</button>
                          </li>
                          <li className="nav-item" role="presentation">
                            <button className="nav-link font-18 font-heading" id="pills-payouts-tab" data-bs-toggle="pill" data-bs-target="#pills-payouts" type="button" role="tab" aria-controls="pills-payouts" aria-selected="false">Payouts</button>
                          </li>
                          <li className="nav-item" role="presentation">
                            <button className="nav-link font-18 font-heading" id="pills-changePassword-tab" data-bs-toggle="pill" data-bs-target="#pills-changePassword" type="button" role="tab" aria-controls="pills-changePassword" aria-selected="false">Change Password</button>
                          </li>
                        </ul>
                      </div>
                      <div className="profile-info-content">
                        <div className="tab-content" id="pills-tabContent">
                          <PersonalInfoTab />
                          <PayoutsTab />
                          <ChangePasswordTab />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Profile Content End */}
            </div>
            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
};

export default DashboardProfilePage;
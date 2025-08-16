import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SidebarOverlay from '../components/SidebarOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import DownloadItem from '../components/DownloadItem';
import DashboardFooter from '../components/DashboardFooter';

const DownloadPage = () => {
  const downloadItemsData = [
    {
      thumbSrc: '/assets/images/thumbs/rejected1.png',
      title: 'CityScape - Real Estate HTML Template',
      licenseText: 'Tools License',
      checkboxId: 'notifiedd',
      rating: 5
    },
    {
      thumbSrc: '/assets/images/thumbs/rejected2.png',
      title: 'FixTurbo - Car Repairing HTML Template',
      licenseText: 'Tools License',
      checkboxId: 'notified',
      rating: 5
    },
    {
      thumbSrc: '/assets/images/thumbs/rejected1.png',
      title: 'CityScape - Real Estate HTML Template',
      licenseText: 'Tools License',
      checkboxId: 'notifiedddd',
      rating: 5
    },
    {
      thumbSrc: '/assets/images/thumbs/rejected2.png',
      title: 'FixTurbo - Car Repairing HTML Template',
      licenseText: 'Tools License',
      checkboxId: 'notifieds',
      rating: 5
    }
  ];

  return (
    <>
      <Preloader />
      <Overlay />
      <SidebarOverlay />
      <ScrollToTop />
      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />
          <div className="dashboard-body">
            <DashboardNav />

            <div className="dashboard-body__content">
              <div className="row gy-4">
                <div className="col-lg-12">
                  <div className="search-box">
                    <input type="text" className="common-input common-input--lg pill border border-gray-five" placeholder="Search Your Downloads" />
                    <button type="submit" className="btn btn-main btn-icon icon border-0"><img src="/assets/images/icons/search.svg" alt="" /></button>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="download-wrapper bg-white border border-gray-five">
                    {downloadItemsData.map((item, index) => (
                      <DownloadItem
                        key={index}
                        thumbSrc={item.thumbSrc}
                        title={item.title}
                        licenseText={item.licenseText}
                        checkboxId={item.checkboxId}
                        rating={item.rating}
                      />
                    ))}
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

export default DownloadPage;
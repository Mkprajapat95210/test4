import Preloader from '../components/Preloader';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import DashboardFooter from '../components/DashboardFooter';
import EarningCard from '../components/EarningCard';
import CountryList from '../components/CountryList';
import DailySalesTable from '../components/DailySalesTable';

const EarningPage = () => {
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
            <div className="dashboard-body__content">
              <div className="card common-card">
                <div className="card-body">
                  <div className="row gy-4">
                    <div className="col-lg-4 col-sm-6">
                      <EarningCard
                        title="Procuring This Month"
                        description="Sales earnings this month (March), after associated author fees, & before taxes:"
                        amount="$6422"
                        subDescription="All out Procuring after purchaser charge"
                      />
                    </div>
                    <div className="col-lg-4 col-sm-6">
                      <EarningCard
                        title="Your Balance"
                        description=""
                        amount="$6422"
                        subDescription="Your Total Blance"
                      />
                    </div>
                    <div className="col-lg-4 col-sm-6">
                      <EarningCard
                        title="Absolute Worth of Your Deals."
                        description="Total Value of your sales, before taxes: "
                        amount="$6422"
                        subDescription="Total Value of Sale Before Fee"
                      />
                    </div>
                    <div className="col-lg-8">
                      <div className="dashboard-card">
                        <div className="dashboard-card__header">
                          <h6 className="dashboard-card__title mb-0">Item Sales</h6>
                        </div>
                        <div id="earningChart"></div>
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <div className="dashboard-card">
                        <div className="dashboard-card__header">
                          <h6 className="dashboard-card__title mb-0">Top Countries</h6>
                        </div>
                        <CountryList />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <DailySalesTable />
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

export default EarningPage;
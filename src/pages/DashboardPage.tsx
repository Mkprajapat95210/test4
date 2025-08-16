import { Link } from 'react-router-dom';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SidebarOverlay from '../components/SidebarOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import DashboardWidget from '../components/DashboardWidget';
import CountryList from '../components/CountryList';
import DashboardFooter from '../components/DashboardFooter';

const countriesData = [
  { flagSrc: "/assets/images/thumbs/flag1.png", name: "United States", amount: "$58.00" },
  { flagSrc: "/assets/images/thumbs/flag2.png", name: "Maxico", amount: "$69.00" },
  { flagSrc: "/assets/images/thumbs/flag3.png", name: "Brazil", amount: "$120.00" },
  { flagSrc: "/assets/images/thumbs/flag4.png", name: "Canada", amount: "$25.00" },
  { flagSrc: "/assets/images/thumbs/flag5.png", name: "Ireland", amount: "$85.00" },
  { flagSrc: "/assets/images/thumbs/flag6.png", name: "Newzealand", amount: "$99.00" },
  { flagSrc: "/assets/images/thumbs/flag7.png", name: "Spain", amount: "$89.00" },
  { flagSrc: "/assets/images/thumbs/flag8.png", name: "Turkey", amount: "$72.00" },
  { flagSrc: "/assets/images/thumbs/flag9.png", name: "Italy", amount: "$465.00" },
  { flagSrc: "/assets/images/thumbs/flag10.png", name: "Argentina", amount: "$45.00" },
  { flagSrc: "/assets/images/thumbs/flag11.png", name: "Maxico", amount: "$42.00" },
  { flagSrc: "/assets/images/thumbs/flag12.png", name: "Newzealand", amount: "$89.00" }
];

const DashboardPage: React.FC = () => {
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
              <div className="welcome-balance mt-2 mb-40 flx-between gap-2">
                <div className="welcome-balance__left">
                  <h4 className="welcome-balance__title mb-0">Welcome back! Michel</h4>
                </div>
                <div className="welcome-balance__right flx-align gap-2">
                  <span className="welcome-balance__text fw-500 text-heading">Available Balance:</span>
                  <h4 className="welcome-balance__balance mb-0">$580.00</h4>
                </div>
              </div>

              <div className="dashboard-body__item-wrapper">
                <div className="dashboard-body__item">
                  <div className="row gy-4">
                    <div className="col-xl-3 col-sm-6">
                      <DashboardWidget
                        shapeOneSrc="/assets/images/shapes/widget-shape1.png"
                        shapeTwoSrc="/assets/images/shapes/widget-shape2.png"
                        iconSrc="/assets/images/icons/dashboard-widget-icon1.svg"
                        number="2M+"
                        text="Total Products"
                        chartIconSrc="/assets/images/icons/chart-icon.svg"
                      />
                    </div>
                    <div className="col-xl-3 col-sm-6">
                      <DashboardWidget
                        shapeOneSrc="/assets/images/shapes/widget-shape1.png"
                        shapeTwoSrc="/assets/images/shapes/widget-shape2.png"
                        iconSrc="/assets/images/icons/dashboard-widget-icon2.svg"
                        number="$5289.00"
                        text="Total Earnings"
                        chartIconSrc="/assets/images/icons/chart-icon.svg"
                      />
                    </div>
                    <div className="col-xl-3 col-sm-6">
                      <DashboardWidget
                        shapeOneSrc="/assets/images/shapes/widget-shape1.png"
                        shapeTwoSrc="/assets/images/shapes/widget-shape2.png"
                        iconSrc="/assets/images/icons/dashboard-widget-icon3.svg"
                        number="5,2458"
                        text="Total Downloads"
                        chartIconSrc="/assets/images/icons/chart-icon.svg"
                      />
                    </div>
                    <div className="col-xl-3 col-sm-6">
                      <DashboardWidget
                        shapeOneSrc="/assets/images/shapes/widget-shape1.png"
                        shapeTwoSrc="/assets/images/shapes/widget-shape2.png"
                        iconSrc="/assets/images/icons/dashboard-widget-icon4.svg"
                        number="2,589"
                        text="Total Sales"
                        chartIconSrc="/assets/images/icons/chart-icon.svg"
                      />
                    </div>
                  </div>
                </div>

                <div className="dashboard-body__item">
                  <div className="row gy-4">
                    <div className="col-xl-8">
                      <div className="dashboard-card">
                        <div className="dashboard-card__header flx-between gap-2">
                          <h6 className="dashboard-card__title mb-0">Sales History</h6>
                          <div className="select-has-icon d-inline-block">
                            <select className="select common-input select-sm">
                              <option value="1">Monthly</option>
                              <option value="2">Daily</option>
                              <option value="3">Yearly</option>
                            </select>
                          </div>
                        </div>
                        <div className="dashboard-card__chart">
                          <div id="chart" />
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4">
                      <div className="dashboard-card">
                        <div className="dashboard-card__header">
                          <h6 className="dashboard-card__title mb-0">Top Countries</h6>
                        </div>
                        <CountryList countries={countriesData} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dashboard-body__item">
                  <div className="table-responsive">
                    <table className="table style-two">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Item Sales</th>
                          <th>Earning</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td> Saturday, 10</td>
                          <td> 2</td>
                          <td> $89.00</td>
                        </tr>
                        <tr>
                          <td> Sunday, 11</td>
                          <td> 3</td>
                          <td>$150.00</td>
                        </tr>
                        <tr>
                          <td> Monday, 12</td>
                          <td> 2</td>
                          <td>$15.00</td>
                        </tr>
                        <tr>
                          <td> Tuesday, 15</td>
                          <td> 2</td>
                          <td>$25.00</td>
                        </tr>
                        <tr>
                          <td> Wednesday, 16</td>
                          <td> 5</td>
                          <td>$20.00</td>
                        </tr>
                        <tr>
                          <td> Thursday, 17</td>
                          <td> 3</td>
                          <td>$35.00</td>
                        </tr>
                        <tr>
                          <td> Wednesday, 18</td>
                          <td> 1</td>
                          <td>$15.00</td>
                        </tr>
                        <tr>
                          <td> Thursday, 20</td>
                          <td> 5</td>
                          <td>$22.00</td>
                        </tr>
                        <tr>
                          <td> Wednesday, 22</td>
                          <td> 8</td>
                          <td>$10.00</td>
                        </tr>
                        <tr>
                          <td> Tuesday, 23</td>
                          <td> 6</td>
                          <td>$125.00</td>
                        </tr>
                        <tr>
                          <td> Wednesday, 24</td>
                          <td> 3</td>
                          <td>$15.00</td>
                        </tr>
                        <tr>
                          <td> Tuesday, 23</td>
                          <td> 9</td>
                          <td>$15.00</td>
                        </tr>
                        <tr>
                          <td>Wednesday, 24</td>
                          <td> 5</td>
                          <td>$23.00</td>
                        </tr>
                      </tbody>
                    </table>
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

export default DashboardPage;
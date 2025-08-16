import { Link } from 'react-router-dom';

interface DashboardSidebarProps {}
const DashboardSidebar: React.FC<DashboardSidebarProps> = () => {
  return (
    <div className="dashboard-sidebar">
      <button type="button" className="dashboard-sidebar__close d-lg-none d-flex"><i className="las la-times" /></button>
      <div className="dashboard-sidebar__inner">
        <Link to="/" className="logo mb-48">
          <img src="/assets/images/logo/logo.png" alt="" className="white-version" />
          <img src="/assets/images/logo/white-logo-two.png" alt="" className="dark-version" />
        </Link>
        <Link to="/" className="logo favicon mb-48">
          <img src="/assets/images/logo/favicon.png" alt="" />
        </Link>
        <ul className="sidebar-list">
          <li className="sidebar-list__item">
            <Link to="/dashboard" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon1.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active1.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Dashboard</span>
            </Link>
          </li>
          <li className="sidebar-list__item">
            <Link to="/dashboard-profile" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon2.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active2.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Profile</span>
            </Link>
          </li>
          <li className="sidebar-list__item">
            <Link to="/follower" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon4.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active4.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Followers</span>
            </Link>
          </li>
          <li className="sidebar-list__item">
            <Link to="/following" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon5.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active5.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Followings</span>
            </Link>
          </li>
          <li className="sidebar-list__item">
            <Link to="/setting" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon10.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active10.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Settings</span>
            </Link>
          </li>
          <li className="sidebar-list__item">
            <Link to="/statement" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon12.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active12.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Statements</span>
            </Link>
          </li>
          <li className="sidebar-list__item">
            <Link to="/earning" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon11.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active11.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Earnings</span>
            </Link>
          </li>
          <li className="sidebar-list__item">
            <Link to="/review" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon7.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active7.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Reviews</span>
            </Link>
          </li>
          <li className="sidebar-list__item">
            <Link to="/download" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon6.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active6.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Downloads</span>
            </Link>
          </li>
          <li className="sidebar-list__item">
            <Link to="/refund" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon8.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active8.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Refunds</span>
            </Link>
          </li>
          <li className="sidebar-list__item">
            <Link to="/login" className="sidebar-list__link">
              <span className="sidebar-list__icon">
                <img src="/assets/images/icons/sidebar-icon13.svg" alt="" className="icon" />
                <img src="/assets/images/icons/sidebar-icon-active13.svg" alt="" className="icon icon-active" />
              </span>
              <span className="text">Logout</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default DashboardSidebar;
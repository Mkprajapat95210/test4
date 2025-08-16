import { Link } from 'react-router-dom';

interface UserProfileDropdownProps {
  className?: string;
}

const UserProfileDropdown = ({ className }: UserProfileDropdownProps) => {
  return (
    <ul className={`user-profile-dropdown ${className || ''}`}>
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
        <Link to="/setting" className="sidebar-list__link">
          <span className="sidebar-list__icon">
            <img src="/assets/images/icons/sidebar-icon10.svg" alt="" className="icon" />
            <img src="/assets/images/icons/sidebar-icon-active10.svg" alt="" className="icon icon-active" />
          </span>
          <span className="text">Settings</span>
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
  );
};

export default UserProfileDropdown;

import { Link } from 'react-router-dom';

interface INavLink {
  label: string;
  to: string;
  isExternal?: boolean;
  submenu?: INavLink[];
}

interface INavBarProps {
  menuItems: INavLink[];
  isMobile?: boolean;
}

const NavBar: React.FC<INavBarProps> = ({ menuItems, isMobile = false }) => {
  const mobileClass = isMobile ? 'nav-menu--mobile' : '';
  const subMenuClass = 'nav-submenu';

  return (
    <ul className={`nav-menu flx-align ${mobileClass}`}>
      {menuItems.map((item, index) => (
        <li key={index} className={`nav-menu__item ${item.submenu ? 'has-submenu' : ''}`}>
          {item.isExternal ? (
            <a href={item.to} className="nav-menu__link" target="_blank" rel="noopener noreferrer">
              {item.label}
            </a>
          ) : item.to.startsWith('javascript:void(0)') ? (
            <a href={item.to} className="nav-menu__link">
              {item.label}
            </a>
          ) : (
            <Link to={item.to} className="nav-menu__link">
              {item.label}
            </Link>
          )}
          {item.submenu && (
            <ul className={subMenuClass}>
              {item.submenu.map((subItem, subIndex) => (
                <li key={subIndex} className="nav-submenu__item">
                  {subItem.isExternal ? (
                    <a href={subItem.to} className="nav-submenu__link" target="_blank" rel="noopener noreferrer">
                      {subItem.label}
                    </a>
                  ) : subItem.to.startsWith('javascript:void(0)') ? (
                    <a href={subItem.to} className="nav-submenu__link">
                      {subItem.label}
                    </a>
                  ) : (
                    <Link to={subItem.to} className="nav-submenu__link">
                      {subItem.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
};

export default NavBar;
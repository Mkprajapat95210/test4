import { Link } from 'react-router-dom';

interface NavMenuItemProps {
  link: string;
  text: string;
  submenu?: NavMenuItemProps[];
}

interface NavMenuProps {
  menuItems: NavMenuItemProps[];
  isMobile?: boolean;
}

const NavMenu: React.FC<NavMenuProps> = ({ menuItems, isMobile }) => {
  return (
    <ul className={`nav-menu ${isMobile ? 'nav-menu--mobile' : ''}`}>
      {menuItems.map((item, index) => (
        <li key={index} className={`nav-menu__item ${item.submenu ? 'has-submenu' : ''}`}>
          {item.link.startsWith('http') || item.link.startsWith('#') || item.link.startsWith('javascript:void(0)') ? (
            <a href={item.link} className="nav-menu__link">
              {item.text}
            </a>
          ) : (
            <Link to={item.link} className="nav-menu__link">
              {item.text}
            </Link>
          )}
          {item.submenu && (
            <ul className="nav-submenu">
              {item.submenu.map((subItem, subIndex) => (
                <li key={subIndex} className="nav-submenu__item">
                  {subItem.link.startsWith('http') || subItem.link.startsWith('#') || subItem.link.startsWith('javascript:void(0)') ? (
                    <a href={subItem.link} className="nav-submenu__link">
                      {subItem.text}
                    </a>
                  ) : (
                    <Link to={subItem.link} className="nav-submenu__link">
                      {subItem.text}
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

export default NavMenu;
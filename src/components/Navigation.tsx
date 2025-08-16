import { Link } from 'react-router-dom';

interface NavSubMenuItem {
  title: string;
  to: string;
}

interface NavMenuItem {
  title: string;
  to: string;
  submenu?: NavSubMenuItem[];
}

interface NavigationProps {
  menuItems: NavMenuItem[];
  className?: string;
}

const Navigation = ({ menuItems, className }: NavigationProps) => {
  const convertHtmlToReactRouterPath = (htmlPath: string): string => {
    if (htmlPath.startsWith('http') || htmlPath.startsWith('#') || htmlPath.startsWith('javascript:')) {
      return htmlPath;
    }
    const cleanedPath = htmlPath.replace('.html', '');
    if (cleanedPath === 'index-2') {
      return '/';
    }
    return `/${cleanedPath}`;
  };

  return (
    <ul className={`nav-menu ${className || ''}`}>
      {menuItems.map((item, index) => (
        <li key={index} className={`nav-menu__item ${item.submenu ? 'has-submenu' : ''}`}>
          {item.to.startsWith('http') || item.to.startsWith('#') || item.to.startsWith('javascript:') ? (
            <a href={item.to} className="nav-menu__link">{item.title}</a>
          ) : (
            <Link to={convertHtmlToReactRouterPath(item.to)} className="nav-menu__link">{item.title}</Link>
          )}
          {item.submenu && (
            <ul className="nav-submenu">
              {item.submenu.map((subItem, subIndex) => (
                <li key={subIndex} className="nav-submenu__item">
                  {subItem.to.startsWith('http') || subItem.to.startsWith('#') || subItem.to.startsWith('javascript:') ? (
                    <a href={subItem.to} className="nav-submenu__link">{subItem.title}</a>
                  ) : (
                    <Link to={convertHtmlToReactRouterPath(subItem.to)} className="nav-submenu__link">{subItem.title}</Link>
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
export default Navigation;
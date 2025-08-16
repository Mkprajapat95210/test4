import { Link } from 'react-router-dom';

interface FooterListsProps {
  title: string;
  items: { text: string; to: string }[];
}

const FooterLists: React.FC<FooterListsProps> = ({ title, items }) => {
  return (
    <div className="footer-widget">
      <h5 className="footer-widget__title text-white">{title}</h5>
      <ul className="footer-lists">
        {items.map((item, index) => (
          <li key={index} className="footer-lists__item">
            <Link to={item.to} className="footer-lists__link">{item.text}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLists;

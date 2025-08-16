import { Link } from 'react-router-dom';

const SocialIconList: React.FC = () => {
  return (
    <ul className="social-icon-list">
      <li className="social-icon-list__item">
        <a href="https://www.facebook.com/" className="social-icon-list__link flx-center" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
      </li>
      <li className="social-icon-list__item">
        <a href="https://www.twitter.com/" className="social-icon-list__link flx-center" target="_blank" rel="noopener noreferrer"> <i className="fab fa-twitter"></i></a>
      </li>
      <li className="social-icon-list__item">
        <a href="https://www.linkedin.com/" className="social-icon-list__link flx-center" target="_blank" rel="noopener noreferrer"> <i className="fab fa-linkedin-in"></i></a>
      </li>
      <li className="social-icon-list__item">
        <a href="https://www.pinterest.com/" className="social-icon-list__link flx-center" target="_blank" rel="noopener noreferrer"> <i className="fab fa-pinterest-p"></i></a>
      </li>
      <li className="social-icon-list__item">
        <a href="https://www.youtube.com/" className="social-icon-list__link flx-center" target="_blank" rel="noopener noreferrer"> <i className="fab fa-youtube"></i></a>
      </li>
    </ul>
  );
};

export default SocialIconList;
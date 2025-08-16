import { Link } from 'react-router-dom';

const BottomFooter: React.FC = () => {
  return (
    <div className="bottom-footer">
      <div className="container container-two">
        <div className="bottom-footer__inner flx-between gap-3">
          <p className="bottom-footer__text font-14"> Copyright &copy; 2024 DPmarket, All rights reserved.</p>
          <div className="footer-links">
            <Link to="#" className="footer-link font-14">Terms of service</Link>
            <Link to="#" className="footer-link font-14">Privacy Policy</Link>
            <Link to="/contact" className="footer-link font-14">cookies</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomFooter;
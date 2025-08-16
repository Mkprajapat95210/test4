import { Link } from 'react-router-dom';

interface HeaderRightInnerProps {
  isMobile?: boolean;
}

const HeaderRightInner: React.FC<HeaderRightInnerProps> = ({ isMobile }) => {
  const divClassName = isMobile ? "header-right__inner d-lg-none my-3 gap-1 d-flex flx-align" : "header-right__inner gap-3 flx-align d-lg-flex d-none";

  return (
    <div className={divClassName}>
      <Link to="/register" className="btn btn-main pill">
        <span className="icon-left icon">
          <img src="/assets/images/icons/user.svg" alt="" />
        </span>Create Account
      </Link>
      <div className="language-select flx-align select-has-icon">
        <img src="/assets/images/icons/globe.svg" alt="" className="globe-icon white-version" />
        <img src="/assets/images/icons/globe-white.svg" alt="" className="globe-icon dark-version" />
        <select className="select py-0 ps-2 border-0 fw-500">
          <option value="1">Eng</option>
          <option value="2">Bn</option>
          <option value="3">Eur</option>
          <option value="4">Urd</option>
        </select>
      </div>
    </div>
  );
};

export default HeaderRightInner;

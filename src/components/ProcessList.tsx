interface ProcessListProps {
  activeStep: number;
}

const ProcessList: React.FC<ProcessListProps> = ({ activeStep }) => {
  return (
    <ul className="process-list">
      <li className={`process-list__item ${activeStep >= 1 ? 'activePage' : ''}`}>
        <a href="/cart" className="process-list__link">
          <div className="icons">
            <span className="icon white"><img src="/assets/images/icons/process-white1.svg" alt="" /></span>
          </div>
          <span className="text">Shopping Cart</span>
        </a>
      </li>
      <li className={`process-list__item ${activeStep >= 2 ? 'activePage' : ''}`}>
        <a href="/cart-personal" className="process-list__link">
          <div className="icons">
            <span className="icon white"><img src="/assets/images/icons/process-white2.svg" alt="" /></span>
            <span className="icon colored"><img src="/assets/images/icons/process2.svg" alt="" /></span>
          </div>
          <span className="text">Mailing Address</span>
        </a>
      </li>
      <li className={`process-list__item ${activeStep >= 3 ? 'activePage' : ''}`}>
        <a href="/cart-payment" className="process-list__link">
          <div className="icons">
            <span className="icon white"><img src="/assets/images/icons/process-white3.svg" alt="" /></span>
            <span className="icon colored"><img src="/assets/images/icons/process3.svg" alt="" /></span>
          </div>
          <span className="text">Payment Methods</span>
        </a>
      </li>
      <li className={`process-list__item ${activeStep >= 4 ? 'activePage' : ''}`}>
        <a href="/cart-thank-you" className="process-list__link">
          <div className="icons">
            <span className="icon white"><img src="/assets/images/icons/process-white4.svg" alt="" /></span>
            <span className="icon colored"><img src="/assets/images/icons/process4.svg" alt="" /></span>
          </div>
          <span className="text">Preview Order</span>
        </a>
      </li>
    </ul>
  );
};

export default ProcessList;

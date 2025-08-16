interface PaymentSelectCardProps {
  id: string;
  name: string;
  title: string;
  description: string;
  logoSrc: string;
  checked?: boolean;
}

const PaymentSelectCard: React.FC<PaymentSelectCardProps> = ({
  id,
  name,
  title,
  description,
  logoSrc,
  checked,
}) => {
  return (
    <div className="payment-select-card mb-4">
      <div className="d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-3">
          <div className="common-check common-radio mb-0">
            <input className="form-check-input" type="radio" name={name} id={id} defaultChecked={checked} />
            <label className="form-check-label" htmlFor={id}></label>
          </div>
          <div className="">
            <h6 className="font-16 mb-0">{title}</h6>
            <p className="font-14">{description}</p>
          </div>
        </div>
        <div className="payment-select-card__logo">
          <img src={logoSrc} alt={title} />
        </div>
      </div>
    </div>
  );
};

export default PaymentSelectCard;

const BrandSection: React.FC = () => {
  return (
    <div className="brand margin-t-120">
      <div className="container container">
        <div className="brand-slider">
          {/* Note: The original HTML uses a slick-slider class here, implying a JS carousel. */}
          {/* For static conversion, we just render the items. If dynamic carousel needed, a library like react-slick would be integrated. */}
          <div className="brand-item d-flex align-items-center justify-content-center">
            <img src="/assets/images/thumbs/brand-img1.png" alt="Brand Logo 1" className="white-version" />
            <img src="/assets/images/thumbs/brand-white-img1.png" alt="Brand Logo 1" className="dark-version" />
          </div>
          <div className="brand-item d-flex align-items-center justify-content-center">
            <img src="/assets/images/thumbs/brand-img2.png" alt="Brand Logo 2" className="white-version" />
            <img src="/assets/images/thumbs/brand-white-img2.png" alt="Brand Logo 2" className="dark-version" />
          </div>
          <div className="brand-item d-flex align-items-center justify-content-center">
            <img src="/assets/images/thumbs/brand-img3.png" alt="Brand Logo 3" className="white-version" />
            <img src="/assets/images/thumbs/brand-white-img3.png" alt="Brand Logo 3" className="dark-version" />
          </div>
          <div className="brand-item d-flex align-items-center justify-content-center">
            <img src="/assets/images/thumbs/brand-img4.png" alt="Brand Logo 4" className="white-version" />
            <img src="/assets/images/thumbs/brand-white-img4.png" alt="Brand Logo 4" className="dark-version" />
          </div>
          <div className="brand-item d-flex align-items-center justify-content-center">
            <img src="/assets/images/thumbs/brand-img5.png" alt="Brand Logo 5" className="white-version" />
            <img src="/assets/images/thumbs/brand-white-img5.png" alt="Brand Logo 5" className="dark-version" />
          </div>
          <div className="brand-item d-flex align-items-center justify-content-center">
            <img src="/assets/images/thumbs/brand-img3.png" alt="Brand Logo 3" className="white-version" />
            <img src="/assets/images/thumbs/brand-white-img3.png" alt="Brand Logo 3" className="dark-version" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandSection;
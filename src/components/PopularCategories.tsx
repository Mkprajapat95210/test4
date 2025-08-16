import { Link } from 'react-router-dom';
interface PopularCategoriesProps {}
interface PopularCategoryItemProps {
    iconSrc: string;
    title: string;
    qty: string;
}
const PopularCategoryItem: React.FC<PopularCategoryItemProps> = ({ iconSrc, title, qty }) => (
    <div className="col-lg-2">
        <Link to="/all-product" className="popular-item w-100">
            <span className="popular-item__icon">
                <img src={iconSrc} alt="" />
            </span>
            <h6 className="popular-item__title font-18">{title}</h6>
            <span className="popular-item__qty text-body">{qty}</span>
        </Link>
    </div>
);
const PopularCategories: React.FC<PopularCategoriesProps> = () => {
    const categories = [
        { iconSrc: "/assets/images/icons/popular-icon1.svg", title: "WordPress", qty: "15,296" },
        { iconSrc: "/assets/images/icons/popular-icon2.svg", title: "Plugin", qty: "15,296" },
        { iconSrc: "/assets/images/icons/popular-icon3.svg", title: "HTML", qty: "15,296" },
        { iconSrc: "/assets/images/icons/popular-icon4.svg", title: "Java Script", qty: "15,296" },
        { iconSrc: "/assets/images/icons/popular-icon5.svg", title: "Mobile App", qty: "15,296" },
        { iconSrc: "/assets/images/icons/popular-icon6.svg", title: "PHP Script", qty: "15,296" },
        { iconSrc: "/assets/images/icons/popular-icon4.svg", title: "Java Script", qty: "15,296" },
    ];
    return (
        <section className="popular padding-y-120 overflow-hidden">
            <div className="container container-two">
                <div className="section-heading style-left mb-64">
                    <h5 className="section-heading__title">Popular Categories</h5>
                </div>
                <div className="popular-slider arrow-style-two row gy-4">
                    {categories.map((category, index) => (
                        <PopularCategoryItem key={index} {...category} />
                    ))}
                </div>
                <div className="popular__button text-center">
                    <Link to="/all-product" className="font-18 fw-600 text-heading hover-text-main text-decoration-underline font-heading">Explore More</Link>
                </div>
            </div>
        </section>
    );
};
export default PopularCategories;
import { Link } from 'react-router-dom';
import ProductItem from './ProductItem';

interface SellingProductsProps {}

const sellingProductData = [
    {
        thumbSrc: "/assets/images/thumbs/product-img12.png",
        title: "Title here digital products new marketplace theme",
        author: "themepix",
        price: "$56",
        prevPrice: "$65",
        sales: "1230",
        reviews: 5,
        overlayNone: true,
        salesFontClass: "font-16",
        ratingFontClass: "font-16",
        showDownloadButton: true,
    },
    {
        thumbSrc: "/assets/images/thumbs/product-img13.png",
        title: "Title here digital products new marketplace theme",
        author: "themepix",
        price: "$32",
        prevPrice: "$40",
        sales: "1230",
        reviews: 5,
        overlayNone: true,
        salesFontClass: "font-16",
        ratingFontClass: "font-16",
        showDownloadButton: true,
    },
    {
        thumbSrc: "/assets/images/thumbs/product-img14.png",
        title: "Title here digital products new marketplace theme",
        author: "themepix",
        price: "$90",
        prevPrice: "$120",
        sales: "1230",
        reviews: 5,
        overlayNone: true,
        salesFontClass: "font-16",
        ratingFontClass: "font-16",
        showDownloadButton: true,
    },
    {
        thumbSrc: "/assets/images/thumbs/product-img13.png",
        title: "Title here digital products new marketplace theme",
        author: "themepix",
        price: "$56",
        prevPrice: "$54",
        sales: "1230",
        reviews: 5,
        overlayNone: true,
        salesFontClass: "font-16",
        ratingFontClass: "font-16",
        showDownloadButton: true,
    },
];

const SellingProducts: React.FC<SellingProductsProps> = () => {
    return (
        <section className="selling-product padding-y-120 position-relative z-index-1 overflow-hidden">
            <img src="/assets/images/gradients/selling-gradient.png" alt="" className="bg--gradient" />

            <img src="/assets/images/shapes/element2.png" alt="" className="element one" />
            <img src="/assets/images/shapes/element1.png" alt="" className="element two" />

            <img src="/assets/images/shapes/curve-pattern1.png" alt="" className="position-absolute start-0 top-0 z-index--1" />
            <img src="/assets/images/shapes/curve-pattern2.png" alt="" className="position-absolute end-0 top-0 z-index--1" />
            
            <div className="container container-two">
                <div className="section-heading style-left style-white flx-between max-w-unset gap-4">
                    <div>
                        <h3 className="section-heading__title">Weekly Best selling Products</h3>
                        <p className="section-heading__desc font-18">Every month we pick some best products for you. This month's best web themes & templates have arrived, chosen by our content specialists.</p>
                    </div>
                    <Link to="/all-product" className="btn btn-main btn-lg pill fw-300">
                        View All Items
                    </Link>
                </div>
                <div className="selling-product-slider">
                    {sellingProductData.map((product, index) => (
                        <ProductItem key={index} {...product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SellingProducts;
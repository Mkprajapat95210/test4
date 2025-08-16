import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import Preloader from './components/Preloader';
import Overlay from './components/Overlay';
import SidebarOverlay from './components/SidebarOverlay';
import ScrollToTop from './components/ScrollToTop';
import BreadcrumbOne from './components/BreadcrumbOne';
import FilterTab from './components/FilterTab';
import FilterSidebar from './components/FilterSidebar';
import ProductItem from './components/ProductItem';
import Pagination from './components/Pagination';
import ResourceSection from './components/ResourceSection';
import BrandSection from './components/BrandSection';
import Footer from './components/Footer';
import BottomFooter from './components/BottomFooter';

interface IProductData {
  id: number;
  image: string;
  title: string;
  author: string;
  authorProfileLink: string;
  price: string;
  prevPrice: string;
  sales: string;
  rating: number; // 1-5 for stars
  reviewsCount: number;
  detailsLink: string;
  liveDemoLink: string;
}

const productItemsData: IProductData[] = [
  {
    id: 1,
    image: '/assets/images/thumbs/product-img1.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$120',
    prevPrice: '$259',
    sales: '1200 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 2,
    image: '/assets/images/thumbs/product-img2.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$129',
    prevPrice: '$236',
    sales: '100 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 3,
    image: '/assets/images/thumbs/product-img3.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$79',
    prevPrice: '$99',
    sales: '900 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 4,
    image: '/assets/images/thumbs/product-img4.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$59',
    prevPrice: '$129',
    sales: '1225 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 5,
    image: '/assets/images/thumbs/product-img5.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$99',
    prevPrice: '$129',
    sales: '1300 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 6,
    image: '/assets/images/thumbs/product-img6.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$129',
    prevPrice: '$256',
    sales: '200 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 7,
    image: '/assets/images/thumbs/product-img7.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$129',
    prevPrice: '$259',
    sales: '500 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 8,
    image: '/assets/images/thumbs/product-img8.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$79',
    prevPrice: '$99',
    sales: '2100 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 9,
    image: '/assets/images/thumbs/product-img9.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$79',
    prevPrice: '$99',
    sales: '2100 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 10,
    image: '/assets/images/thumbs/product-img10.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$79',
    prevPrice: '$99',
    sales: '2100 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 11,
    image: '/assets/images/thumbs/product-img11.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$79',
    prevPrice: '$99',
    sales: '2100 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 12,
    image: '/assets/images/thumbs/product-img12.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$79',
    prevPrice: '$99',
    sales: '2100 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
];

const resourceItemsData: IProductData[] = [
  {
    id: 1,
    image: '/assets/images/thumbs/product-img1.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$120',
    prevPrice: '$259',
    sales: '1200 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 2,
    image: '/assets/images/thumbs/product-img2.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$100',
    prevPrice: '$130',
    sales: '952 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 3,
    image: '/assets/images/thumbs/product-img3.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$160',
    prevPrice: '$000',
    sales: '1000 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 4,
    image: '/assets/images/thumbs/product-img4.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$250',
    prevPrice: '$300',
    sales: '320 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
  {
    id: 5,
    image: '/assets/images/thumbs/product-img5.png',
    title: 'SaaS dashboard digital products Title here',
    author: 'themepix',
    authorProfileLink: '/profile',
    price: '$65',
    prevPrice: '$85',
    sales: '1001 Sales',
    rating: 5,
    reviewsCount: 16,
    detailsLink: '/product-details',
    liveDemoLink: '/product-details',
  },
];

const AllProductPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SidebarOverlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />

      <BreadcrumbOne />

      <section className="all-product padding-y-120">
        <div className="container container-two">
          <div className="row">
            <div className="col-lg-12">
              <FilterTab />
            </div>
            <div className="col-xl-3 col-lg-4">
              <FilterSidebar />
            </div>
            <div className="col-xl-9 col-lg-8">
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane fade show active" id="pills-product" role="tabpanel" aria-labelledby="pills-product-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {productItemsData.map((product) => (
                      <div className="col-xl-4 col-sm-6" key={product.id}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestMatch" role="tabpanel" aria-labelledby="pills-bestMatch-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {productItemsData.map((product) => (
                      <div className="col-xl-4 col-sm-6" key={product.id}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestRating" role="tabpanel" aria-labelledby="pills-bestRating-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {productItemsData.map((product) => (
                      <div className="col-xl-4 col-sm-6" key={product.id}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-trending" role="tabpanel" aria-labelledby="pills-trending-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {productItemsData.map((product) => (
                      <div className="col-xl-4 col-sm-6" key={product.id}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestOffers" role="tabpanel" aria-labelledby="pills-bestOffers-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {productItemsData.map((product) => (
                      <div className="col-xl-4 col-sm-6" key={product.id}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
                <div className="tab-pane fade" id="pills-bestSelling" role="tabpanel" aria-labelledby="pills-bestSelling-tab" tabIndex={0}>
                  <div className="row gy-4 list-grid-wrapper">
                    {productItemsData.map((product) => (
                      <div className="col-xl-4 col-sm-6" key={product.id}>
                        <ProductItem {...product} />
                      </div>
                    ))}
                  </div>
                  <Pagination />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ResourceSection items={resourceItemsData} />

      <BrandSection />

      <Footer />

      <BottomFooter />
    </>
  );
};

export default AllProductPage;
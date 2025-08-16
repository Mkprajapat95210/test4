import Preloader from '../components/Preloader';
import MobileMenu from '../components/MobileMenu';
import ScrollToTop from '../components/ScrollToTop';
import Header from '../components/Header';
import BreadcrumbTwo from '../components/BreadcrumbTwo';
import ContactSection from '../components/ContactSection';
import NewsletterTwo from '../components/NewsletterTwo';
import BrandSlider from '../components/BrandSlider';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';

interface ContactPageProps {}

const ContactPage: React.FC<ContactPageProps> = () => {
  return (
    <>
      <div className="overlay" />
      <div className="side-overlay" />

      <Preloader />
      <ScrollToTop />
      <MobileMenu />
      <Header />

      <main className="main-content">
        <BreadcrumbTwo />
        <ContactSection />
        <NewsletterTwo />
        <BrandSlider />
      </main>

      <Footer />
      <BottomFooter />
    </>
  );
};

export default ContactPage;

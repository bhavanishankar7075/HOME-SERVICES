import { Helmet } from 'react-helmet';
import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import BookingForm from '../components/BookingForm';
import { services } from '../data/services';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>HomeFix Hub – Futuristic Home Solutions</title>
        <meta name="description" content="Discover next-level cleaning and plumbing services at HomeFix Hub." />
        <meta name="keywords" content="cleaning services, plumbing services, home services near me, futuristic fixes" />
      </Helmet>
      <HeroSection />
      <section className="services-section py-5">
        <div className="container">
          <h2 className="text-center mb-5">Our Services</h2>
          <div className="row justify-content-center">
            {services.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
      <section className="booking-section py-5">
        <div className="container">
          <h2 className="text-center mb-5">Book Your Fix</h2>
          <BookingForm />
        </div>
      </section>
    </>
  );
}

export default HomePage;
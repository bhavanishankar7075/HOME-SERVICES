import '../assets/styles/ServiceCard.css';

function ServiceCard({ service }) {
  return (
    <div className="col-md-6 mb-4">
      <div className="service-card">
        <div className="card-front">
          <h3>{service.type === 'cleaning' ? 'Cleaning' : 'Plumbing'}</h3>
          <p>{service.provider} - {service.location}</p>
        </div>
        <div className="card-back">
          <p>{service.description}</p>
          <button className="card-btn">Book Now</button>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;
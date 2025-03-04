import { useState } from 'react';
import '../assets/styles/BookingForm.css';

function BookingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ service: '', location: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = () => {
    alert(`Booked ${formData.service} in ${formData.location}`);
  };

  return (
    <div className="booking-form">
      <div className="progress mb-4">
        <div className="progress-bar" style={{ width: `${(step / 2) * 100}%` }}></div>
      </div>
      {step === 1 && (
        <div>
          <label className="form-label">Select Service</label>
          <select className="form-select mb-3" name="service" onChange={handleChange}>
            <option value="">Choose...</option>
            <option value="cleaning">Cleaning</option>
            <option value="plumbing">Plumbing</option>
          </select>
          <button className="form-btn" onClick={nextStep}>Next</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <label className="form-label">Location</label>
          <input
            type="text"
            className="form-control mb-3"
            name="location"
            placeholder="Enter your city"
            onChange={handleChange}
          />
          <button className="form-btn me-2" onClick={prevStep}>Back</button>
          <button className="form-btn" onClick={handleSubmit}>Submit</button>
        </div>
      )}
    </div>
  );
}

export default BookingForm;
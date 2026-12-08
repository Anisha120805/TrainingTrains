import EnquiryForm from "../components/EnquiryForm";

const Contact = () => {
  return (
    <section className="page-section">
      <div className="container">

        <div className="section-header">
          <span className="section-tag">
            Contact Us
          </span>

          <h1>
            Let's Start Your
            <span> Learning Journey</span>
          </h1>

          <p>
            Have questions about our courses,
            internships or training programs?
            Send us an enquiry and our team
            will contact you soon.
          </p>
        </div>

        <div className="contact-grid">

          <div className="contact-info">

            <div className="contact-card">
              <h3>📍 Location</h3>
              <p>
                TrainingTrains
                <br />
                Tamil Nadu, India
              </p>
            </div>

            <div className="contact-card">
              <h3>📞 Phone</h3>
              <p>
                +91 98765 43210
              </p>
            </div>

            <div className="contact-card">
              <h3>✉️ Email</h3>
              <p>
                info@trainingtrains.com
              </p>
            </div>

            <div className="contact-card">
              <h3>🕐 Working Hours</h3>
              <p>
                Monday - Saturday
                <br />
                9:00 AM - 6:00 PM
              </p>
            </div>

          </div>

          <div className="contact-form-wrapper">
            <EnquiryForm />
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
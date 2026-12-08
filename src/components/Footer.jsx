import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = ({ setPage }) => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h2>
            Training<span>Trains</span>
          </h2>

          <p>
            Professional technical training, internship
            and career development platform.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <button onClick={() => setPage("home")}>
            Home
          </button>

          <button onClick={() => setPage("courses")}>
            Courses
          </button>

          <button onClick={() => setPage("internship")}>
            Internship
          </button>

          <button onClick={() => setPage("services")}>
            Services
          </button>
        </div>

        <div>
          <h3>Contact</h3>

          <p>
            <MapPin size={16} />
            Tamil Nadu, India
          </p>

          <p>
            <Phone size={16} />
            +91 98765 43210
          </p>

          <p>
            <Mail size={16} />
            trainingtrains@gmail.com
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 TrainingTrains. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
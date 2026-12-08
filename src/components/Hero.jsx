import {
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

const Hero = ({ setPage }) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">
          Learn • Build • Grow
        </span>

        <h1>
          Build Your
          <span> Technical Future</span>
        </h1>

        <p>
          TrainingTrains helps students develop practical
          technical skills through professional training,
          internships and career-focused programs.
        </p>

        <div className="hero-buttons">
          <button
            className="primary-btn"
            onClick={() => setPage("courses")}
          >
            Explore Courses
            <ArrowRight size={18} />
          </button>

          <button
            className="secondary-btn"
            onClick={() => setPage("internship")}
          >
            <BriefcaseBusiness size={18} />
            Explore Internship
          </button>
        </div>
      </div>

      <div className="hero-card">
        <GraduationCap size={70} />

        <h3>Career Ready Skills</h3>

        <p>
          Practical learning with industry-oriented
          projects and mentor guidance.
        </p>
      </div>
    </section>
  );
};

export default Hero;
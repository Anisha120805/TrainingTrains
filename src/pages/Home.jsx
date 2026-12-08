import {
  Code2,
  Database,
  Cloud,
  Palette,
  BarChart3,
  BookOpen,
  ArrowRight,
} from "lucide-react";

import Hero from "../components/Hero";
import Stats from "../components/Stats";
import CourseCard from "../components/CourseCard";

const Home = ({ setPage }) => {
  const courses = [
    {
      icon: <Code2 />,
      name: "Full Stack Development",
      description:
        "Learn modern frontend and backend technologies.",
      features: [
        "React.js",
        "Node.js",
        "Database",
      ],
    },
    {
      icon: <BarChart3 />,
      name: "Data Science",
      description:
        "Build practical data analysis and machine learning skills.",
      features: [
        "Python",
        "Data Analysis",
        "Machine Learning",
      ],
    },
    {
      icon: <Cloud />,
      name: "Cloud Computing",
      description:
        "Understand modern cloud platforms and deployment.",
      features: [
        "Cloud Fundamentals",
        "Deployment",
        "DevOps",
      ],
    },
  ];

  return (
    <>
      <Hero setPage={setPage} />

      <Stats />

      <section className="section">
        <div className="section-heading">
          <span>POPULAR COURSES</span>
          <h2>Learn Skills That Matter</h2>
          <p>
            Industry-focused technical courses designed
            for students and aspiring professionals.
          </p>
        </div>

        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard
              key={course.name}
              {...course}
              onEnquiry={() => setPage("contact")}
            />
          ))}
        </div>

        <div className="center-btn">
          <button
            className="secondary-btn"
            onClick={() => setPage("courses")}
          >
            View All Courses
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <section className="why-section">
        <div>
          <span className="section-label">
            WHY TRAININGTRAINS?
          </span>

          <h2>
            From Learning to Career
          </h2>

          <p>
            TrainingTrains combines technical education,
            practical projects, internships and career
            guidance to help students become industry-ready.
          </p>
        </div>

        <div className="why-grid">
          <div>
            <BookOpen />
            <h3>Practical Learning</h3>
            <p>
              Learn by building real-world projects.
            </p>
          </div>

          <div>
            <Code2 />
            <h3>Modern Technology</h3>
            <p>
              Learn relevant and current technologies.
            </p>
          </div>

          <div>
            <Database />
            <h3>Industry Projects</h3>
            <p>
              Gain project experience for your portfolio.
            </p>
          </div>

          <div>
            <Palette />
            <h3>Career Guidance</h3>
            <p>
              Prepare for your next career opportunity.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Build Your Future?</h2>

        <p>
          Start learning, build projects and become
          industry-ready.
        </p>

        <button
          className="primary-btn"
          onClick={() => setPage("contact")}
        >
          Start Your Journey
          <ArrowRight size={18} />
        </button>
      </section>
    </>
  );
};

export default Home;
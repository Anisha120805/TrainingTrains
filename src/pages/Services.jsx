import {
  GraduationCap,
  Briefcase,
  Target,
  Code,
  Presentation,
  Compass,
  Building2,
  Award,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <GraduationCap />,
      title: "Industrial Training",
      text: "Industry-oriented technical training.",
    },
    {
      icon: <Briefcase />,
      title: "Internship Programs",
      text: "Practical experience through project-based internships.",
    },
    {
      icon: <Target />,
      title: "Placement Training",
      text: "Technical and aptitude preparation.",
    },
    {
      icon: <Code />,
      title: "Project Development",
      text: "Academic and real-world project support.",
    },
    {
      icon: <Presentation />,
      title: "Technical Workshops",
      text: "Hands-on workshops on modern technologies.",
    },
    {
      icon: <Compass />,
      title: "Career Guidance",
      text: "Career planning and professional guidance.",
    },
    {
      icon: <Building2 />,
      title: "Corporate Training",
      text: "Customized technical training programs.",
    },
    {
      icon: <Award />,
      title: "Certification Programs",
      text: "Skill-based certification programs.",
    },
  ];

  return (
    <section className="page-section">
      <div className="page-heading">
        <span>WHAT WE OFFER</span>

        <h1>Our Services</h1>

        <p>
          Complete technical learning and career
          development solutions.
        </p>
      </div>

      <div className="service-grid">
        {services.map((service) => (
          <div
            className="service-card"
            key={service.title}
          >
            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
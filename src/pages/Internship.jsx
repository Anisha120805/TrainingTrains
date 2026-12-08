import {
  BriefcaseBusiness,
  FolderKanban,
  UserRoundCheck,
  Award,
  Compass,
  FileBadge,
} from "lucide-react";

import EnquiryForm from "../components/EnquiryForm";

const Internship = () => {
  const features = [
    {
      icon: <BriefcaseBusiness />,
      title: "Practical Training",
      text: "Gain hands-on technical experience.",
    },
    {
      icon: <FolderKanban />,
      title: "Real-world Projects",
      text: "Build projects that strengthen your portfolio.",
    },
    {
      icon: <UserRoundCheck />,
      title: "Mentor Guidance",
      text: "Get guidance from experienced mentors.",
    },
    {
      icon: <Award />,
      title: "Certificate",
      text: "Receive internship completion certification.",
    },
    {
      icon: <Compass />,
      title: "Career Guidance",
      text: "Understand your career opportunities.",
    },
    {
      icon: <FileBadge />,
      title: "Portfolio Development",
      text: "Build a professional project portfolio.",
    },
  ];

  return (
    <section className="page-section">
      <div className="page-heading">
        <span>INTERNSHIP PROGRAM</span>

        <h1>
          Learn. Build. Experience.
        </h1>

        <p>
          Transform your technical knowledge into
          practical industry experience.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((item) => (
          <div className="feature-card" key={item.title}>
            <div className="feature-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <EnquiryForm />
    </section>
  );
};

export default Internship;
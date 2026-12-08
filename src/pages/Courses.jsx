import {
  Code2,
  BarChart3,
  Cloud,
  Database,
  Palette,
  Terminal,
} from "lucide-react";

import CourseCard from "../components/CourseCard";

const Courses = ({ setPage }) => {
  const courses = [
    {
      icon: <Code2 />,
      name: "Full Stack Development",
      description:
        "Build complete modern web applications.",
      features: [
        "HTML, CSS & JavaScript",
        "React.js",
        "Node.js",
        "Database",
      ],
    },
    {
      icon: <BarChart3 />,
      name: "Data Science",
      description:
        "Learn data analysis and machine learning.",
      features: [
        "Python",
        "Pandas",
        "Visualization",
        "Machine Learning",
      ],
    },
    {
      icon: <Cloud />,
      name: "Cloud Computing",
      description:
        "Master cloud concepts and deployment.",
      features: [
        "Cloud Fundamentals",
        "AWS Concepts",
        "Deployment",
        "DevOps",
      ],
    },
    {
      icon: <Database />,
      name: "Database Management",
      description:
        "Learn database design and management.",
      features: [
        "SQL",
        "MySQL",
        "Database Design",
        "Queries",
      ],
    },
    {
      icon: <Palette />,
      name: "UI/UX Design",
      description:
        "Design beautiful and user-friendly interfaces.",
      features: [
        "UI Design",
        "UX Principles",
        "Wireframing",
        "Prototyping",
      ],
    },
    {
      icon: <Terminal />,
      name: "Programming Fundamentals",
      description:
        "Build a strong foundation in programming.",
      features: [
        "Programming Logic",
        "C / C++",
        "Java",
        "Problem Solving",
      ],
    },
  ];

  return (
    <section className="page-section">
      <div className="page-heading">
        <span>OUR COURSES</span>
        <h1>Technical Courses</h1>
        <p>
          Learn practical skills from fundamentals to
          advanced technologies.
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
    </section>
  );
};

export default Courses;
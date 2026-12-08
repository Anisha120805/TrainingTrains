import {
  ArrowRight,
} from "lucide-react";

const CourseCard = ({
  icon,
  name,
  description,
  features,
  onEnquiry,
}) => {
  return (
    <div className="course-card">
      <div className="course-icon">
        {icon}
      </div>

      <h3>{name}</h3>

      <p>{description}</p>

      <ul>
        {features.map((feature) => (
          <li key={feature}>
            ✓ {feature}
          </li>
        ))}
      </ul>

      <button
        className="card-btn"
        onClick={onEnquiry}
      >
        Enquire Now
        <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default CourseCard;
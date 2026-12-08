const DashboardCard = ({
  title,
  value,
  icon,
}) => {
  return (
    <div className="dashboard-card">
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>

      <div className="dashboard-icon">
        {icon}
      </div>
    </div>
  );
};

export default DashboardCard;
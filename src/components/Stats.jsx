const Stats = () => {
  const stats = [
    {
      number: "5,000+",
      title: "Students Trained",
    },
    {
      number: "250+",
      title: "Industry Projects",
    },
    {
      number: "25+",
      title: "Training Programs",
    },
    {
      number: "95%",
      title: "Student Satisfaction",
    },
  ];

  return (
    <section className="stats-section">
      {stats.map((stat) => (
        <div className="stat-card" key={stat.title}>
          <h2>{stat.number}</h2>
          <p>{stat.title}</p>
        </div>
      ))}
    </section>
  );
};

export default Stats;
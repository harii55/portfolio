const SkillCard = ({ skill }) => {
  const Icon = skill.icon;
  
  return (
    <div className="card">
      <div className="skill-card-icon">
        <Icon size={24} style={{ color: 'var(--accent)' }} />
      </div>

      <h3 className="skill-card-title">{skill.category}</h3>

      <div className="card-tags">
        {skill.technologies.map((tech, i) => (
          <span key={i} className="skill-card-tech">{tech}</span>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;

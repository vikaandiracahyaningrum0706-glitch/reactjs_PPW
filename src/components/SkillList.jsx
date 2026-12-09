function SkillList({ title, skills }) {
  return (
    <div className="skill-section">
      <h2 className="skill-title">{title}</h2>
      <ul className="skill-list">
        {skills.map((skill) => (
          <li key={skill} className="skill-item">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SkillList

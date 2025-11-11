import SkillCard from './SkillCard';
import { skillsData } from '../data/mockData';

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Skills & Technologies</h2>
        </div>

        <div className="grid">
          {skillsData.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

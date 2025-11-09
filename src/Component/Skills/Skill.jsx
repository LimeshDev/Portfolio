import React from "react";
import "./Skill.css";

const Skills = () => {
  const frontendSkills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "Bootstrap", level: 75 },
    { name: "JavaScript", level: 78 },
    { name: "ReactJS", level: 80 },
  ];

  const backendSkills = [
    { name: "NodeJS", level: 75 },
    { name: "ExpressJS", level: 70 },
    { name: "MongoDB", level: 70 },
  ];

  const tools = [{ name: "GitHub", level: 60 }, { name: "VS Code", level: 90 }];

  const SkillBar = ({ name, level }) => (
    <div className="skill">
      <div className="skill-info">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <div className="progress-bar">
        <div className="progress" style={{ width: `${level}%` }}></div>
      </div>
    </div>
  );

  return (
    <section className="skills-section">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-container">
        <div className="skill-card">
          <h3>Frontend</h3>
          {frontendSkills.map((skill, i) => (
            <SkillBar key={i} {...skill} />
          ))}
        </div>
        <div className="skill-card">
          <h3>Backend</h3>
          {backendSkills.map((skill, i) => (
            <SkillBar key={i} {...skill} />
          ))}
        </div>
        <div className="skill-card">
          <h3>Tools</h3>
          {tools.map((skill, i) => (
            <SkillBar key={i} {...skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

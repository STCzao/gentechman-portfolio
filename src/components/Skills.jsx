import {
  SiMongodb, SiExpress, SiReact, SiNodedotjs,
  SiDotnet, SiPostgresql,
} from 'react-icons/si'

const categories = [
  {
    title: 'MERN Stack',
    skills: [
      { name: 'MongoDB',    icon: SiMongodb,    color: '#47A248' },
      { name: 'Express.js', icon: SiExpress,    color: '#ffffff' },
      { name: 'React',      icon: SiReact,      color: '#61DAFB' },
      { name: 'Node.js',    icon: SiNodedotjs,  color: '#339933' },
    ],
  },
  {
    title: '.NET & Backend',
    skills: [
      { name: 'C#',               icon: SiDotnet,     color: '#9B4993' },
      { name: 'ASP.NET Core',     icon: SiDotnet,     color: '#512BD4' },
      { name: 'Entity Framework', icon: SiDotnet,     color: '#512BD4' },
      { name: 'PostgreSQL',       icon: SiPostgresql, color: '#4169E1' },
      { name: 'ASP.NET Identity', icon: SiDotnet,     color: '#512BD4' },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Stack tecnológico</h2>
          <p className="section__subtitle">Las tecnologías con las que Gentechman construye y entrega</p>
        </div>

        <div className="skills__categories">
          {categories.map(({ title, skills }) => (
            <div key={title}>
              <p className="skills__cat-title">{title}</p>
              <div className="skills__grid">
                {skills.map(({ name, icon: Icon, color }) => (
                  <div key={name} className="skill-pill">
                    <Icon style={{ color, fontSize: '1.2rem', flexShrink: 0 }} />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

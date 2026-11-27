import { Link } from 'react-router-dom';
export default function About() {
 const portrait = `${import.meta.env.BASE_URL}assets/GRADUATE_PICTURE_.jpg`;
 const skills = ['HTML','CSS','C','C++','C#','Java','Dart','Flutter'];
 return <main>
  <section className="hero"><div className="container story-grid">
   <div><div className="eyebrow">01 / About</div><h1>A little more <em>context.</em></h1></div>
   <div className="portrait-stage"><div className="portrait-index">01 / PORTRAIT STUDY</div><div className="hero-orbit" aria-hidden="true"></div><div className="portrait-frame"><img src={portrait} alt="Andrei Vincent P. Padillo in graduation attire"/></div><div className="portrait-stamp">ANDREI<br/>VINCENT<br/>PADILLO</div></div>
  </div></section>
  <section className="section-pad"><div className="container story-grid">
   <div><div className="mono-label">The short version</div><h2 className="section-title">Learning by making things <em>real.</em></h2></div>
   <div><p className="section-copy">My name is Andrei Vincent P. Padillo. I live in Purok Roses, Maloro, Tangub City, and I am studying Bachelor of Science in Computer Science at Tangub City Global College.</p>
    <p className="section-copy">I am naturally more comfortable with thoughtful conversations than small talk, and I enjoy taking the time to understand how things work. In technology, that curiosity shows up as an interest in code, interface design, and the practical details that help people complete a task without friction.</p>
    <div className="fact-grid"><div className="fact"><strong>Based in</strong><span>Tangub City, Philippines</span></div><div className="fact"><strong>Studying</strong><span>BSCS at TCGC</span></div><div className="fact"><strong>Focus</strong><span>Web, mobile, and interfaces</span></div></div>
    <Link className="nav-contact" to="/contact">Contacts <span aria-hidden="true">↗</span></Link>
   </div>
  </div>
  <div className="container skills-block"><div><h3>Tools I’m growing with</h3><p>A working list, not a claim of mastery. Each one marks a place I’m putting in the hours.</p></div><div className="skill-list" aria-label="Technical skills">{skills.map(skill=><span className="skill" key={skill}>{skill}</span>)}</div></div>
  </section>
  <section className="section-pad"><div className="container work-heading"><div><div className="mono-label">A principle I keep nearby</div><h2 className="section-title">“It is not because things are difficult that we do not dare. It is because we do not dare that things are difficult.”</h2><p className="section-copy">— Lao Tzu</p></div><Link className="button-solid" to="/work">See selected work <span aria-hidden="true">↘</span></Link></div></section>
 </main>;
}
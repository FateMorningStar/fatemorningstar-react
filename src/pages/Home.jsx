import { Link } from 'react-router-dom';
const portrait = `${import.meta.env.BASE_URL}assets/GRADUATE_PICTURE_.jpg`;
export default function Home() {
  const interests = ['code','curiosity','community','craft','steady progress'];
  return <>
    <main>
      <section className="hero"><div className="container hero-grid">
        <div><div className="eyebrow">Computer science student / Tangub City</div>
          <h1>Learning to make <em>useful</em> things.</h1>
          <p className="hero-intro">I’m Andrei Vincent P. Padillo, a BSCS student building my foundation in code, interface design, and the small decisions that make software easier to use.</p>
          <div className="hero-actions"><Link className="button-solid" to="/work">See selected work <span aria-hidden="true">↘</span></Link><Link className="button-text" to="/about">A little about me <span aria-hidden="true">↓</span></Link></div>
          <div className="hero-note"><span></span> Currently studying at TCGC</div>
        </div>
        <div className="portrait-stage"><div className="portrait-index">01 / PORTRAIT STUDY</div><div className="hero-orbit" aria-hidden="true"></div><div className="portrait-frame"><img src={portrait} alt="Andrei Vincent P. Padillo in graduation attire"/></div><div className="portrait-stamp">ANDREI<br/>VINCENT P.<br/>PADILLO</div></div>
      </div></section>
      <div className="ticker" aria-label="Areas of interest"><div className="ticker-track">{[...interests,...interests].map((item,i)=><span className="ticker-item" key={`${item}-${i}`}>{item}</span>)}</div></div>
      <section className="section-pad"><div className="container story-grid">
        <div><div className="mono-label">02 / A quick introduction</div><h2 className="section-title">A student with a <em>practical</em> curiosity.</h2></div>
        <div><p className="section-copy">I am studying Bachelor of Science in Computer Science at Tangub City Global College. My interests sit where problem-solving meets people: building clear interfaces, understanding how systems work, and learning by making something real.</p>
          <p className="section-copy">I am still early in the journey, which is exactly why I value patient iteration, useful feedback, and projects that teach me something I could not learn from a tutorial alone.</p>
          <Link className="button-text" to="/about">Read the full story <span aria-hidden="true">↗</span></Link></div>
      </div></section>
    </main>
  </>;
}
export default function Contact() {
 const contacts = [
  {name:'Email',handle:'lightningfalcon456@gmail.com',href:'mailto:lightningfalcon456@gmail.com'},
  {name:'GitHub',handle:'FateMorningStar',href:'https://github.com/FateMorningStar'},
  {name:'Facebook',handle:'ANDREI VINCENT PAJARA PADILLO',href:'https://www.facebook.com/share/1CnPgm6Us3/'},
  {name:'Instagram',handle:'@idkwhatyoumeant',href:'https://www.instagram.com/idkwhatyoumeant?igsh=MTRuOG11emZtNTBsbg=='}
 ];
 return <main><section className="section-pad contact-section"><div className="container contact-grid">
  <div><div className="mono-label">03 / Contact</div><h1 className="contact-title">Let’s keep the <em>conversation</em> going.</h1><p className="contact-copy">For a project idea, a thoughtful question, or just a hello from another corner of the tech community.</p></div>
  <ul className="contact-list">{contacts.map(c=><li key={c.name}><a href={c.href} target={c.name==='Email'?undefined:'_blank'} rel={c.name==='Email'?undefined:'noopener noreferrer'}><span><span className="contact-name">{c.name}</span><span className="contact-handle">{c.handle}</span></span><span aria-hidden="true">↗</span></a></li>)}</ul>
 </div></section></main>;
}
import { useState } from 'react';
export default function Work() {
 const [active,setActive] = useState(null);
 const base = `${import.meta.env.BASE_URL}assets/`;
 const featured = [
  {file:'LostAndFoundProject~2.jpeg',alt:'Digital Lost and Found dashboard showing report counts and quick actions',label:'Dashboard'},
  {file:'LostAndFoundLogin.jpg',alt:'Digital Lost and Found login screen',label:'Login'},
  {file:'Screenshot_20260426-183008.jpg',alt:'Digital Lost and Found profile screen with recovery code',label:'Profile'}
 ];
 const highlights = [
  {file:'FB_IMG_1786146178593.jpg',alt:'Computer science students holding certificates at an event',title:'Learning with peers'},
  {file:'FB_IMG_1786146200273.jpg',alt:'Presentation slide about understanding UI and UX design',title:'UI/UX session'},
  {file:'FB_IMG_1786146425716.jpg',alt:'Students gathered together in a covered court',title:'Campus community'},
  {file:'FB_IMG_1786146437581.jpg',alt:'Digital exhibition poster for Tangub City Global College',title:'Digital exhibition'}
 ];
 const GalleryButton = ({item, className, children}) => <button className={className} type="button" onClick={()=>setActive({...item,src:base+item.file,label:item.title||item.label})}><img src={base+item.file} alt={item.alt}/>{children}</button>;
 return <main>
  <section className="section-pad"><div className="container work-heading"><div><div className="eyebrow">02 / Selected work</div><h1>Projects and <em>milestones.</em></h1></div><p>School projects, interface studies, and the moments that keep my learning connected to a real community.</p></div></section>
  <section className="section-pad work-section"><div className="container">
   <div className="project-feature"><div><div className="project-meta">Featured project / 2026</div><h2 className="project-title">Digital Lost &amp; Found</h2><p className="project-copy">A mobile-first management system for reporting, browsing, and reclaiming lost items at Tangub City Global College. I worked through the experience from sign-in to profile, focusing on readable information and straightforward next steps.</p><div className="project-tags"><span className="project-tag">Mobile UI</span><span className="project-tag">Information flow</span><span className="project-tag">School project</span></div></div>
    <div className="project-gallery">{featured.map(item=><GalleryButton key={item.file} item={item} className="gallery-btn"><span className="gallery-label">{item.label}</span></GalleryButton>)}</div>
   </div>
   <div className="highlights"><div className="highlights-heading"><h3>Along the way</h3><p>Events, conversations, and visual references that keep my learning connected to a real community.</p></div>
    <div className="highlight-grid">{highlights.map(item=><GalleryButton key={item.file} item={item} className="highlight-card"><span className="highlight-caption"><strong>{item.title}</strong><span>TCGC / Institute of Computer Studies</span></span></GalleryButton>)}</div>
   </div>
  </div></section>
  {active && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={()=>setActive(null)}><button type="button" className="lightbox-close" aria-label="Close image preview" onClick={()=>setActive(null)}>×</button><figure onClick={e=>e.stopPropagation()}><img src={active.src} alt={active.alt}/><figcaption>{active.label}</figcaption></figure></div>}
 </main>;
}
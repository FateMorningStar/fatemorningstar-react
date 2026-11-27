import { useEffect, useState } from 'react';

export default function ImageLightbox() {
  const [image, setImage] = useState(null);
  useEffect(() => {
    const handleKey = event => { if (event.key === 'Escape') setImage(null); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);
  if (!image) return null;
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={() => setImage(null)}>
    <button type="button" className="lightbox-close" aria-label="Close image preview" onClick={() => setImage(null)}>×</button>
    <figure onClick={event => event.stopPropagation()}><img src={image.src} alt={image.alt}/><figcaption>{image.label}</figcaption></figure>
  </div>;
}

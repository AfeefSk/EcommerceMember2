import { useState } from 'react';

export default function ProductImage({ src, alt }) {
  const [failedSrc, setFailedSrc] = useState(null);
  if (!src || failedSrc === src) return <span className="pm-no-image">No image</span>;
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailedSrc(src)} />;
}

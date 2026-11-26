import { useEffect, useState } from 'react';
import { FALLBACKS } from '../data/images';

// Image with automatic fallback to alternative real photographs if a URL fails.
export default function SmartImage({ src, alt, className = '', fallbackIndex = 0, ...rest }) {
  const [current, setCurrent] = useState(src);
  const [tries, setTries] = useState(0);

  useEffect(() => { setCurrent(src); setTries(0); }, [src]);

  const handleError = () => {
    if (tries < FALLBACKS.length) {
      setCurrent(FALLBACKS[(fallbackIndex + tries) % FALLBACKS.length]);
      setTries(tries + 1);
    }
  };

  return <img src={current} alt={alt} className={className} loading="lazy" onError={handleError} {...rest} />;
}

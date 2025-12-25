import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CookieBanner: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('cookies_accepted');
    if (!accepted) setShow(true);
  }, []);

  const accept = () => {
    localStorage.setItem('cookies_accepted', 'true');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-md border-t border-gold/20 p-4 z-50">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <p className="text-sm text-gray-300">
          We use cookies to enhance your experience. By continuing, you agree to our{' '}
          <a href="#" className="text-gold underline">Privacy Policy</a>.
        </p>
        <button
          onClick={accept}
          className="ml-4 px-4 py-2 bg-gold text-black rounded hover:bg-white transition"
          aria-label="Accept cookies"
        >
          Accept
        </button>
        <button
          onClick={() => setShow(false)}
          className="ml-2 p-2 text-gray-400 hover:text-white"
          aria-label="Close banner"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
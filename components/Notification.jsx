'use client';

import { useEffect, useState, useRef } from 'react';

export default function Notification({ message }) {
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    if (message) {
      setText(message);
      setVisible(true);
      if (timerRef.current) clearTimeout(timerRef.current);
    } else {
      setVisible(false);
      timerRef.current = setTimeout(() => setText(''), 350);
    }
    return () => clearTimeout(timerRef.current);
  }, [message]);

  if (!text) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '80px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: '#1a1a1b',
          color: '#ffffff',
          padding: '10px 22px',
          borderRadius: '8px',
          fontFamily: "'Vazirmatn', Tahoma, Arial, sans-serif",
          fontSize: '15px',
          fontWeight: '600',
          boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
          animation: visible ? 'notifIn 0.3s ease-out forwards' : 'notifOut 0.3s ease-in forwards',
          whiteSpace: 'nowrap',
          direction: 'rtl',
        }}
      >
        {text}
      </div>
    </div>
  );
}

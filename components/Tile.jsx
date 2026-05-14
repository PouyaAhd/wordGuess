'use client';

import { useEffect, useRef, useState } from 'react';

const STATUS_STYLES = {
  correct: { bg: '#6aaa64', border: '#6aaa64', color: '#ffffff' },
  present: { bg: '#c9b458', border: '#c9b458', color: '#ffffff' },
  absent:  { bg: '#787c7e', border: '#787c7e', color: '#ffffff' },
  tbd:     { bg: '#ffffff', border: '#888888', color: '#1a1a1b' },
  empty:   { bg: '#ffffff', border: '#d3c4ae', color: '#1a1a1b' },
};

export default function Tile({ letter, status, flipDelay = 0, isFlipping = false, isWin = false, winDelay = 0 }) {
  const [displayStatus, setDisplayStatus] = useState(
    status === 'tbd' || status === 'empty' ? status : 'empty'
  );
  const [isPopping, setIsPopping] = useState(false);
  const prevLetterRef = useRef(letter);

  // Pop animation وقتی حرف تایپ میشه
  useEffect(() => {
    if (letter && letter !== prevLetterRef.current && status === 'tbd') {
      setIsPopping(true);
      const t = setTimeout(() => setIsPopping(false), 120);
      prevLetterRef.current = letter;
      return () => clearTimeout(t);
    }
    prevLetterRef.current = letter;
  }, [letter, status]);

  // بعد از نیمه‌ی flip رنگ تغییر میکنه
  useEffect(() => {
    if (isFlipping && status !== 'tbd' && status !== 'empty') {
      const timer = setTimeout(() => {
        setDisplayStatus(status);
      }, flipDelay + 250);
      return () => clearTimeout(timer);
    } else if (!isFlipping) {
      setDisplayStatus(status);
    }
  }, [isFlipping, status, flipDelay]);

  const s = STATUS_STYLES[displayStatus] || STATUS_STYLES.empty;

  let animationStr = '';
  if (isFlipping) {
    animationStr = `flip 0.5s ease-in-out ${flipDelay}ms forwards`;
  } else if (isWin) {
    animationStr = `winDance 0.5s ease-in-out ${winDelay}ms both`;
  }

  return (
    <div
      style={{
        perspective: '250px',
        width: '100%',
        aspectRatio: '1',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: s.bg,
          border: `2.5px solid ${s.border}`,
          borderRadius: '6px',
          color: s.color,
          fontFamily: "'Vazirmatn', Tahoma, Arial, sans-serif",
          fontSize: 'clamp(18px, 5vw, 30px)',
          fontWeight: '700',
          userSelect: 'none',
          transform: isPopping ? 'scale(1.1)' : 'scale(1)',
          transition: isFlipping || isWin ? 'none' : 'transform 0.1s ease',
          animation: animationStr || undefined,
        }}
        aria-label={letter || 'خالی'}
      >
        {letter}
      </div>
    </div>
  );
}

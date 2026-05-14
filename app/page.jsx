'use client';

import Link from 'next/link';
import { useRef } from 'react';

export default function LandingPage() {
  const btnRef = useRef(null);

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#f5e6d3',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        direction: 'rtl',
        fontFamily: "'Vazirmatn', Tahoma, Arial, sans-serif",
        padding: '20px',
        overflowX: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '400px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '28px',
        }}
      >
        {/* عنوان */}
        <div style={{ textAlign: 'center', animation: 'slideInDown 0.6s ease-out both' }}>
          <div style={{ fontSize: '52px', marginBottom: '8px' }}>🇮🇷</div>
          <h1
            style={{
              fontSize: '42px',
              fontWeight: '900',
              color: '#1a1a1b',
              letterSpacing: '0.04em',
              marginBottom: '6px',
            }}
          >
            حدس کلمه
          </h1>
          <p style={{ fontSize: '14px', color: '#888', fontWeight: '500' }}>
            Word Guess
          </p>
        </div>

        {/* تایل‌های مثال */}
        <div style={{ animation: 'slideInRight 0.6s ease-out 0.2s both' }}>
          <ExampleRow
            letters={['خ', 'و', 'ر', 'ش', 'ی', 'د']}
            statuses={['correct', 'correct', 'correct', 'correct', 'correct', 'correct']}
          />
          <div style={{ height: '6px' }} />
          <ExampleRow
            letters={['پ', 'ی', 'ش', 'ر', 'ف', 'ت']}
            statuses={['absent', 'present', 'absent', 'correct', 'absent', 'absent']}
          />
          <div style={{ height: '6px' }} />
          <ExampleRow
            letters={['د', 'ا', 'س', 'ت', 'ا', 'ن']}
            statuses={['absent', 'absent', 'absent', 'absent', 'absent', 'absent']}
          />
        </div>

        {/* توضیحات */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '20px 24px',
            width: '100%',
            animation: 'slideInUp 0.6s ease-out 0.4s both',
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
          }}
        >
          <h2
            style={{
              fontSize: '15px',
              fontWeight: '700',
              color: '#1a1a1b',
              marginBottom: '14px',
              textAlign: 'center',
            }}
          >
            چطور بازی کنیم؟
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <RuleItem color="#6aaa64" text="سبز = حرف در جای درست" />
            <RuleItem color="#c9b458" text="زرد = حرف هست، جا اشتباهه" />
            <RuleItem color="#787c7e" text="خاکستری = حرف در کلمه نیست" />
          </div>
          <div
            style={{
              marginTop: '12px',
              padding: '10px',
              backgroundColor: '#f5e6d3',
              borderRadius: '10px',
              fontSize: '13px',
              color: '#666',
              textAlign: 'center',
              lineHeight: '1.6',
            }}
          >
            کلمه ۶ حرفی رو در ۶ تلاش پیدا کن! 🎯
          </div>
        </div>

        {/* دکمه شروع */}
        <div style={{ width: '100%', animation: 'slideInUp 0.6s ease-out 0.6s both' }}>
          <Link
            href="/game"
            style={{
              width: '100%',
              padding: '16px',
              backgroundColor: '#6aaa64',
              color: '#ffffff',
              borderRadius: '14px',
              fontSize: '19px',
              fontWeight: '700',
              textAlign: 'center',
              textDecoration: 'none',
              display: 'block',
              boxShadow: '0 6px 20px rgba(106,170,100,0.4)',
            }}
            className="play-btn"
          >
            شروع بازی 🎮
          </Link>
        </div>
      </div>

      <style>{`
        .play-btn {
          transition: transform 0.15s ease, background-color 0.15s ease !important;
        }
        .play-btn:hover {
          transform: translateY(-2px) !important;
          background-color: #5a9a55 !important;
        }
        .play-btn:active {
          transform: scale(0.97) !important;
        }
      `}</style>
    </main>
  );
}

function ExampleRow({ letters, statuses }) {
  const STATUS_COLORS = {
    correct: '#6aaa64',
    present: '#c9b458',
    absent: '#787c7e',
    empty: '#ffffff',
  };

  return (
    <div style={{ display: 'flex', gap: '5px', direction: 'rtl' }}>
      {letters.map((letter, i) => (
        <div
          key={i}
          style={{
            width: '46px',
            height: '46px',
            backgroundColor: STATUS_COLORS[statuses[i]] || '#ffffff',
            border: `2px solid ${STATUS_COLORS[statuses[i]] || '#d3c4ae'}`,
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontSize: '20px',
            fontWeight: '700',
            fontFamily: "'Vazirmatn', Tahoma, Arial, sans-serif",
          }}
        >
          {letter}
        </div>
      ))}
    </div>
  );
}

function RuleItem({ color, text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', direction: 'rtl' }}>
      <div
        style={{
          width: '28px',
          height: '28px',
          backgroundColor: color,
          borderRadius: '6px',
          flexShrink: 0,
        }}
      />
      <span style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>
        {text}
      </span>
    </div>
  );
}

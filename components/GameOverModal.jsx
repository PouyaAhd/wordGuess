'use client';

export default function GameOverModal({ gameStatus, targetWord, guessCount, stats, onRestart }) {
  if (gameStatus === 'playing') return null;

  const isWon = gameStatus === 'won';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 500,
        animation: 'fadeIn 0.4s ease-out',
        padding: '20px',
      }}
    >
      <div
        style={{
          backgroundColor: '#fffbf5',
          borderRadius: '20px',
          padding: '32px 28px',
          maxWidth: '360px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          animation: 'slideUp 0.4s ease-out',
          direction: 'rtl',
          fontFamily: "'Vazirmatn', Tahoma, Arial, sans-serif",
        }}
      >
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>
          {isWon ? '🎉' : '😔'}
        </div>

        <h2 style={{ fontSize: '24px', fontWeight: '900', color: '#1a1a1b', marginBottom: '8px' }}>
          {isWon ? 'آفرین!' : 'تلاش خوبی بود!'}
        </h2>

        <p style={{ color: '#555', fontSize: '15px', marginBottom: '20px', lineHeight: '1.6' }}>
          {isWon
            ? `کلمه رو در ${guessCount} تلاش پیدا کردی!`
            : `کلمه «${targetWord}» بود.`}
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '24px' }}>
          <StatCard label="استریک فعلی" value={stats.currentStreak} color="#6aaa64" />
          <StatCard label="کل بردها" value={stats.allTime} color="#c9b458" />
        </div>

        <button
          onClick={onRestart}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: '#6aaa64',
            color: '#ffffff',
            border: 'none',
            borderRadius: '12px',
            fontSize: '17px',
            fontWeight: '700',
            fontFamily: "'Vazirmatn', Tahoma, Arial, sans-serif",
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(106,170,100,0.35)',
          }}
          className="restart-btn"
        >
          بازی دوباره 🔄
        </button>
      </div>

      <style>{`
        .restart-btn { transition: transform 0.15s ease, background-color 0.15s ease; }
        .restart-btn:hover { background-color: #5a9a55 !important; transform: scale(1.02); }
        .restart-btn:active { transform: scale(0.97); }
      `}</style>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div
      style={{
        backgroundColor: '#f5e6d3',
        borderRadius: '12px',
        padding: '12px 20px',
        minWidth: '100px',
      }}
    >
      <div style={{ fontSize: '28px', fontWeight: '900', color }}>{value}</div>
      <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>{label}</div>
    </div>
  );
}

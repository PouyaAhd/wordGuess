'use client';

import { useRouter } from 'next/navigation';
import { useGame } from '@/hooks/useGame';
import WordGrid from '@/components/WordGrid';
import Keyboard from '@/components/Keyboard';
import Notification from '@/components/Notification';
import GameOverModal from '@/components/GameOverModal';

export default function GamePage() {
  const router = useRouter();
  const {
    gameState,
    displayGrid,
    notification,
    shakingRow,
    flippingRow,
    winAnimRows,
    stats,
    handleLetter,
    handleDelete,
    handleSubmit,
    startGame,
  } = useGame();

  if (!gameState) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5e6d3',
        fontFamily: "'Vazirmatn', Tahoma, Arial, sans-serif",
      }}>
        <div style={{ fontSize: '18px', color: '#666' }}>در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f5e6d3',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        direction: 'rtl',
        fontFamily: "'Vazirmatn', Tahoma, Arial, sans-serif",
        overflowX: 'hidden',
      }}
    >
      {/* نوتیفیکیشن */}
      <Notification message={notification} />

      {/* هدر */}
      <header
        style={{
          width: '100%',
          maxWidth: '480px',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '2px solid #d3c4ae',
          backgroundColor: '#f5e6d3',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        {/* دکمه بازگشت */}
        <button
          onClick={() => router.push('/')}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: '#ffffff',
            cursor: 'pointer',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
            transition: 'transform 0.15s ease',
            color: '#e91e8c',
            fontWeight: 'bold',
          }}
          aria-label="برگشت"
          onMouseEnter={e => e.target.style.transform = 'scale(1.1)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        >
          ›
        </button>

        {/* آمار */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <div
            style={{
              backgroundColor: '#3d3d3d',
              color: '#ffffff',
              borderRadius: '10px',
              padding: '6px 14px',
              textAlign: 'center',
              minWidth: '80px',
            }}
          >
            <div style={{ fontSize: '10px', opacity: 0.8 }}>استریک فعلی</div>
            <div style={{ fontSize: '18px', fontWeight: '700' }}>{stats.currentStreak}</div>
          </div>
          <div
            style={{
              backgroundColor: '#6aaa64',
              color: '#ffffff',
              borderRadius: '10px',
              padding: '6px 14px',
              textAlign: 'center',
              minWidth: '80px',
            }}
          >
            <div style={{ fontSize: '10px', opacity: 0.9 }}>کل بردها</div>
            <div style={{ fontSize: '18px', fontWeight: '700' }}>{stats.allTime}</div>
          </div>
        </div>

        {/* پرچم */}
        <div style={{ fontSize: '28px' }}>🇮🇷</div>
      </header>

      {/* عنوان */}
      <div style={{ padding: '12px 0 6px', textAlign: 'center' }}>
        <h1
          style={{
            fontSize: '22px',
            fontWeight: '900',
            color: '#1a1a1b',
            letterSpacing: '0.05em',
          }}
        >
          حدس کلمه
        </h1>
        <p style={{ fontSize: '12px', color: '#888', marginTop: '2px' }}>
          کلمه ۶ حرفی رو در ۶ تلاش پیدا کن
        </p>
      </div>

      {/* گرید */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', width: '100%', maxWidth: '380px', padding: '0 12px' }}>
        <WordGrid
          displayGrid={displayGrid}
          shakingRow={shakingRow}
          flippingRow={flippingRow}
          winAnimRows={winAnimRows}
        />
      </div>

      {/* کیبورد */}
      <div style={{ width: '100%', paddingBottom: '16px' }}>
        <Keyboard
          keyboardState={gameState.keyboardState}
          onLetter={handleLetter}
          onDelete={handleDelete}
          onSubmit={handleSubmit}
        />
      </div>

      {/* مودال پایان بازی */}
      <GameOverModal
        gameStatus={gameState.gameStatus}
        targetWord={gameState.targetWord}
        guessCount={gameState.guesses.length}
        stats={stats}
        onRestart={startGame}
      />
    </div>
  );
}

'use client';

import Tile from './Tile';
import { WORD_LENGTH, MAX_GUESSES } from '@/lib/words';

/**
 * WordGrid - گرید ۶×۶ بازی
 */
export default function WordGrid({ displayGrid, shakingRow, flippingRow, winAnimRows }) {
  if (!displayGrid) return null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        padding: '10px',
        width: '100%',
        maxWidth: '360px',
        margin: '0 auto',
      }}
      aria-label="گرید بازی"
    >
      {displayGrid.map((row, rowIdx) => {
        const isShaking = shakingRow === rowIdx;
        const isFlipping = flippingRow === rowIdx;
        const isWin = winAnimRows.includes(rowIdx);

        return (
          <div
            key={rowIdx}
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${WORD_LENGTH}, 1fr)`,
              gap: '6px',
              animation: isShaking ? 'shake 0.5s ease-in-out' : undefined,
            }}
            aria-label={`ردیف ${rowIdx + 1}`}
          >
            {row.map((cell, colIdx) => (
              <Tile
                key={colIdx}
                letter={cell.letter}
                status={cell.status}
                flipDelay={isFlipping ? colIdx * 300 : 0}
                isFlipping={isFlipping}
                isWin={isWin}
                winDelay={colIdx * 100}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

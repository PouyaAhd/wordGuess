'use client';

import { useState } from 'react';

/**
 * چیدمان کیبورد فارسی استاندارد
 */
const KEYBOARD_ROWS = [
  ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'چ'],
  ['ش', 'س', 'ی', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ک', 'گ'],
  ['DELETE', 'ظ', 'ط', 'ز', 'ر', 'ذ', 'د', 'پ', 'و', 'ENTER'],
];

// حروف اضافی که ممکنه در کلمات باشن
const EXTRA_ROW = ['آ', 'أ', 'إ', 'ئ', 'ژ', 'ة'];

/**
 * رنگ هر کلید بر اساس وضعیتش
 */
const KEY_STATUS_STYLES = {
  correct: { bg: '#6aaa64', color: '#ffffff', border: '#6aaa64' },
  present: { bg: '#c9b458', color: '#ffffff', border: '#c9b458' },
  absent: { bg: '#787c7e', color: '#ffffff', border: '#787c7e' },
  default: { bg: '#d3c4ae', color: '#1a1a1b', border: '#bbb' },
};

/**
 * یک کلید از کیبورد
 */
function Key({ label, status, onClick, wide }) {
  const [pressing, setPressing] = useState(false);
  const styles = KEY_STATUS_STYLES[status] || KEY_STATUS_STYLES.default;

  const isSpecial = label === 'DELETE' || label === 'ENTER';
  const displayLabel = label === 'DELETE' ? '⌫' : label === 'ENTER' ? 'تأیید' : label;

  return (
    <button
      onPointerDown={() => {
        setPressing(true);
        onClick(label);
      }}
      onPointerUp={() => setPressing(false)}
      onPointerLeave={() => setPressing(false)}
      style={{
        backgroundColor: styles.bg,
        color: styles.color,
        border: `1px solid ${styles.border}`,
        borderRadius: '6px',
        fontFamily: "'Vazirmatn', Tahoma, Arial, sans-serif",
        fontSize: isSpecial ? '13px' : '16px',
        fontWeight: '700',
        cursor: 'pointer',
        userSelect: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0',
        height: '58px',
        minWidth: isSpecial ? '56px' : '36px',
        flex: isSpecial ? '1.6' : '1',
        transition: 'all 0.08s ease',
        transform: pressing ? 'scale(0.92)' : 'scale(1)',
        boxShadow: pressing ? 'none' : '0 2px 4px rgba(0,0,0,0.12)',
        WebkitTapHighlightColor: 'transparent',
        outline: 'none',
      }}
      aria-label={label === 'DELETE' ? 'پاک کردن' : label === 'ENTER' ? 'تأیید' : label}
    >
      {displayLabel}
    </button>
  );
}

/**
 * کیبورد فارسی
 *
 * @param {{
 *   keyboardState: Object.<string, string>,
 *   onLetter: (letter: string) => void,
 *   onDelete: () => void,
 *   onSubmit: () => void
 * }} props
 */
export default function Keyboard({ keyboardState = {}, onLetter, onDelete, onSubmit }) {
  const [showExtra, setShowExtra] = useState(false);

  const handleKey = (key) => {
    if (key === 'DELETE') {
      onDelete();
    } else if (key === 'ENTER') {
      onSubmit();
    } else {
      onLetter(key);
    }
  };

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '480px',
        margin: '0 auto',
        padding: '0 8px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        direction: 'rtl',
      }}
    >
      {/* ردیف‌های اصلی */}
      {KEYBOARD_ROWS.map((row, rowIdx) => (
        <div
          key={rowIdx}
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '5px',
            justifyContent: 'center',
            direction: 'rtl',
          }}
        >
          {row.map((key) => (
            <Key
              key={key}
              label={key}
              status={keyboardState[key]}
              onClick={handleKey}
            />
          ))}
        </div>
      ))}

      {/* ردیف حروف اضافی */}
      <div style={{ display: 'flex', gap: '5px', justifyContent: 'center', marginTop: '2px' }}>
        {EXTRA_ROW.map((key) => (
          <Key
            key={key}
            label={key}
            status={keyboardState[key]}
            onClick={handleKey}
          />
        ))}
      </div>
    </div>
  );
}

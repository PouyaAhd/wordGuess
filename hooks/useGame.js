'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import {
  createInitialGameState,
  addLetter,
  removeLetter,
  submitGuess,
  resetGame,
  buildDisplayGrid,
  WIN_MESSAGES,
  LOSE_MESSAGE,
} from '@/lib/gameLogic';
import { getRandomWord, isValidWord, WORD_LENGTH, MAX_GUESSES } from '@/lib/words';

/**
 * Hook اصلی بازی - bridge بین logic و UI
 * همه state مدیریت بازی اینجاست
 */
export function useGame() {
  const [gameState, setGameState] = useState(null);
  const [notification, setNotification] = useState(null);
  const [shakingRow, setShakingRow] = useState(null);
  const [flippingRow, setFlippingRow] = useState(null);
  const [winAnimRows, setWinAnimRows] = useState([]);
  const [stats, setStats] = useState({ currentStreak: 0, allTime: 0 });
  const notifTimerRef = useRef(null);

  // شروع بازی
  const startGame = useCallback(() => {
    const word = getRandomWord();
    setGameState(createInitialGameState(word));
    setNotification(null);
    setShakingRow(null);
    setFlippingRow(null);
    setWinAnimRows([]);
  }, []);

  // شروع خودکار
  useEffect(() => {
    startGame();
  }, [startGame]);

  // نمایش نوتیفیکیشن
  const showNotification = useCallback((msg, duration = 2000) => {
    if (notifTimerRef.current) clearTimeout(notifTimerRef.current);
    setNotification(msg);
    notifTimerRef.current = setTimeout(() => setNotification(null), duration);
  }, []);

  // اضافه کردن حرف
  const handleLetter = useCallback((letter) => {
    if (!gameState || gameState.gameStatus !== 'playing') return;
    if (gameState.currentGuess.length >= WORD_LENGTH) return;

    setGameState(prev => addLetter(prev, letter));
  }, [gameState]);

  // حذف حرف
  const handleDelete = useCallback(() => {
    if (!gameState || gameState.gameStatus !== 'playing') return;
    setGameState(prev => removeLetter(prev));
  }, [gameState]);

  // ثبت حدس
  const handleSubmit = useCallback(() => {
    if (!gameState || gameState.gameStatus !== 'playing') return;

    // بررسی طول
    if (gameState.currentGuess.length !== WORD_LENGTH) {
      const rowIndex = gameState.guesses.length;
      setShakingRow(rowIndex);
      setTimeout(() => setShakingRow(null), 600);
      showNotification('کلمه باید ۶ حرف داشته باشه');
      return;
    }

    const guessWord = gameState.currentGuess.join('');

    // بررسی اعتبار کلمه
    if (!isValidWord(guessWord)) {
      const rowIndex = gameState.guesses.length;
      setShakingRow(rowIndex);
      setTimeout(() => setShakingRow(null), 600);
      showNotification('این کلمه در فرهنگ لغت نیست');
      return;
    }

    const rowIndex = gameState.guesses.length;
    const { newState, error } = submitGuess(gameState);

    if (error) {
      showNotification(error);
      return;
    }

    // شروع انیمیشن flip
    setFlippingRow(rowIndex);

    setGameState(newState);

    // بعد از تموم شدن flip، انیمیشن برد/باخت
    setTimeout(() => {
      setFlippingRow(null);

      if (newState.gameStatus === 'won') {
        // انیمیشن win برای ردیف برنده
        const winRow = rowIndex;
        setWinAnimRows([winRow]);
        const msg = WIN_MESSAGES[Math.min(rowIndex, WIN_MESSAGES.length - 1)];
        showNotification(msg, 3000);

        // آپدیت آمار
        setStats(prev => ({
          currentStreak: prev.currentStreak + 1,
          allTime: prev.allTime + 1,
        }));
      } else if (newState.gameStatus === 'lost') {
        showNotification(LOSE_MESSAGE(newState.targetWord), 4000);
        setStats(prev => ({
          ...prev,
          currentStreak: 0,
        }));
      }
    }, WORD_LENGTH * 300 + 100);
  }, [gameState, showNotification]);

  // هندل keyboard فیزیکی
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Backspace' || e.key === 'Delete') {
        handleDelete();
      } else if (e.key === 'Enter') {
        handleSubmit();
      }
      // حروف فیزیکی رو نادیده می‌گیریم چون کیبورد فارسی داریم
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleDelete, handleSubmit]);

  // ساخت display grid
  const displayGrid = gameState
    ? buildDisplayGrid(
        gameState.guesses,
        gameState.currentGuess,
        WORD_LENGTH,
        MAX_GUESSES
      )
    : null;

  return {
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
  };
}

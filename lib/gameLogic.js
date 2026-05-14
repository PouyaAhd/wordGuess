/**
 * منطق خالص بازی - کاملاً جدا از UI
 * این فایل هیچ وابستگی به React یا DOM نداره
 */

import { WORD_LENGTH, MAX_GUESSES } from './words';

/**
 * وضعیت هر حرف در حدس
 * @typedef {'correct' | 'present' | 'absent' | 'empty' | 'tbd'} LetterStatus
 */

/**
 * نتیجه بررسی یک حدس
 * @typedef {{ letter: string, status: LetterStatus }[]} GuessResult
 */

/**
 * وضعیت کلی بازی
 * @typedef {'playing' | 'won' | 'lost'} GameStatus
 */

/**
 * بررسی یک حدس در مقابل کلمه هدف
 * الگوریتم: اول exact match‌ها رو مشخص می‌کنه، بعد present‌ها
 *
 * @param {string} guess - کلمه حدس زده شده
 * @param {string} target - کلمه هدف
 * @returns {GuessResult}
 */
export function checkGuess(guess, target) {
  const guessArr = [...guess];
  const targetArr = [...target];
  const result = Array(guessArr.length).fill(null).map((_, i) => ({
    letter: guessArr[i],
    status: 'absent',
  }));

  // مرحله ۱: پیدا کردن حروف در جای درست (سبز)
  const remainingTarget = [...targetArr];
  const remainingIndices = [];

  for (let i = 0; i < guessArr.length; i++) {
    if (guessArr[i] === targetArr[i]) {
      result[i].status = 'correct';
      remainingTarget[i] = null; // این حرف استفاده شد
    } else {
      remainingIndices.push(i);
    }
  }

  // مرحله ۲: پیدا کردن حروف موجود در جای اشتباه (زرد)
  for (const i of remainingIndices) {
    const targetIdx = remainingTarget.indexOf(guessArr[i]);
    if (targetIdx !== -1) {
      result[i].status = 'present';
      remainingTarget[targetIdx] = null; // این حرف استفاده شد
    }
  }

  return result;
}

/**
 * آیا بازی برنده شده؟
 * @param {GuessResult} guessResult
 * @returns {boolean}
 */
export function isGuessCorrect(guessResult) {
  return guessResult.every(({ status }) => status === 'correct');
}

/**
 * محاسبه وضعیت کیبورد بر اساس تمام حدس‌ها
 * اولویت: correct > present > absent
 *
 * @param {GuessResult[]} guessResults
 * @returns {Object.<string, LetterStatus>}
 */
export function computeKeyboardState(guessResults) {
  const priority = { correct: 3, present: 2, absent: 1 };
  const keyState = {};

  for (const result of guessResults) {
    for (const { letter, status } of result) {
      if (!letter) continue;
      const current = keyState[letter];
      if (!current || (priority[status] || 0) > (priority[current] || 0)) {
        keyState[letter] = status;
      }
    }
  }

  return keyState;
}

/**
 * محاسبه وضعیت کلی بازی
 *
 * @param {GuessResult[]} guessResults
 * @param {number} maxGuesses
 * @returns {GameStatus}
 */
export function computeGameStatus(guessResults, maxGuesses = MAX_GUESSES) {
  if (guessResults.length === 0) return 'playing';

  const lastResult = guessResults[guessResults.length - 1];
  if (isGuessCorrect(lastResult)) return 'won';
  if (guessResults.length >= maxGuesses) return 'lost';

  return 'playing';
}

/**
 * ساخت حالت خالی برای grid
 *
 * @param {number} wordLength
 * @param {number} maxGuesses
 * @returns {{ letter: string, status: LetterStatus }[][]}
 */
export function createEmptyGrid(wordLength = WORD_LENGTH, maxGuesses = MAX_GUESSES) {
  return Array(maxGuesses).fill(null).map(() =>
    Array(wordLength).fill(null).map(() => ({ letter: '', status: 'empty' }))
  );
}

/**
 * ساخت حالت اولیه بازی
 *
 * @param {string} targetWord
 * @returns {object}
 */
export function createInitialGameState(targetWord) {
  return {
    targetWord,
    guesses: [],        // GuessResult[]
    currentGuess: [],   // string[] (حروف حدس جاری)
    gameStatus: 'playing',
    keyboardState: {},
  };
}

/**
 * اعمال یک حرف به حدس جاری
 *
 * @param {object} state
 * @param {string} letter
 * @returns {object}
 */
export function addLetter(state, letter) {
  if (state.gameStatus !== 'playing') return state;
  if (state.currentGuess.length >= WORD_LENGTH) return state;

  return {
    ...state,
    currentGuess: [...state.currentGuess, letter],
  };
}

/**
 * حذف آخرین حرف از حدس جاری
 *
 * @param {object} state
 * @returns {object}
 */
export function removeLetter(state) {
  if (state.gameStatus !== 'playing') return state;
  if (state.currentGuess.length === 0) return state;

  return {
    ...state,
    currentGuess: state.currentGuess.slice(0, -1),
  };
}

/**
 * ثبت حدس جاری
 *
 * @param {object} state
 * @returns {{ newState: object, error: string | null }}
 */
export function submitGuess(state) {
  if (state.gameStatus !== 'playing') {
    return { newState: state, error: 'بازی تموم شده' };
  }

  if (state.currentGuess.length !== WORD_LENGTH) {
    return { newState: state, error: 'کلمه باید ۶ حرف داشته باشه' };
  }

  const guessWord = state.currentGuess.join('');
  const guessResult = checkGuess(guessWord, state.targetWord);
  const newGuesses = [...state.guesses, guessResult];
  const newKeyboardState = computeKeyboardState(newGuesses);
  const newGameStatus = computeGameStatus(newGuesses, MAX_GUESSES);

  return {
    newState: {
      ...state,
      guesses: newGuesses,
      currentGuess: [],
      gameStatus: newGameStatus,
      keyboardState: newKeyboardState,
    },
    error: null,
  };
}

/**
 * ریست کردن بازی با کلمه جدید
 *
 * @param {string} newTarget
 * @returns {object}
 */
export function resetGame(newTarget) {
  return createInitialGameState(newTarget);
}

/**
 * تبدیل حدس‌ها به فرمت grid برای نمایش
 *
 * @param {GuessResult[]} guesses
 * @param {string[]} currentGuess
 * @param {number} wordLength
 * @param {number} maxGuesses
 * @returns {{ letter: string, status: LetterStatus }[][]}
 */
export function buildDisplayGrid(guesses, currentGuess, wordLength = WORD_LENGTH, maxGuesses = MAX_GUESSES) {
  const rows = [];

  // ردیف‌های کامل شده
  for (const guess of guesses) {
    rows.push(guess);
  }

  // ردیف جاری
  if (rows.length < maxGuesses) {
    const currentRow = Array(wordLength).fill(null).map((_, i) => ({
      letter: currentGuess[i] || '',
      status: currentGuess[i] ? 'tbd' : 'empty',
    }));
    rows.push(currentRow);
  }

  // ردیف‌های خالی باقیمانده
  while (rows.length < maxGuesses) {
    rows.push(Array(wordLength).fill({ letter: '', status: 'empty' }));
  }

  return rows;
}

/**
 * پیام‌های تبریک/شکست
 */
export const WIN_MESSAGES = [
  'خارق‌العاده! 🎉',
  'آفرین! 🌟',
  'عالیه! 💯',
  'دمت گرم! 🔥',
  'باهوش! 🧠',
  'به موقع رسیدی! 😅',
];

export const LOSE_MESSAGE = (word) => `کلمه "${word}" بود! تلاش کن دوباره 💪`;

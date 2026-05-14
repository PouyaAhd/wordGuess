import './globals.css';

export const metadata = {
  title: 'حدس کلمه | Word Guess',
  description: 'بازی حدس کلمه فارسی - کلمه ۶ حرفی رو در ۶ تلاش پیدا کن!',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen" style={{ backgroundColor: '#f5e6d3', fontFamily: "'Vazirmatn', Tahoma, Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}

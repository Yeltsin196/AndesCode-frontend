import { Space_Grotesk } from 'next/font/google';
import '../styles/globals.css';

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-display',
  display: 'swap',
});

export default function App({ Component, pageProps }) {
  return (
    <div className={display.variable} style={{ height: '100%' }}>
      <Component {...pageProps} />
    </div>
  );
}

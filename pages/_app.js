import '../styles/globals.css';
import { AuthProvider } from '../context/AuthContext';
import CookieConsent from '../components/CookieConsent';

const Analytics = () => null;

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Component {...pageProps} />
      <CookieConsent />
      <Analytics /> {/* ✅ ADD THIS */}
    </AuthProvider>
  );
}
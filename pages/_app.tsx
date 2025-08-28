// pages/_app.tsx
import type { AppProps } from 'next/app'
import { AppProvider } from '../context/AppContext'
import '../styles/globals.css'
import Header from '../components/Header'

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <AppProvider>
      <Header />
      <Component {...pageProps} />
    </AppProvider>
  )
}

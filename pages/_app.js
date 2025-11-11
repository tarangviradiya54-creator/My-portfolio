import '../styles/global.css'
import Head from 'next/head'
import Navbar from '../components/Navbar'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Tarang Viradiya Portfoliyo</title>
      </Head>
      <Navbar />
      <main className="main-content">
        <Component {...pageProps} />
      </main>
    </>
  )
}
export const metadata = {
  title: 'Home | My Portfolio',
  description: 'Welcome to my personal portfolio website',
}

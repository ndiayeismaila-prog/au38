import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'
import ScrollToTop from './components/ScrollToTop'

const Home = lazy(() => import('./pages/Home'))
const Selection = lazy(() => import('./pages/Selection'))
const Galerie = lazy(() => import('./pages/Galerie'))

function Spinner() {
  return (
    <div className="bg-blanc flex items-center justify-center min-h-screen">
      <div className="w-6 h-6 border-2 border-or/20 border-t-or rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Suspense fallback={<Spinner />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/selection" element={<Selection />} />
            <Route path="/galerie" element={<Galerie />} />
          </Routes>
        </Suspense>
        <Footer />
        <FloatingCTA />
      </BrowserRouter>
    </HelmetProvider>
  )
}

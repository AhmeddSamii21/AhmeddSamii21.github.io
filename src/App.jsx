import { HashRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <div className="app">
          <Navbar />
          <main className="app__main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <FloatingWhatsApp />
        </div>
      </HashRouter>
    </LanguageProvider>
  )
}

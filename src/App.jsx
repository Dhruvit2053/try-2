import { useState, useEffect } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Layout from './components/Layout/Layout'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'

import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'

function App() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <ThemeProvider>
      <Layout>
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </Layout>
    </ThemeProvider>
  )
}

export default App

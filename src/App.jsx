import './App.css'
import React from 'react'
import { LanguageProvider } from './context/LanguageContext.jsx'
import LanguageSwitcher from './components/languageSwitcher'
import TextDisplay from './components/textDisplay'

function App() {
  return (
    <LanguageProvider>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <LanguageSwitcher />
        <TextDisplay />
      </div>
    </LanguageProvider>
  )
}

export default App

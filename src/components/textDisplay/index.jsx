import React, { useContext } from 'react'
import LanguageContext from '../../context/LanguageContext.jsx'
import styles from './styles.module.css'
const texts = {
  en: { greeting: 'Hello! Welcome to our app.' },
  ru: { greeting: 'Привет! Добро пожаловать в наше приложение.' },
}

function TextDisplay() {
  const { language } = useContext(LanguageContext)
  return <p className={styles.p}>{texts[language].greeting}</p>
}

export default TextDisplay

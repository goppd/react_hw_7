import React, { useContext } from 'react'
import LanguageContext from '../../context/LanguageContext.jsx'
import styles from './styles.module.css'

function LanguageSwitcher() {
  const { language, toggleLanguage } = useContext(LanguageContext)

  return (
    <button className={styles.btn} onClick={toggleLanguage}>
      Switch to {language === 'en' ? 'Russian' : 'English'}
    </button>
  )
}

export default LanguageSwitcher

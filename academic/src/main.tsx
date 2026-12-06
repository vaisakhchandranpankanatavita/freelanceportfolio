import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/newsreader/latin-400.css'
import '@fontsource/newsreader/latin-500.css'
import '@fontsource/newsreader/latin-400-italic.css'
import '@fontsource/inter-tight/latin-500.css'
import '@fontsource/inter-tight/latin-600.css'
import '@fontsource/inter-tight/latin-700.css'
import '@fontsource/inter-tight/latin-800.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/inter/latin-700.css'
import './styles.css'
import App from './App'

// wait (briefly) for the web fonts so the name never swaps font after it appears
const fonts = Promise.all([
  '400 16px Inter', '500 16px Inter', '700 16px Inter', '500 16px "Inter Tight"', '600 16px "Inter Tight"', '800 16px "Inter Tight"', 'italic 400 16px Newsreader',
].map(f => document.fonts.load(f).catch(() => [])))
const cap = new Promise(r => setTimeout(r, 1500))
Promise.race([fonts, cap]).then(() => {
  createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
})

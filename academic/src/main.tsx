import { hideLoader } from './loader'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(<App />)
// After React has put the picture on the page.
requestAnimationFrame(() => requestAnimationFrame(hideLoader))

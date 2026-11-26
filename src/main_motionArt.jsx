import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/styles.css'
import MotionArt from './MotionArt'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionArt />
  </StrictMode>,
)

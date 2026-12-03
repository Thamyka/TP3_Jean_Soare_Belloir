import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/styles.css'
import Litterature from './litterature'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Litterature />
  </StrictMode>,
)


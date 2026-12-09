import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/styles.css'
import MotionArt from './MotionArt'
import { gsap } from "gsap";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionArt />
  </StrictMode>,
)


setTimeout(() => {

  const timeline = gsap.timeline({ delay: 0.5 });
  /* ANIMATION 1 */
  timeline.from(".MotionIMG", {
    scale: 0.5,
    autoAlpha: 0,
    rotation: -20,
    duration: 1,
    ease: "power2.out"
  });

}, 100);


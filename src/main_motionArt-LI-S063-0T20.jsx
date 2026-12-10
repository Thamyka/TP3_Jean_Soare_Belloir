/* TIMOTHY BELLOIR */


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/styles.css'
import MotionArt from './MotionArt'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionArt />
  </StrictMode>,
)


setTimeout(() => {

  const timeline = gsap.timeline({ delay: 0.5 });
  /* ANIMATION APPARITION IMAGES */
  timeline.from(".MotionIMG", {
    scale: 0.5,
    autoAlpha: 0,
    rotation: -20,
    duration: 1,
    ease: "power2.out"
  });




  /* ANIMATION LUNE */
  gsap.from(".MoonFace", {
    autoAlpha: 0,
    scale: 3.5,
    duration: 2,
    ease: "power2.out",
    right: 200,
    scrollTrigger: {
      trigger: ".Lune",
      horizontal: true,
      start: "right center",
      markers: false, 
    },
  });






  /* ANIMATION GODZILLA */
  gsap.from(".GodzillaKanji", {
    autoAlpha: 0,
    scale: 3.5,
    duration: 0.8,
    ease: "power2.out",
    left: 200,
    scrollTrigger: {
      trigger: ".Godzilla",
      horizontal: true,
      start: "left center",
      markers: false, 
    },
  });



    /* ANIMATION AKIRA */
  const timelineAkira = gsap.timeline({
    scrollTrigger: {
      trigger: ".Akira",
      horizontal: true,
      start: "left center",
    },
  });

  timelineAkira.from(".AkiraPerso", {
    autoAlpha: 0,
    x: -100,
    duration: 1,
    ease: "power2.out"
  });

  timelineAkira.from(".AkiraLogo", {
    autoAlpha: 0,
    scale: 1.5,
    duration: 0.8,
    ease: "power2.out"
  }, "-=0.3");



}, 100);


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

// --- Globals for theme.js ---
import $ from 'jquery' 
window.$ = window.jQuery = $

import gsap, { Power2, Expo, Power3, Power4, Linear, Back, Circ } from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ScrollToPlugin from 'gsap/ScrollToPlugin'
window.gsap = gsap
window.ScrollTrigger = ScrollTrigger
window.ScrollToPlugin = ScrollToPlugin
window.Power2 = Power2
window.Expo = Expo
window.Power3 = Power3
window.Power4 = Power4
window.Linear = Linear
window.Back = Back
window.Circ = Circ
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

import Lenis from 'lenis'
window.Lenis = Lenis

import imagesLoaded from 'imagesloaded'
window.imagesLoaded = imagesLoaded
imagesLoaded.makeJQueryPlugin($)

import Isotope from 'isotope-layout'
import 'isotope-packery'
import jQueryBridget from 'jquery-bridget'
window.Isotope = Isotope
jQueryBridget('isotope', Isotope, $)

import { Fancybox } from '@fancyapps/ui'
import '@fancyapps/ui/dist/fancybox/fancybox.css'
window.Fancybox = Fancybox

import Swiper from 'swiper/bundle'
import 'swiper/css/bundle'
window.Swiper = Swiper

import '@fortawesome/fontawesome-free/css/all.min.css'

// Import template's theme.js (it now exports window.initTheme)
import '../public/assets/js/theme.js'
// -----------------------------

createRoot(document.getElementById('root')).render(
 <BrowserRouter>
   <StrictMode>
    <App />
  </StrictMode>
</BrowserRouter>
)

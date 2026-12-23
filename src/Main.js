import { useState, useRef, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import HeroAudioPlayer from './components/HeroAudioPlayer';
import LeadCaptureForm from './components/LeadCaptureForm';
import LeadModal from './components/LeadModal';
import LiteYouTubeEmbed from './components/LiteYouTubeEmbed';
import StickyMobileBar from './components/StickyMobileBar';
import UpgradedRoiCalculator from './components/UpgradedRoiCalculator';
import PricingSection from './components/PricingSection';
import IndustrySolutions from './components/IndustrySolutions';
import LiveBotCallWidget from './components/LiveBotCallWidget';
import SuperiorityShowcase from './components/SuperiorityShowcase';
import EnterpriseImpactSection from './components/EnterpriseImpactSection';
import { Phone, Database, Play, Pause, Mail, MessageSquare, Star, Users, BarChart3, Clock, Menu, X, ClipboardCheck, DraftingCompass, FlaskConical, Rocket, Sparkles, RefreshCw, ChevronLeft, ChevronRight, ChevronDown, Linkedin, ShieldCheck, Cpu, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import audio files
import gefenUrl from './gefen_record2.mp3?url';
import gevia from './Gevia_record.mp3?url';
import law_office from './law_office.mp3?url';
import pizza from './pizza_miami.mp3?url';
import jobRecruit from './Job_Recruit.mp3?url';
import course_agent from './course_agent.mp3?url';
import politic from './politic_survey.mp3?url';
import doritgilad from './dorit_gilad.mp3?url';
import riski from './riski.mp3?url';
import mashcanta_record from './Mashcanta.mp3?url';
import cloneVoice from './clone_voice.mp3?url';
import nextgenReschedule from './nextgen_reschedule_meeting.mp3?url';
import nextgenTravel from './nextgen_travel_cruise.mp3?url';
import nextgenInsurance from './nextgen_insurance_verification.mp3?url';
//Import Images
import updatedLogo from './new_logo_white.webp?url';
import power from './power.webp';
import how_it from './how_it.webp'
import record_image from './recored_image.webp'
import other_logo from './other_logo.webp'
import qa_logo from './qa.webp'
import leaveDetailes from './leave_details.webp'
import bshvilLogo from './bshvilLogo.webp'
import dashboardPreview from './dashboardPreview.webp'
import combinedDashboard from './combined_dashboard.webp'
import aiCallInsightsImg from './assets/ai_call_insights_dashboard.webp'
import priorityLogo from './CRM-LOGOS/Priority_logo.webp';
import zapierLogo from './CRM-LOGOS/Zapier.png';
import fireberryLogo from './CRM-LOGOS/fire_berry.webp';
import googleSheetsLogo from './CRM-LOGOS/google sheets.png';
import hubspotLogo from './CRM-LOGOS/hubspot.webp';
import makeLogo from './CRM-LOGOS/make.webp';
import mondayLogo from './CRM-LOGOS/monday.webp';
import salesforceLogo from './CRM-LOGOS/salesforce.webp';

import duritLogo from './dorit_gilad_logo.webp'
import gefenLogo from './gefen_logo.webp'
import newcomLogo from './newcom_logo.webp'

import migdalLogo from './migdal.webp'
import insurtechLogo from './insurtech_logo.webp'
import scenarioDiagram from './scenario_1.webp'
import scenarioDiagram2 from './scenario_2.webp'
import scenarioDiagram3 from './scenario_3.webp'
import scenarioDiagram4 from './scenario_4.webp'

const crmLogos = [
  { id: 'monday', name: 'Monday.com', logo: mondayLogo, desc: 'ניהול משימות, לידים ופרויקטים', floatAnim: 'floatCard1 4.2s ease-in-out infinite 0s' },
  { id: 'salesforce', name: 'Salesforce', logo: salesforceLogo, desc: 'מערכת CRM ארגונית מובילה', floatAnim: 'floatCard2 4.8s ease-in-out infinite 0.6s' },
  { id: 'hubspot', name: 'HubSpot', logo: hubspotLogo, desc: 'שיווק, מכירות ושירות אוטומטי', floatAnim: 'floatCard3 3.9s ease-in-out infinite 1.2s' },
  { id: 'zapier', name: 'Zapier', logo: zapierLogo, desc: 'חיבור ואוטומציה בין אלפי אפליקציות', floatAnim: 'floatCard1 4.5s ease-in-out infinite 0.3s' },
  { id: 'make', name: 'Make', logo: makeLogo, desc: 'בניית תהליכי עבודה ואוטומציות מתקדמות', floatAnim: 'floatCard2 4.1s ease-in-out infinite 1.5s' },
  { id: 'priority', name: 'Priority', logo: priorityLogo, desc: 'ניהול עסקי עמוק וסנכרון ERP', floatAnim: 'floatCard3 4.7s ease-in-out infinite 0.8s' },
  { id: 'fireberry', name: 'Fireberry', logo: fireberryLogo, desc: 'ניהול קשרי לקוחות ותהליכי מכירה', floatAnim: 'floatCard1 4.3s ease-in-out infinite 1.8s' },
  { id: 'sheets', name: 'Google Sheets', logo: googleSheetsLogo, desc: 'סנכרון נתונים וטבלאות בזמן אמת', floatAnim: 'floatCard2 4.6s ease-in-out infinite 0.4s' },
];

// Custom styles component
const CustomStyles = () => (
  <style jsx>{`
    :root {
      --primary: #1c7895;
      --primary-dark: #0e4f66;
      --accent: #f9bb2b;
      --accent-glow: rgba(249, 187, 43, 0.15);
      --light: #fefef9;
      --bg-deep: #080C16;
      --bg-surface: rgba(12, 18, 36, 0.65);
      --bg-card: rgba(15, 22, 42, 0.55);
      --border-glass: rgba(255, 255, 255, 0.06);
      --border-glass-hover: rgba(249, 187, 43, 0.35);
      --text-secondary: #94a3b8;
      --text-body: #c8d3e6;
      --glow-blue: rgba(28, 120, 149, 0.18);
      --glow-yellow: rgba(249, 187, 43, 0.12);
      
      --emerald: #10b981;
      --emerald-glow: rgba(16, 185, 129, 0.15);
      --indigo: #6366f1;
      --indigo-glow: rgba(99, 102, 241, 0.12);
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      overflow-wrap: break-word;
      word-break: break-word;
    }
    
    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: 'IBM Plex Sans Hebrew', sans-serif;
      direction: rtl;
      background: #061028;
      min-height: 100vh;
      overflow-x: hidden;
      color: #fefef9;
      position: relative;
    }

    /* ========================================
       KEYFRAME ANIMATIONS
       ======================================== */

    @keyframes shimmer {
      0% { background-position: -100% 0; }
      100% { background-position: 200% 0; }
    }

    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.92); }
      to { opacity: 1; transform: scale(1); }
    }

    @keyframes waveAnimation {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    @keyframes waveAnimationInner {
      0%, 100% { transform: scaleY(0.5); }
      50% { transform: scaleY(1.5); }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    @keyframes pulse-green {
      0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
      70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
      100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
    }

    @keyframes slideInFromLeft {
      from { opacity: 0; transform: translateX(-80px); }
      to { opacity: 1; transform: translateX(0); }
    }

    @keyframes slideInFromRight {
      from { opacity: 0; transform: translateX(80px); }
      to { opacity: 1; transform: translateX(0); }
    }

    @keyframes logoSlide {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    @keyframes glowPulse {
      0%, 100% { opacity: 0.5; }
      50% { opacity: 1; }
    }

    @keyframes borderGlow {
      0%, 100% { border-color: rgba(249, 187, 43, 0.2); }
      50% { border-color: rgba(249, 187, 43, 0.5); }
    }

    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    /* ========================================
       FLOATING CRM LOGOS STYLES
       ======================================== */
    @keyframes floatCard1 {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-14px) rotate(1deg); }
    }

    @keyframes floatCard2 {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-18px) rotate(-1.2deg); }
    }

    @keyframes floatCard3 {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-10px) rotate(0.8deg); }
    }

    @keyframes crmMarquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    .crm-section-container {
      position: relative;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px 20px 40px 20px;
    }

    .crm-ambient-glow {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 80%;
      height: 350px;
      background: radial-gradient(circle, rgba(28, 120, 149, 0.18) 0%, rgba(249, 187, 43, 0.08) 45%, transparent 70%);
      filter: blur(60px);
      pointer-events: none;
      z-index: 0;
    }

    .crm-floating-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      margin-top: 40px;
    }

    @media (max-width: 1024px) {
      .crm-floating-grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
      }
    }

    @media (max-width: 768px) {
      .crm-floating-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }
    }

    @media (max-width: 480px) {
      .crm-floating-grid {
        grid-template-columns: repeat(1, 1fr);
        gap: 16px;
      }
    }

    .crm-card-wrapper {
      perspective: 1000px;
    }

    .crm-floating-card {
      background: rgba(15, 22, 42, 0.65);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 20px;
      padding: 24px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      position: relative;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease, background 0.4s ease;
      cursor: pointer;
      height: 100%;
    }

    .crm-floating-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 15%;
      right: 15%;
      height: 2px;
      background: linear-gradient(90deg, transparent, #1c7895, #f9bb2b, transparent);
      opacity: 0;
      transition: opacity 0.4s ease;
      border-radius: 2px;
    }

    .crm-floating-card:hover {
      transform: translateY(-16px) scale(1.06) !important;
      border-color: rgba(249, 187, 43, 0.45);
      box-shadow: 0 22px 45px rgba(0, 0, 0, 0.5), 0 0 35px rgba(249, 187, 43, 0.25);
      background: rgba(22, 34, 60, 0.85);
      z-index: 10;
    }

    .crm-floating-card:hover::before {
      opacity: 1;
    }

    .crm-logo-img-wrapper {
      width: 100%;
      height: 80px;
      background: #ffffff;
      border-radius: 14px;
      padding: 12px 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16px;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .crm-floating-card:hover .crm-logo-img-wrapper {
      transform: scale(1.05);
      box-shadow: 0 8px 25px rgba(249, 187, 43, 0.3);
    }

    .crm-logo-img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }

    .crm-logo-title {
      font-size: 1.15rem;
      font-weight: 700;
      color: #fefef9;
      margin-bottom: 6px;
      letter-spacing: -0.3px;
    }

    .crm-logo-desc {
      font-size: 0.88rem;
      color: #94a3b8;
      line-height: 1.4;
    }

    .crm-marquee-wrapper {
      margin-top: 50px;
      overflow: hidden;
      white-space: nowrap;
      position: relative;
      mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
      -webkit-mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
      padding: 10px 0;
    }

    .crm-marquee-track {
      display: inline-flex;
      gap: 24px;
      animation: crmMarquee 25s linear infinite;
    }

    .crm-marquee-track:hover {
      animation-play-state: paused;
    }

    .crm-marquee-badge {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 8px 20px;
      border-radius: 50px;
      backdrop-filter: blur(8px);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    }

    .crm-marquee-badge-img {
      width: 22px;
      height: 22px;
      object-fit: contain;
    }

    .crm-marquee-badge-text {
      color: #cbd5e1;
      font-size: 0.95rem;
      font-weight: 600;
    }

    /* ========================================
       SCROLL-TRIGGERED ANIMATION SYSTEM
       ======================================== */
    .scroll-reveal {
      opacity: 0;
      transform: translateY(50px) rotateX(8deg);
      perspective: 1000px;
      transform-style: preserve-3d;
      transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .scroll-reveal.visible {
      opacity: 1;
      transform: translateY(0) rotateX(0deg);
    }

    .scroll-reveal-scale {
      opacity: 0;
      transform: scale(0.92) translateZ(-30px) rotateX(6deg);
      perspective: 1000px;
      transform-style: preserve-3d;
      transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .scroll-reveal-scale.visible {
      opacity: 1;
      transform: scale(1) translateZ(0) rotateX(0deg);
    }

    /* ========================================
       SHIMMER BUTTON
       ======================================== */
    .btn-shimmer {
      background: linear-gradient(110deg, #f9bb2b 8%, #ffe082 18%, #f9bb2b 33%) !important;
      background-size: 200% 100% !important;
      color: #030712 !important;
      border: none !important;
      animation: 3s shimmer linear infinite;
    }

    /* ========================================
       GLASSMORPHISM CARD (PREMIUM)
       ======================================== */
    .glass-card {
      background: var(--bg-card);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid var(--border-glass);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.04);
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .glass-card:hover {
      border-color: var(--border-glass-hover);
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 30px var(--accent-glow), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      transform: translateY(-6px) scale(1.02);
    }

    /* ========================================
       NAVBAR (PREMIUM GLASSMORPHISM)
       ======================================== */
    .main-header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      padding: 16px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 1000;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      direction: ltr;
      border-bottom: 1px solid transparent;
    }

    .main-header.scrolled {
      background: rgba(8, 12, 22, 0.88);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.4);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      padding: 10px 40px;
    }
    
    .header-logo {
      height: 50px;
      transition: transform 0.3s ease;
    }
    .header-logo:hover {
      transform: scale(1.05);
    }

    .nav-links {
      display: flex;
      gap: 28px;
      list-style: none;
      direction: rtl;
    }

    .nav-links a {
      color: rgba(254, 254, 249, 0.7);
      text-decoration: none;
      font-weight: 600;
      font-size: 1rem;
      position: relative;
      transition: color 0.3s ease;
      letter-spacing: -0.01em;
    }

    .nav-links a::after {
      content: '';
      position: absolute;
      width: 0;
      height: 2px;
      bottom: -5px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(90deg, #f9bb2b, #ffd54f);
      transition: width 0.3s ease;
      border-radius: 2px;
    }

    .nav-links a:hover {
      color: #fefef9;
    }
    
    .nav-links a:hover::after {
      width: 100%;
    }

    .nav-dropdown {
      position: relative;
    }

    .nav-dropdown-menu {
      display: none;
      position: absolute;
      top: calc(100% + 5px);
      right: 0;
      background: rgba(12, 18, 36, 0.96);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(249, 187, 43, 0.35);
      border-radius: 14px;
      padding: 10px 0;
      min-width: 250px;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(249, 187, 43, 0.15);
      z-index: 1002;
      list-style: none;
      flex-direction: column;
      gap: 2px;
      margin: 0;
    }

    .nav-dropdown:hover .nav-dropdown-menu,
    .nav-dropdown:focus-within .nav-dropdown-menu {
      display: flex;
    }

    .nav-dropdown-menu li a {
      display: block;
      padding: 10px 18px;
      color: #cbd5e1;
      font-size: 0.92rem;
      white-space: nowrap;
      transition: all 0.2s ease;
    }

    .nav-dropdown-menu li a::after {
      display: none;
    }

    .nav-dropdown-menu li a:hover {
      background: rgba(249, 187, 43, 0.12);
      color: #f9bb2b;
      padding-right: 24px;
    }

    .menu-toggle {
      display: none;
      color: #fefef9;
      background: none;
      border: none;
      cursor: pointer;
    }

    /* ========================================
       HERO SECTION (PREMIUM + GLOWS)
       ======================================== */
    .hero-section {
      color: #fefef9;
      padding: 160px 20px 100px;
      text-align: center;
      position: relative;
      overflow: hidden;
    }

    /* Ambient radial glow behind hero */
    .hero-section::before {
      content: '';
      position: absolute;
      top: -20%;
      left: 50%;
      transform: translateX(-50%);
      width: 900px;
      height: 900px;
      background: radial-gradient(circle, rgba(28, 120, 149, 0.2) 0%, rgba(249, 187, 43, 0.06) 40%, transparent 70%);
      z-index: 0;
      pointer-events: none;
      animation: glowPulse 6s ease-in-out infinite;
    }

    /* Second smaller glow */
    .hero-section::after {
      content: '';
      position: absolute;
      bottom: -10%;
      right: 10%;
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, rgba(249, 187, 43, 0.1) 0%, transparent 60%);
      z-index: 0;
      pointer-events: none;
    }
    
    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 60px;
      align-items: center;
      text-align: right;
    }

    .hero-text-content {
      opacity: 0;
      animation: slideInFromRight 1s ease-out 0.3s forwards;
    }

    /* Hero Pill Badge */
    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 20px;
      background: rgba(249, 187, 43, 0.1);
      border: 1px solid rgba(249, 187, 43, 0.25);
      border-radius: 50px;
      font-size: 0.9rem;
      font-weight: 600;
      color: #f9bb2b;
      margin-bottom: 24px;
      backdrop-filter: blur(10px);
      animation: borderGlow 3s ease-in-out infinite;
    }

    .hero-mascot {
      opacity: 0;
      animation: slideInFromLeft 1s ease-out 0.5s forwards;
      justify-self: center;
      position: relative;
    }
    
    .hero-mascot::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 350px;
        height: 350px;
        background: radial-gradient(circle, rgba(249, 187, 43, 0.3) 0%, rgba(28, 120, 149, 0.1) 50%, transparent 70%);
        z-index: -1;
        animation: pulse 4s infinite ease-in-out;
    }

    .mascot-image {
      max-width: 320px;
      height: auto;
      animation: float 5s ease-in-out infinite;
      filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5));
    }

    .mascot-image:hover {
      animation: float 3s ease-in-out infinite, pulse 2s ease-in-out infinite;
    }

    .logo-image {
      max-height: 180px;
      margin-bottom: 4px;
      animation-delay: 0.2s !important;
    }
    
    .main-title {
      font-size: clamp(3rem, 8vw, 4.5rem);
      font-weight: 800;
      margin-bottom: 24px;
      background: linear-gradient(135deg, #fefef9 30%, #f9bb2b 100%); 
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1.1;
      letter-spacing: -0.02em;
    }
    
    .subtitle {
      font-size: clamp(1.15rem, 3.5vw, 1.35rem);
      margin-bottom: 35px;
      max-width: 700px;
      line-height: 1.7;
      color: var(--text-body);
    }

    .hero-buttons-container {
      display: flex;
      gap: 16px;
      margin-top: 40px;
      justify-content: flex-start;
      flex-wrap: wrap;
    }
    @media (min-width: 768px) {
      .hero-buttons-container {
        flex-direction: row; 
        justify-content: flex-start;
      }
    }
    
    /* ========================================
       CTA BUTTONS (PREMIUM)
       ======================================== */
    .cta-button, .cta-button-secondary {
      padding: 14px 28px;
      border-radius: 14px;
      font-weight: 700;
      font-size: 1.05rem;
      border: none;
      cursor: pointer;
      transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
    }
    
    .cta-button {
      background: rgba(9, 14, 24, 0.85);
      color: #fefef9;
      border: 1.5px solid rgba(28, 120, 149, 0.6);
      box-shadow: 0 4px 15px rgba(28, 120, 149, 0.25), 0 0 20px rgba(99, 102, 241, 0.12);
    }

    .cta-button:hover {
      background: rgba(28, 120, 149, 0.15);
      border-color: #f9bb2b;
      box-shadow: 0 10px 30px rgba(249, 187, 43, 0.3), 0 0 25px rgba(28, 120, 149, 0.25);
      transform: translateY(-3px) scale(1.02);
    }

    .cta-button-secondary {
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(10px);
      color: #fefef9;
      border: 1px solid rgba(249, 187, 43, 0.3);
    }

    .cta-button-secondary:hover {
      background: rgba(249, 187, 43, 0.15);
      border-color: #f9bb2b;
      transform: translateY(-3px);
      box-shadow: 0 10px 30px var(--accent-glow);
    }

    /* ========================================
       SECTIONS
       ======================================== */
    .section {
      padding: 120px 20px;
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
    }

    .section-full-width {
      padding: 120px 0;
      width: 100%;
      position: relative;
    }

    .section-full-width .section-content {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Section glow dividers */
    .section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 60%;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(28, 120, 149, 0.3), rgba(249, 187, 43, 0.2), rgba(28, 120, 149, 0.3), transparent);
    }
    
    .section-title {
      font-size: clamp(2.2rem, 5vw, 3.2rem);
      font-weight: 800;
      text-align: center;
      margin-bottom: 20px;
      color: #fefef9;
      line-height: 1.15;
      letter-spacing: -0.02em;
    }

    .section-subtitle {
      text-align: center;
      font-size: 1.15rem;
      color: var(--text-body);
      max-width: 650px;
      margin: 0 auto 50px;
      line-height: 1.6;
    }
    
    /* ========================================
       FEATURE CARDS
       ======================================== */
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
      gap: 24px;
      margin-bottom: 60px;
    }
    
    .feature-card {
      padding: 40px 32px;
      border-radius: 20px;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    .feature-card:hover {
      transform: translateY(-6px) scale(1.02); 
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5), 0 0 30px var(--accent-glow);
      border-color: var(--border-glass-hover);
    }
    
    .feature-icon {
      width: 64px;
      height: 64px;
      background: linear-gradient(135deg, #f9bb2b, #ffd54f);
      color: var(--bg-deep);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 24px;
      transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      box-shadow: 0 8px 20px rgba(249, 187, 43, 0.25);
    }

    .feature-card:hover .feature-icon {
      transform: rotate(-10deg) scale(1.1); 
    }
    
    .service-icon-hover {
      transition: transform 0.3s;
    }
    .service-icon-hover:hover {
      transform: rotate(-15deg) scale(1.1);
    }

    .feature-title {
      font-size: 1.4rem;
      font-weight: 700;
      margin-bottom: 14px;
      color: #fefef9;
    }
    
    .feature-description {
      color: var(--text-body);
      line-height: 1.7;
      font-size: 1.05rem;
    }

    /* ========================================
       WHATSAPP FLOAT
       ======================================== */
    .whatsapp-float {
      bottom: 25px;
      right: 25px;
      background-color: #25d366;
      border-radius: 50%;
      padding: 14px;
      z-index: 9999;
      box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
      transition: transform 0.3s ease;
      animation: whatsappPulse 2s infinite;
    }
    @keyframes whatsappPulse {
      0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7); }
      70% { box-shadow: 0 0 0 15px rgba(37, 211, 102, 0); }
      100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
    }
    .whatsapp-float:hover {
      transform: scale(1.1) rotate(10deg);
    }

    .whatsapp-icon {
      width: 35px;
      height: 35px;
      display: block;
    }

    /* ========================================
       PRICING CARDS (PREMIUM)
       ======================================== */
    .pricing-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
      gap: 24px;
      margin-bottom: 60px;
      align-items: stretch;
    }

    .leave-details-img {
      width: 300px;
      height: 300px;
      object-fit: contain;
      display: block;
      margin: 0 auto;
    }
    @media (max-width: 600px) {
      .leave-details-img {
        width: 90vw;
        max-width: 220px;
        height: auto;
      }
    }
    
    .pricing-card {
      background: var(--bg-card);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-radius: 24px;
      padding: 48px 40px;
      position: relative;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      border: 1px solid var(--border-glass);
      text-align: right;
      display: flex;
      flex-direction: column;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    }
    
    .pricing-card.featured {
      border: 2px solid rgba(249, 187, 43, 0.4);
      transform: scale(1.03); 
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px var(--accent-glow);
      z-index: 10;
      background: linear-gradient(160deg, rgba(15, 22, 42, 0.8), rgba(249, 187, 43, 0.03));
    }
    
    .pricing-card.featured::before {
      content: 'הכי משתלם 🏆';
      position: absolute;
      top: -16px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #f9bb2b, #ffd54f);
      color: var(--bg-deep);
      padding: 8px 24px;
      border-radius: 50px;
      font-size: 0.95rem;
      font-weight: 800;
      box-shadow: 0 8px 20px rgba(249, 187, 43, 0.3);
      white-space: nowrap;
    }
    .pricing-card.featured:hover { 
      transform: translateY(-5px) scale(1.05); 
    }
    
    .pricing-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.4), 0 0 30px var(--accent-glow);
      border-color: var(--border-glass-hover);
    }
    
    .pricing-title {
      font-size: 1.7rem;
      font-weight: 800;
      margin-bottom: 20px;
      color: #f9bb2b;
    }
    
    .pricing-price {
      font-size: 3.2rem;
      font-weight: 900;
      color: #fefef9;
      margin-bottom: 30px;
      position: relative;
      line-height: 1;
    }
    
    .pricing-features, .pricing-sub-features {
      list-style: none;
      padding: 0;
      margin-bottom: 25px;
    }
    
    .pricing-features li, .pricing-sub-features li {
      padding: 12px 0;
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--text-body);
      font-size: 1.02rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    .pricing-features li:last-child { border-bottom: none; }
    
    .pricing-section-title {
      font-size: 1.15rem;
      font-weight: 700;
      color: #f9bb2b;
      margin-top: 30px;
      margin-bottom: 15px;
    }

    .pricing-suitable-for {
      color: var(--text-body);
      margin-bottom: 20px;
      font-size: 1rem;
      line-height: 1.5;
      background: rgba(255, 255, 255, 0.03);
      padding: 15px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    .pricing-card .cta-button {
        margin-top: auto;
        padding: 16px 28px;
        font-size: 1.15rem;
        justify-content: center;
        width: 100%;
        border-radius: 14px;
    }

    /* ========================================
       RECORDING CARDS
       ======================================== */
    .recordings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
      gap: 24px;
      margin-bottom: 60px;
    }

    .recording-card {
      background: var(--bg-card);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-radius: 20px;
      padding: 32px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      border: 1px solid var(--border-glass);
    }
    
    .recording-card:hover {
      transform: translateY(-6px) scale(1.01);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4), 0 0 25px var(--accent-glow);
      border-color: var(--border-glass-hover);
    }
    
    .recording-card.featured-recording-card {
      grid-column: 1 / -1;
      border: 1.5px solid rgba(249, 187, 43, 0.55);
      background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.98) 100%);
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45), 0 0 35px rgba(249, 187, 43, 0.15);
      position: relative;
    }

    .recording-card.featured-recording-card:hover {
      border-color: rgba(249, 187, 43, 0.95);
      box-shadow: 0 22px 55px rgba(0, 0, 0, 0.55), 0 0 45px rgba(249, 187, 43, 0.3);
      transform: translateY(-6px) scale(1.005);
    }

    .recording-featured-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: linear-gradient(135deg, #f9bb2b 0%, #ff9800 100%);
      color: #0f172a;
      font-size: 0.82rem;
      font-weight: 800;
      padding: 6px 16px;
      border-radius: 20px;
      margin-bottom: 14px;
      box-shadow: 0 4px 15px rgba(249, 187, 43, 0.35);
      letter-spacing: 0.3px;
    }

    .recording-tags-container {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 14px;
      margin-bottom: 6px;
    }

    .recording-tag-chip {
      background: rgba(249, 187, 43, 0.1);
      border: 1px solid rgba(249, 187, 43, 0.3);
      color: #fcd34d;
      font-size: 0.8rem;
      padding: 4px 12px;
      border-radius: 14px;
      font-weight: 600;
    }
    
    .recording-title {
      font-size: 1.2rem;
      font-weight: 700;
      margin-bottom: 12px;
      color: #f9bb2b;
    }
    
    .recording-description {
      color: var(--text-body);
      font-size: 0.95rem;
      margin-bottom: 20px;
      line-height: 1.6;
    }
    
    .audio-player-container {
      display: flex;
      align-items: center;
      gap: 15px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 14px;
      padding: 16px;
      margin-top: 20px;
    }
    
    .play-button {
      background: linear-gradient(135deg, #f9bb2b, #ffd54f);
      border: none;
      width: 45px;
      height: 45px;
      border-radius: 50%;
      color: var(--bg-deep);
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 4px 15px rgba(249, 187, 43, 0.3);
    }
    
    .play-button:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 20px rgba(249, 187, 43, 0.45);
    }
    
    .audio-controls {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .audio-progress-container {
      position: relative;
      height: 7px;
      background: rgba(255, 255, 255, 0.12);
      border-radius: 10px;
      cursor: pointer;
      overflow: hidden;
      transition: background 0.2s ease;
    }

    .audio-progress-container:hover {
      background: rgba(255, 255, 255, 0.22);
    }
    
    .audio-progress-bar {
      height: 100%;
      background: linear-gradient(90deg, #1c7895, #2196f3);
      border-radius: 10px;
      transition: width 0.1s linear;
    }
    
    .audio-time-info {
      display: flex;
      justify-content: space-between;
      font-size: 0.8rem;
      color: var(--text-secondary);
      font-weight: 500;
    }
    
    .audio-wave-visualization {
      display: flex;
      align-items: center;
      gap: 1px;
      height: 25px;
      flex: 1;
      cursor: pointer;
    }
    
    .wave-bar {
      width: 4px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 4px;
      transition: all 0.2s ease;
    }
    
    .wave-bar.active {
      background: #f9bb2b;
    }
    
    /* ========================================
       CONTACT FORM (DARK INPUTS)
       ======================================== */
    .contact-form-container {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 60px;
        align-items: center;
        max-width: 1200px;
        margin: 0 auto;
    }

    .contact-form {
      background: var(--bg-card);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid var(--border-glass);
      border-radius: 24px;
      padding: 50px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.4);
    }
    
    .form-group {
      margin-bottom: 22px;
    }
    
    .form-label {
      display: block;
      margin-bottom: 8px;
      font-weight: 700;
      color: rgba(254, 254, 249, 0.85);
      font-size: 0.95rem;
    }
    
    .form-input {
      width: 100%;
      padding: 14px 18px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 12px;
      font-size: 1rem;
      transition: all 0.3s ease;
      font-family: 'IBM Plex Sans Hebrew', sans-serif;
      background: rgba(255, 255, 255, 0.04);
      color: #fefef9;
    }

    .form-input::placeholder {
      color: rgba(255, 255, 255, 0.25);
    }
    
    .form-input:focus {
      border-color: rgba(249, 187, 43, 0.5);
      background: rgba(255, 255, 255, 0.06);
      outline: none;
      box-shadow: 0 0 0 3px rgba(249, 187, 43, 0.1), 0 0 20px rgba(249, 187, 43, 0.08);
    }
    
    .form-textarea {
      min-height: 120px;
      resize: vertical;
    }
    
    .submit-button {
      padding: 14px 28px;
      border-radius: 12px;
      background: rgba(9, 14, 24, 0.85);
      border: 1.5px solid rgba(249, 187, 43, 0.6);
      color: #fefef9;
      font-size: 1.1rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      width: 100%;
      box-shadow: 0 4px 15px rgba(249, 187, 43, 0.15);
    }
    
    .submit-button:hover {
      background: rgba(249, 187, 43, 0.15);
      border-color: #f9bb2b;
      transform: translateY(-3px); 
      box-shadow: 0 12px 30px rgba(249, 187, 43, 0.4);
    }
    
    /* ========================================
       KEYWORDS SECTION
       ======================================== */
    .keywords-section {
      background: var(--bg-card);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-radius: 24px;
      padding: 60px;
      text-align: center;
      margin-bottom: 60px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
      border: 1px solid var(--border-glass);
    }
    
    .keywords-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: center;
      margin-top: 35px;
    }
    
    .keyword-tag {
      background: rgba(255, 255, 255, 0.06);
      color: var(--text-body);
      padding: 10px 20px;
      border-radius: 50px;
      font-size: 0.95rem;
      font-weight: 600;
      transition: all 0.3s ease;
      border: 1px solid rgba(255, 255, 255, 0.06);
    }

    .keyword-tag:hover {
      transform: translateY(-3px); 
      background: rgba(249, 187, 43, 0.1);
      border-color: rgba(249, 187, 43, 0.3);
      color: #f9bb2b;
      box-shadow: 0 5px 20px rgba(249, 187, 43, 0.1);
    }

    .footer-logo {
      height: 70px;
      margin-bottom: 25px;
    }

    /* ========================================
       WHO IS IT FOR / HOW IT WORKS
       ======================================== */
    .who-is-it-for-section {
        background-color: transparent;
        text-align: center;
    }

    .who-is-it-for-section .content-wrapper {
        max-width: 900px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 25px;
    }

    .who-is-it-for-section .section-icon {
        width: 80px;
        height: 80px;
        color: #f9bb2b;
    }

    .who-is-it-for-section .description {
        font-size: 1.35rem;
        line-height: 1.7;
        color: var(--text-body);
        font-weight: 500;
    }

    .how-it-works-section {
        background-color: transparent;
    }
    
    .how-it-works-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr); 
        gap: 24px;
        max-width: 1000px;
        margin: 0 auto;
    }

    .how-it-works-card {
        background: var(--bg-card);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        padding: 45px 35px;
        border-radius: 20px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        border: 1px solid var(--border-glass);
    }

    .how-it-works-card:hover {
        transform: translateY(-6px) scale(1.02);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4), 0 0 25px var(--accent-glow);
        border-color: var(--border-glass-hover);
    }
    
    .how-it-works-icon-wrapper {
        position: relative;
        display: inline-block;
        margin-bottom: 25px;
    }

    .how-it-works-icon {
        width: 72px;
        height: 72px;
        padding: 18px;
        background: linear-gradient(135deg, #f9bb2b, #ffd54f);
        color: var(--bg-deep);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 25px rgba(249, 187, 43, 0.25);
    }

    .how-it-works-step-number {
        position: absolute;
        top: -5px;
        right: -5px;
        background: linear-gradient(135deg, #1c7895, #2196f3);
        color: #fefef9;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 1rem;
        border: 2px solid var(--bg-deep);
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
    }

    .how-it-works-title {
        font-size: 1.4rem;
        font-weight: 700;
        color: #fefef9;
        margin-bottom: 15px;
    }

    .how-it-works-description {
        font-size: 1.05rem;
        color: var(--text-body);
        line-height: 1.7;
    }

    /* ========================================
       FAQ SECTION
       ======================================== */
    .faq-section {
      background-color: transparent;
    }
    .faq-container {
      max-width: 900px;
      margin: 0 auto;
    }
    .highlight {
      font-weight: 800;
      color: #f9bb2b;
    }

    .MuiAccordion-root {
      margin-bottom: 12px !important;
      border-radius: 16px !important;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2) !important;
      direction: rtl;
      background: var(--bg-card) !important;
      backdrop-filter: blur(16px) !important;
      border: 1px solid var(--border-glass) !important;
      transition: all 0.3s ease !important;
    }
    .MuiAccordion-root:hover {
      border-color: rgba(249, 187, 43, 0.2) !important;
    }
    .MuiAccordion-root:before {
        display: none !important;
    }

    .MuiAccordionSummary-root {
      padding: 16px 24px !important;
      background-color: transparent !important;
      border-radius: 16px !important;
    }
    
    .MuiAccordion-root.Mui-expanded .MuiAccordionSummary-root {
      border-bottom-left-radius: 0 !important;
      border-bottom-right-radius: 0 !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    .MuiAccordionSummary-content {
      font-family: 'IBM Plex Sans Hebrew', sans-serif !important;
      font-size: 1.15rem !important;
      font-weight: 700 !important;
      color: #fefef9 !important;
    }

    .MuiAccordionDetails-root {
      padding: 24px !important;
      font-family: 'IBM Plex Sans Hebrew', sans-serif !important;
      font-size: 1.05rem !important;
      line-height: 1.7 !important;
      color: var(--text-body) !important;
      opacity: 1;
      text-align: right;
    }

    .MuiSvgIcon-root {
      color: #f9bb2b !important;
      font-size: 1.8rem !important;
    }

    /* ========================================
       FOOTER (DEEP DARK)
       ======================================== */
    .footer {
        background: rgba(6, 9, 18, 0.95);
        color: #fefef9;
        padding: 80px 20px 40px;
        text-align: center;
        border-top: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    .footer .about-content {
      max-width: 1000px;
      margin: 0 auto 60px;
      text-align: center;
    }
    
    .footer .section-title {
        color: #fefef9;
    }

    .footer .about-story {
      font-size: 1.2rem;
      line-height: 1.8;
      color: var(--text-body);
      margin-bottom: 40px;
    }
    
    .footer .founders-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
      margin: 30px 0;
    }

    .footer .founder-card {
      background: var(--bg-card);
      border: 1px solid var(--border-glass);
      border-radius: 20px;
      padding: 30px;
      text-align: right;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      opacity: 1;
    }

    .footer .founder-card:hover {
      transform: translateY(-5px);
      border-color: var(--border-glass-hover);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3), 0 0 20px var(--accent-glow);
    }

    .footer .founder-name {
      font-size: 1.5rem;
      font-weight: 700;
      color: #f9bb2b;
      margin-bottom: 10px;
    }

    .footer .founder-description {
      font-size: 1.05rem;
      line-height: 1.6;
      color: var(--text-body);
    }

    .footer .mission-text {
      font-size: 1.3rem;
      font-weight: 600;
      color: #fefef9;
      line-height: 1.7;
      margin: 50px 0;
      padding: 40px;
      background: linear-gradient(to left, rgba(28, 120, 149, 0.2), rgba(249, 187, 43, 0.04));
      border-radius: 20px;
      border-right: 4px solid #f9bb2b;
      opacity: 1;
      border: 1px solid var(--border-glass);
      border-right: 4px solid #f9bb2b;
    }

    /* ========================================
       CLIENT LOGO SLIDER
       ======================================== */
    .clients-section {
      padding: 100px 20px;
      overflow: hidden;
    }

    .logo-slider-container {
      position: relative;
      width: 100%;
      overflow: hidden;
      padding: 40px 0;
      display: flex;
      direction: ltr;
    }

    .logo-slider-container::before,
    .logo-slider-container::after {
      content: '';
      position: absolute;
      top: 0;
      width: 150px;
      height: 100%;
      z-index: 2;
      pointer-events: none;
    }

    .logo-slider-container::before {
      left: 0;
      background: linear-gradient(to right, var(--bg-deep), transparent);
    }

    .logo-slider-container::after {
      right: 0;
      background: linear-gradient(to left, var(--bg-deep), transparent);
    }

    .logo-slider-track {
      display: flex;
      flex-shrink: 0;
      min-width: 100%;
      animation: logoSlide 40s linear infinite;
      direction: ltr; 
    }

    .logo-item {
      flex-shrink: 0;
      height: 120px;
      margin: 0 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-card);
      border-radius: 18px;
      box-shadow: 0 5px 25px rgba(0, 0, 0, 0.2);
      padding: 20px;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      min-width: 240px;
      border: 1px solid var(--border-glass);
      direction: rtl;
    }
    
    @media (max-width: 768px) {
      .logo-slider-container {
        padding: 10px 0;
      }
      .logo-slider-container::before,
      .logo-slider-container::after {
        display: none;
      }
      .logo-slider-track {
        width: 100%;
        animation: none;
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
        padding: 0 10px;
      }
      .logo-item {
        margin: 0 !important;
        min-width: 140px;
        width: calc(50% - 20px);
        height: auto;
        min-height: 140px;
        padding: 15px 10px;
        flex-direction: column;
        justify-content: space-between;
      }
      .logo-item > div {
        width: 100% !important;
        height: 80px !important;
        margin-bottom: 10px !important;
      }
      .logo-item-text {
        font-size: 0.9rem !important;
        white-space: normal !important;
        line-height: 1.2;
      }
      .logo-item:nth-child(n+6) {
        display: none;
      }
    }

    .logo-item:hover {
      transform: translateY(-5px) scale(1.03);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3), 0 0 20px var(--accent-glow);
      border-color: var(--border-glass-hover);
    }

    .logo-item-text {
      font-size: 1.2rem;
      font-weight: 700;
      color: rgba(254, 254, 249, 0.8);
      text-align: center;
      white-space: nowrap;
      transition: color 0.3s;
    }
    .logo-item:hover .logo-item-text {
        color: #f9bb2b;
    }
    
    /* ========================================
       COMPARISON TABLE
       ======================================== */
    .comparison-section { padding: 80px 20px; }
    .comparison-table-container { 
      overflow-x: auto; max-width: 900px; margin: 0 auto; 
      border-radius: 20px; 
      box-shadow: 0 10px 40px rgba(0,0,0,0.3); 
      background: var(--bg-card); 
      backdrop-filter: blur(16px); 
      border: 1px solid var(--border-glass); 
    }
    .comparison-table { width: 100%; border-collapse: collapse; text-align: right; }
    .comparison-table th, .comparison-table td { padding: 20px; border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 1.1rem; }
    .comparison-table th { background: rgba(255,255,255,0.03); color: #fefef9; font-weight: 700; }
    .comparison-table tr:last-child td { border-bottom: none; }
    .comparison-table .bot-cell { color: #f9bb2b; font-weight: 700; background: rgba(249, 187, 43, 0.06); }
    .comparison-table .human-cell { color: var(--text-body); }
    
    /* Integrations */
    .integrations-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; max-width: 1000px; margin: 40px auto; align-items: center; justify-items: center; }
    .integration-item { 
      font-size: 1.1rem; font-weight: 700; color: var(--text-body); 
      padding: 15px 30px; border: 1px solid var(--border-glass); 
      border-radius: 14px; transition: all 0.3s; 
      background: var(--bg-card); 
    }
    .integration-item:hover { 
      border-color: var(--border-glass-hover); 
      color: #f9bb2b; 
      transform: translateY(-5px); 
      box-shadow: 0 10px 25px rgba(0,0,0,0.3), 0 0 15px var(--accent-glow); 
    }

    /* Testimonials */
    .testimonials-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 24px; margin-top: 50px; }
    .testimonial-card { 
      background: var(--bg-card); backdrop-filter: blur(16px); 
      padding: 40px; border-radius: 20px; 
      box-shadow: 0 10px 30px rgba(0,0,0,0.3); 
      border: 1px solid var(--border-glass); text-align: center;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .testimonial-card:hover {
      transform: translateY(-5px) scale(1.01);
      border-color: var(--border-glass-hover);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4), 0 0 20px var(--accent-glow);
    }
    .testimonial-text { font-size: 1.1rem; line-height: 1.6; color: var(--text-body); margin-bottom: 20px; font-style: italic; }
    .testimonial-author { font-weight: 700; color: #f9bb2b; }
    .testimonial-role { font-size: 0.9rem; color: var(--text-secondary); }

    .description {
      color: var(--text-body);
      font-size: 1.2rem;
      line-height: 1.6;
      text-align: center;
      max-width: 800px;
      margin: 0 auto;
    }
    .section-icon {
      color: #f9bb2b;
      display: block;
      margin: 0 auto 20px;
    }
    .highlight {
      color: #f9bb2b;
      font-weight: 700;
      text-shadow: 0 0 15px rgba(249, 187, 43, 0.25);
    }

    /* ========================================
       MOBILE NAV / RESPONSIVE
       ======================================== */
    @media (max-width: 992px) {
        .nav-links {
            position: fixed;
            top: 0;
            right: 0;
            height: 100vh;
            width: 280px;
            background: rgba(8, 12, 22, 0.97);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transform: translateX(100%);
            transition: transform 0.4s cubic-bezier(0.77,0,0.175,1);
            padding-top: 60px;
            box-shadow: -10px 0 40px rgba(0,0,0,0.5);
            border-left: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .nav-links.open {
            transform: translateX(0);
        }
        
        .nav-links li {
            width: 100%;
            text-align: center;
            padding: 18px 0;
        }

        .nav-links.open a {
            color: rgba(254, 254, 249, 0.85);
            font-size: 1.1rem;
        }

        .menu-toggle {
            display: block;
            z-index: 1001;
        }
    }

    @media (max-width: 768px) {
      .main-header {
        padding: 10px 15px;
      }
      
      .nav-links {
        gap: 1px;
      }
    
      .hero-section {
        padding: 120px 20px 60px;
      }

      .hero-section::before {
        width: 400px;
        height: 400px;
      }

      .how-it-works-grid {
          grid-template-columns: 1fr;
      }
      
      .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 30px;
      }

      .hero-text-content {
        order: 2;
      }

      .hero-mascot {
        order: 1;
      }
      
      .hero-mascot::before {
        width: 200px;
        height: 200px;
      }

      .mascot-image {
        max-width: 240px;
      }

      .hero-buttons-container {
        align-items: center;
        justify-content: center;
        flex-direction: column;
        width: 100%;
      }
      .cta-button, .cta-button-secondary {
          width: 100%;
          justify-content: center;
      }
      
      .logo-image {
        max-height: 90px;
      }
      
      .section {
        padding: 70px 20px;
      }

      .section-full-width {
        padding: 70px 0;
      }

      .section-full-width .section-content {
        max-width: none;
        padding: 0 20px;
      }
      
      .pricing-grid {
        grid-template-columns: 1fr;
        gap: 24px;
      }

      .pricing-card {
        padding: 30px;
      }
      
      .pricing-card.featured {
        transform: none; 
      }
      .pricing-card.featured:hover {
        transform: translateY(-5px) scale(1.02); 
      }
      
      .contact-form-container {
        grid-template-columns: 1fr !important;
        text-align: center;
        gap: 30px;
      }
      
      .contact-form-container img {
        order: 1;
        max-width: 200px !important;
        margin: 0 auto 30px;
      }
      
      .contact-form {
        order: 2;
        padding: 30px;
      }

      /* ========================================
         MOBILE GPU PERFORMANCE FIXES
         ======================================== */

      /* 
        ROOT CAUSE: position:fixed ambient-bg with animated blurred blobs 
        + backdrop-filter:blur on every card = GPU re-composites on every 
        scroll frame. This kills mobile performance entirely.
      */

      /* 1. Stop ambient background animations & lock fixed viewport to eliminate CLS */
      .ambient-bg {
        position: fixed !important;
        inset: 0 !important;
        height: 100vh !important;
        overflow: hidden !important;
        contain: strict !important;
      }
      .bg-blob-1, .bg-blob-2, .bg-blob-3 {
        animation: none !important;
        filter: blur(60px) !important; /* reduce blur radius */
      }
      .bg-ray-left, .bg-ray-right {
        filter: blur(30px) !important;
      }
      .bg-horizon-glow {
        filter: blur(20px) !important;
      }
      .bg-stars {
        mix-blend-mode: normal !important; /* screen blend mode is GPU-heavy */
        opacity: 0.12 !important;
      }

      /* 2. Kill ALL backdrop-filter on mobile globally */
      .glass-card,
      .recording-card,
      .feature-card,
      .pricing-card,
      .how-it-works-card,
      .testimonial-card,
      .founder-card,
      .contact-form,
      .comparison-table-container,
      .MuiAccordion-root,
      .main-header,
      .nav-links,
      .section,
      .roi-card-widget,
      .dashboard-showcase-card,
      .phone-mockup,
      .audio-player-container,
      .keyword-tag,
      [style*="backdrop-filter"] {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }

      /* 3. Replace transparent bg-card with solid backgrounds */
      .recording-card,
      .feature-card,
      .pricing-card,
      .how-it-works-card,
      .testimonial-card,
      .founder-card,
      .glass-card,
      .dashboard-showcase-card,
      .roi-card-widget {
        background: rgba(15, 22, 42, 0.92) !important;
      }
      .MuiAccordion-root {
        background: rgba(15, 22, 42, 0.92) !important;
      }
      .contact-form {
        background: rgba(15, 22, 42, 0.92) !important;
      }
      .comparison-table-container {
        background: rgba(15, 22, 42, 0.92) !important;
      }

      /* 4. Flatten ALL 3D transforms on mobile - no perspective, no preserve-3d */
      .feature-card,
      .pricing-card,
      .recording-card,
      .how-it-works-card,
      .testimonial-card,
      .founder-card,
      .roi-card-widget,
      .diagram-container-3d,
      .dashboard-showcase-card {
        perspective: none !important;
        transform-style: flat !important;
        will-change: auto !important;
      }

      /* 5. Disable :active 3D transforms (touch scroll fires :active) */
      .feature-card:active,
      .pricing-card:active,
      .recording-card:active,
      .how-it-works-card:active,
      .testimonial-card:active,
      .founder-card:active,
      .roi-card-widget:active,
      .diagram-container-3d:active,
      .dashboard-showcase-card:active {
        transform: none !important;
      }

      /* 6. Simplify hover effects on mobile (no 3D rotations) */
      .feature-card:hover,
      .recording-card:hover,
      .how-it-works-card:hover,
      .testimonial-card:hover,
      .founder-card:hover,
      .pricing-card:hover,
      .roi-card-widget:hover,
      .dashboard-showcase-card:hover,
      .diagram-container-3d:hover {
        transform: translateY(-4px) !important;
      }

      /* 7. Keep card floating animations but simpler - translateY only */
      .feature-card:nth-child(1) { animation: mobileSimpleFloat 5s ease-in-out infinite; }
      .feature-card:nth-child(2) { animation: mobileSimpleFloat 5s ease-in-out 0.8s infinite; }
      .feature-card:nth-child(3) { animation: mobileSimpleFloat 5s ease-in-out 1.6s infinite; }
      .feature-card:nth-child(4) { animation: mobileSimpleFloat 5s ease-in-out 2.4s infinite; }
      .feature-card:nth-child(5) { animation: mobileSimpleFloat 5s ease-in-out 3.2s infinite; }
      .feature-card:nth-child(6) { animation: mobileSimpleFloat 5s ease-in-out 4s infinite; }

      .how-it-works-card:nth-child(1) { animation: mobileSimpleFloat 6s ease-in-out infinite; }
      .how-it-works-card:nth-child(2) { animation: mobileSimpleFloat 6s ease-in-out 1.5s infinite; }
      .how-it-works-card:nth-child(3) { animation: mobileSimpleFloat 6s ease-in-out 3s infinite; }
      .how-it-works-card:nth-child(4) { animation: mobileSimpleFloat 6s ease-in-out 4.5s infinite; }

      .pricing-card:nth-child(1) { animation: mobileSimpleFloat 7s ease-in-out infinite; }
      .pricing-card:nth-child(2) { animation: mobileSimpleFloat 7s ease-in-out 1.2s infinite; }
      .pricing-card:nth-child(3) { animation: mobileSimpleFloat 7s ease-in-out 2.4s infinite; }

      /* Recording cards - NO animation at all */
      .recording-card {
        animation: none !important;
        transform: none !important;
        transition: box-shadow 0.3s ease, border-color 0.3s ease !important;
      }

      /* Testimonial cards */
      .testimonial-card:nth-child(1) { animation: mobileSimpleFloat 5.5s ease-in-out infinite; }
      .testimonial-card:nth-child(2) { animation: mobileSimpleFloat 5.5s ease-in-out 1s infinite; }
      .testimonial-card:nth-child(3) { animation: mobileSimpleFloat 5.5s ease-in-out 2s infinite; }

      /* Phone mockup - simple float only */
      .phone-mockup {
        animation: mobileSimpleFloat 7s ease-in-out infinite !important;
      }

      .diagram-container-3d {
        animation: mobileSimpleFloat 8s ease-in-out infinite;
      }

      .roi-card-widget {
        animation: mobileSimpleFloat 7s ease-in-out infinite;
      }

      .dashboard-showcase-card:nth-child(1) {
        animation: mobileSimpleFloat 6s ease-in-out infinite;
      }
      .dashboard-showcase-card:nth-child(2) {
        animation: mobileSimpleFloat 6s ease-in-out 3s infinite;
      }

      /* 8. Optimize recordings grid scrolling */
      .recordings-grid {
        touch-action: manipulation;
        contain: layout style;
      }

      /* 9. Optimize FAQ section */
      .faq-container {
        contain: layout style;
      }

      /* Mascot orbiting ring visible on mobile */
      .mascot-orbit-ring {
        width: 280px !important;
        height: 280px !important;
      }

      /* 10. Disable scroll-reveal dynamic layout shift on mobile to prevent scrolling jumps */
      .scroll-reveal, .scroll-reveal-scale {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
        perspective: none !important;
        transform-style: flat !important;
      }

      /* 11. Typography, diagram tab buttons, and comparison table overrides for all mobile screens */
      .main-title {
        font-size: clamp(2rem, 7vw, 2.8rem) !important;
      }
      .section-title {
        font-size: clamp(1.6rem, 6vw, 2.2rem) !important;
        margin-bottom: 15px !important;
      }
      .diagram-tab-btn {
        padding: 8px 12px !important;
        font-size: 0.82rem !important;
        border-radius: 8px !important;
      }
      .comparison-table th, .comparison-table td {
        padding: 10px 8px !important;
        font-size: 0.85rem !important;
      }
      .diagram-arrow {
        width: 38px !important;
        height: 38px !important;
        background: rgba(15, 22, 42, 0.85) !important;
      }
      .diagram-arrow.prev {
        right: 10px !important;
      }
      .diagram-arrow.next {
        left: 10px !important;
      }

      /* Mobile padding, typography, and card styling adjustments to prevent clipping */
      .keywords-section {
        padding: 30px 15px !important;
        margin-bottom: 30px !important;
      }
      .keywords-grid {
        margin-top: 20px !important;
        gap: 8px !important;
      }
      .keyword-tag {
        padding: 8px 14px !important;
        font-size: 0.85rem !important;
      }
      .feature-card,
      .pricing-card,
      .testimonial-card,
      .founder-card,
      .how-it-works-card {
        padding: 24px 16px !important;
      }
      .live-status-ticker {
        font-size: 0.8rem !important;
        padding: 6px 12px !important;
        white-space: normal !important;
        line-height: 1.4 !important;
        flex-wrap: wrap !important;
        justify-content: center !important;
        border-radius: 20px !important;
      }
      .phone-mockup {
        max-width: 100% !important;
      }
    }

    /* ========================================
       MOBILE FIXES FOR 365X854 & NARROW SCREENS
       ======================================== */
    @media (max-width: 480px) {
      html, body {
        width: 100vw;
        max-width: 100%;
        overflow-x: hidden !important;
      }

      .section {
        padding: 40px 12px !important;
      }

      .section-full-width .section-content {
        padding: 0 12px !important;
      }

      .hero-section {
        padding: 95px 12px 35px !important;
      }

      .main-title {
        font-size: clamp(1.65rem, 6.5vw, 2.2rem) !important;
        line-height: 1.25 !important;
        word-break: break-word !important;
      }

      .section-title {
        font-size: clamp(1.4rem, 5.5vw, 1.8rem) !important;
        line-height: 1.3 !important;
        margin-bottom: 14px !important;
        word-break: break-word !important;
      }

      .subtitle {
        font-size: 0.95rem !important;
        line-height: 1.55 !important;
        margin-bottom: 20px !important;
      }

      .hero-badge, .live-status-ticker {
        font-size: 0.78rem !important;
        padding: 6px 12px !important;
        white-space: normal !important;
        text-align: center !important;
        max-width: 100% !important;
      }

      .hero-buttons-container {
        gap: 10px !important;
        margin-top: 20px !important;
        width: 100% !important;
      }

      .cta-button, .cta-button-secondary {
        padding: 12px 16px !important;
        font-size: 0.92rem !important;
        width: 100% !important;
        justify-content: center !important;
      }

      .feature-card,
      .pricing-card,
      .recording-card,
      .how-it-works-card,
      .testimonial-card,
      .founder-card,
      .glass-card,
      .dashboard-showcase-card {
        padding: 18px 12px !important;
        border-radius: 16px !important;
      }

      .pricing-price {
        font-size: 2.2rem !important;
      }

      .pricing-title {
        font-size: 1.3rem !important;
      }

      .services-card-container {
        padding: 22px 12px !important;
        border-radius: 18px !important;
        margin-bottom: 30px !important;
      }

      .services-card-container h3 {
        font-size: 1.6rem !important;
        margin-bottom: 25px !important;
      }

      .contact-form {
        padding: 20px 12px !important;
        border-radius: 16px !important;
      }

      .form-input {
        padding: 10px 12px !important;
        font-size: 0.92rem !important;
      }

      .scenario-slider-container {
        flex-direction: column !important;
        padding: 12px 10px !important;
        gap: 10px !important;
        align-items: stretch !important;
      }

      .scenario-active-card {
        width: 100% !important;
        gap: 10px !important;
      }

      .scenario-icon-tag-large {
        width: 42px !important;
        height: 42px !important;
        font-size: 1.5rem !important;
      }

      .scenario-active-name {
        font-size: 0.95rem !important;
      }

      .scenario-active-desc {
        font-size: 0.8rem !important;
      }

      .slider-arrow {
        width: 38px !important;
        height: 38px !important;
        align-self: center !important;
      }

      .phone-mockup-wrapper {
        max-width: 100% !important;
        padding: 0 !important;
      }

      .phone-mockup {
        height: auto !important;
        min-height: 480px !important;
        max-height: 550px !important;
        border-width: 6px !important;
        border-radius: 28px !important;
      }

      .phone-screen {
        padding-top: 16px !important;
      }

      .phone-header {
        padding: 10px 10px !important;
      }

      .phone-footer {
        padding: 10px 10px !important;
      }

      .msg-bubble {
        max-width: 90% !important;
        font-size: 0.82rem !important;
        padding: 8px 10px !important;
      }

      .roi-card-widget {
        padding: 18px 10px !important;
        gap: 16px !important;
        border-radius: 16px !important;
      }

      .roi-results {
        padding: 14px 8px !important;
        gap: 12px !important;
      }

      .roi-result-num {
        font-size: 1.9rem !important;
      }

      .comparison-table-container {
        border-radius: 12px !important;
      }

      .comparison-table th, .comparison-table td {
        padding: 8px 4px !important;
        font-size: 0.78rem !important;
      }

      .diagram-tab-btn {
        padding: 6px 10px !important;
        font-size: 0.75rem !important;
        width: 100% !important;
      }

      .footer .mission-text {
        padding: 16px 10px !important;
        margin: 20px 0 !important;
        font-size: 0.95rem !important;
      }

      .footer .founder-card {
        padding: 16px 12px !important;
      }

      .keywords-section {
        padding: 20px 10px !important;
      }

      .keyword-tag {
        padding: 6px 10px !important;
        font-size: 0.78rem !important;
      }
    }

    /* ========================================
       LIVE STATUS TICKER
       ======================================== */
    .live-status-ticker {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 8px 18px;
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.2);
      border-radius: 50px;
      font-size: 0.9rem;
      font-weight: 600;
      color: #34d399;
      margin-bottom: 20px;
      backdrop-filter: blur(10px);
    }
    
    .live-pulse-dot {
      width: 8px;
      height: 8px;
      background-color: var(--emerald);
      border-radius: 50%;
      box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
      animation: pulse-green 2s infinite;
    }

    /* ========================================
       INTERACTIVE PHONE SIMULATOR
       ======================================== */
    .simulator-section {
      position: relative;
      overflow: hidden;
      padding: 100px 20px;
    }
    
    .simulator-section::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 10%;
      width: 450px;
      height: 450px;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 60%);
      z-index: 0;
      pointer-events: none;
    }

    .simulator-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
      max-width: 1100px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }

    .simulator-info {
      text-align: right;
    }

    .simulator-info .highlight-box {
      background: rgba(99, 102, 241, 0.06);
      border-right: 4px solid var(--indigo);
      padding: 20px;
      border-radius: 0 12px 12px 0;
      margin: 25px 0;
      color: var(--text-body);
      font-size: 1.05rem;
      line-height: 1.6;
    }

     .scenario-slider-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-top: 30px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-glass);
      border-radius: 20px;
      padding: 16px;
      direction: rtl;
    }

    .scenario-active-card {
      display: flex;
      align-items: center;
      gap: 16px;
      flex: 1;
      text-align: right;
    }

    .scenario-icon-tag-large {
      font-size: 2.2rem;
      background: rgba(99, 102, 241, 0.12);
      border: 1px solid rgba(99, 102, 241, 0.25);
      width: 54px;
      height: 54px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 8px 20px rgba(99, 102, 241, 0.08);
    }

    .scenario-info-wrapper {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .scenario-active-name {
      font-size: 1.15rem;
      font-weight: 800;
      color: #fefef9;
      margin: 0;
    }

    .scenario-active-desc {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.4;
      margin: 0;
    }

    .slider-arrow {
      background: linear-gradient(135deg, #f9bb2b, #ffd54f) !important;
      border: none !important;
      color: #030712 !important;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      flex-shrink: 0;
      box-shadow: 0 4px 15px rgba(249, 187, 43, 0.35), 0 0 10px rgba(249, 187, 43, 0.15);
    }

    .slider-arrow:hover {
      background: linear-gradient(135deg, #ffd54f, #f9bb2b) !important;
      color: #030712 !important;
      box-shadow: 0 6px 20px rgba(249, 187, 43, 0.5), 0 0 15px rgba(249, 187, 43, 0.3);
      transform: scale(1.08);
    }
    
    .slider-arrow:active {
      transform: scale(0.95);
    }

    .slider-indicators {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 16px;
    }

    .indicator-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .indicator-dot.active {
      background: var(--indigo);
      width: 20px;
      border-radius: 10px;
      box-shadow: 0 0 10px rgba(99, 102, 241, 0.4);
    }

    .diagram-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: linear-gradient(135deg, #f9bb2b, #ffd54f) !important;
      border: none !important;
      color: #030712 !important;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 10;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      box-shadow: 0 6px 25px rgba(249, 187, 43, 0.45), 0 0 15px rgba(249, 187, 43, 0.2);
    }

    .diagram-arrow:hover {
      transform: translateY(-50%) scale(1.1);
      box-shadow: 0 8px 30px rgba(249, 187, 43, 0.6), 0 0 25px rgba(249, 187, 43, 0.35);
      background: linear-gradient(135deg, #ffd54f, #f9bb2b) !important;
    }
    
    .diagram-arrow.prev {
      right: -28px;
    }

    .diagram-arrow.next {
      left: -28px;
    }

    /* PHONE FRAME MOCKUP */
    .phone-mockup-wrapper {
      justify-self: center;
      width: 100%;
      max-width: 340px;
    }

    .phone-mockup {
      background: #090e18;
      border: 10px solid #1e293b;
      border-radius: 45px;
      box-shadow: 0 25px 70px rgba(0, 0, 0, 0.6), 0 0 0 2px rgba(255, 255, 255, 0.05);
      height: 600px;
      overflow: hidden;
      position: relative;
      display: flex;
      flex-direction: column;
    }

    .phone-notch {
      background: #1e293b;
      height: 25px;
      width: 130px;
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      border-bottom-left-radius: 18px;
      border-bottom-right-radius: 18px;
      z-index: 10;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    
    .phone-camera {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #020617;
      margin-right: 15px;
    }
    
    .phone-speaker {
      width: 40px;
      height: 4px;
      border-radius: 2px;
      background: #334155;
    }

    .phone-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      height: 100%;
      background: linear-gradient(180deg, #090e1b 0%, #030712 100%);
      padding-top: 25px;
    }

    .phone-header {
      padding: 16px 20px;
      background: rgba(15, 23, 42, 0.8);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      display: flex;
      align-items: center;
      justify-content: space-between;
      direction: rtl;
    }

    .phone-header-info {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .phone-avatar {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: linear-gradient(135deg, #1c7895, #f9bb2b);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      color: #fff;
      font-size: 0.9rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .phone-status {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
    }
    
    .phone-status-title {
      font-size: 0.95rem;
      font-weight: 700;
      color: #fefef9;
    }

    .phone-status-subtitle {
      font-size: 0.75rem;
      color: var(--emerald);
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .phone-chat-body {
      flex: 1;
      padding: 20px 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 14px;
      scroll-behavior: smooth;
    }
    
    /* Hide scrollbar */
    .phone-chat-body::-webkit-scrollbar {
      display: none;
    }

    .msg-bubble {
      max-width: 80%;
      padding: 12px 16px;
      border-radius: 16px;
      font-size: 0.92rem;
      line-height: 1.45;
      position: relative;
      animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .msg-bubble.bot {
      background: rgba(28, 120, 149, 0.2);
      border: 1px solid rgba(28, 120, 149, 0.3);
      color: #fefef9;
      align-self: flex-start;
      border-top-left-radius: 4px;
      text-align: right;
    }

    .msg-bubble.user {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #e2e8f0;
      align-self: flex-end;
      border-top-right-radius: 4px;
      text-align: right;
    }

    .phone-footer {
      padding: 16px 20px;
      background: rgba(15, 23, 42, 0.9);
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .phone-action-btn {
      width: 100%;
      background: linear-gradient(135deg, #1c7895, #0e4f66);
      border: none;
      color: #fff;
      padding: 12px 20px;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 700;
      font-size: 0.95rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.3s;
    }

    .phone-action-btn:hover {
      transform: scale(1.02);
      box-shadow: 0 0 15px rgba(28, 120, 149, 0.4);
    }
    
    .phone-action-btn.active {
      background: linear-gradient(135deg, #ef4444, #b91c1c);
    }

    .phone-wave-visualization {
      display: flex;
      align-items: center;
      gap: 3px;
      height: 30px;
      justify-content: center;
      margin-top: 5px;
    }

    .phone-wave-bar {
      width: 3px;
      height: 6px;
      background: #f9bb2b;
      border-radius: 3px;
      transition: height 0.15s ease;
    }

    .phone-wave-bar.active {
      animation: phoneWave 0.6s ease-in-out infinite alternate;
    }
    
    @keyframes phoneWave {
      0% { height: 6px; }
      100% { height: 28px; }
    }

    /* ========================================
       INLINE ROI CALCULATOR
       ======================================== */
    .roi-section {
      padding: 100px 20px;
      position: relative;
    }
    
    .roi-section::before {
      content: '';
      position: absolute;
      top: 20%;
      right: 5%;
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 60%);
      z-index: 0;
      pointer-events: none;
    }

    .roi-card-widget {
      max-width: 1050px;
      margin: 0 auto;
      background: var(--bg-card);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 28px;
      border: 1px solid var(--border-glass);
      padding: 40px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.4);
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 50px;
      position: relative;
      z-index: 1;
    }

    .roi-inputs {
      display: flex;
      flex-direction: column;
      gap: 30px;
      text-align: right;
    }

    .roi-input-group {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .roi-label-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 700;
      font-size: 1.1rem;
    }

    .roi-slider-val {
      color: #f9bb2b;
      font-size: 1.2rem;
      background: rgba(249, 187, 43, 0.1);
      padding: 4px 14px;
      border-radius: 8px;
      border: 1px solid rgba(249, 187, 43, 0.2);
    }

    .roi-range-slider {
      -webkit-appearance: none;
      width: 100%;
      height: 6px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.1);
      outline: none;
      transition: background 0.3s;
    }

    .roi-range-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: #f9bb2b;
      cursor: pointer;
      box-shadow: 0 0 15px rgba(249, 187, 43, 0.5);
      transition: transform 0.2s;
    }

    .roi-range-slider::-webkit-slider-thumb:hover {
      transform: scale(1.2);
    }
    
    .roi-range-slider::-moz-range-thumb {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: #f9bb2b;
      cursor: pointer;
      box-shadow: 0 0 15px rgba(249, 187, 43, 0.5);
      transition: transform 0.2s;
      border: none;
    }

    .roi-results {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 20px;
      padding: 30px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 25px;
    }

    .roi-result-metric {
      text-align: center;
      padding: 15px 10px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    .roi-result-metric:last-child {
      border-bottom: none;
    }

    .roi-result-title {
      font-size: 1rem;
      color: var(--text-secondary);
      margin-bottom: 8px;
      font-weight: 600;
    }

    .roi-result-num {
      font-size: 2.8rem;
      font-weight: 900;
      color: #fefef9;
      line-height: 1;
    }

    .roi-result-num.highlight-green {
      color: var(--emerald);
      text-shadow: 0 0 30px rgba(16, 185, 129, 0.3);
    }

    /* RESPONSIVE DESIGN FOR WIDGETS */
    @media (max-width: 900px) {
      .simulator-container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      
      .simulator-info {
        order: 2;
      }
      
      .phone-mockup-wrapper {
        order: 1;
      }

      .roi-card-widget {
        grid-template-columns: 1fr;
        gap: 30px;
        padding: 25px;
      }
    }
    
    @keyframes logoSlide {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-100%);
      }
    }

    /* ========================================
       AMBIENT GLOWING BACKGROUND (PREMIUM)
       ======================================== */
    .ambient-bg {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: -10;
      overflow: hidden;
      background: linear-gradient(135deg, #040814 0%, #0a1d47 38%, #102b66 68%, #040917 100%);
      pointer-events: none;
    }

    .bg-stars {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-image: 
        radial-gradient(white, rgba(255,255,255,.2) 2px, transparent 40px),
        radial-gradient(white, rgba(255,255,255,.15) 1px, transparent 30px),
        radial-gradient(white, rgba(255,255,255,.1) 2px, transparent 40px);
      background-size: 550px 550px, 350px 350px, 250px 250px;
      background-position: 0 0, 40px 60px, 130px 270px;
      opacity: 0.22;
      mix-blend-mode: screen;
    }

    .bg-ray-left {
      position: absolute;
      bottom: 0;
      left: -5%;
      width: 45%;
      height: 100%;
      background: linear-gradient(90deg, rgba(249, 187, 43, 0.16) 0%, rgba(249, 187, 43, 0.05) 20%, transparent 70%);
      transform-origin: bottom left;
      transform: skewX(-12deg);
      filter: blur(50px);
    }

    .bg-ray-right {
      position: absolute;
      bottom: 0;
      right: -5%;
      width: 45%;
      height: 100%;
      background: linear-gradient(270deg, rgba(28, 120, 149, 0.2) 0%, rgba(28, 120, 149, 0.06) 20%, transparent 70%);
      transform-origin: bottom right;
      transform: skewX(12deg);
      filter: blur(50px);
    }

    .bg-blob-1 {
      position: absolute;
      bottom: -15%;
      left: -10%;
      width: 60%;
      height: 60%;
      background: radial-gradient(circle, rgba(249, 187, 43, 0.45) 0%, rgba(244, 63, 94, 0.1) 50%, transparent 80%);
      filter: blur(100px);
      animation: float-blob-1 22s ease-in-out infinite;
    }

    .bg-blob-2 {
      position: absolute;
      bottom: -15%;
      right: -10%;
      width: 60%;
      height: 60%;
      background: radial-gradient(circle, rgba(28, 120, 149, 0.48) 0%, rgba(99, 102, 241, 0.1) 50%, transparent 80%);
      filter: blur(100px);
      animation: float-blob-2 26s ease-in-out infinite;
    }

    .bg-blob-3 {
      position: absolute;
      top: -10%;
      left: 25%;
      width: 50%;
      height: 50%;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, rgba(28, 120, 149, 0.08) 50%, transparent 80%);
      filter: blur(90px);
      animation: float-blob-1 30s ease-in-out infinite alternate;
    }

    .bg-horizon-glow {
      position: absolute;
      bottom: -120px;
      left: 0;
      width: 100%;
      height: 280px;
      background: radial-gradient(ellipse at 50% 100%, rgba(28, 120, 149, 0.5) 0%, rgba(249, 187, 43, 0.28) 40%, transparent 75%);
      filter: blur(35px);
    }

    @keyframes float-blob-1 {
      0% { transform: translate(0px, 0px) scale(1); }
      33% { transform: translate(40px, -60px) scale(1.1); }
      66% { transform: translate(-30px, 30px) scale(0.95); }
      100% { transform: translate(0px, 0px) scale(1); }
    }
    @keyframes float-blob-2 {
      0% { transform: translate(0px, 0px) scale(1); }
      50% { transform: translate(-50px, 50px) scale(1.12); }
      100% { transform: translate(0px, 0px) scale(1); }
    }

    /* ========================================
       3D TRANSFORMS & FLOATING ANIMATIONS
       ======================================== */
    .feature-card, .pricing-card, .recording-card, .how-it-works-card, .testimonial-card, .founder-card, .roi-card-widget, .diagram-container-3d, .dashboard-showcase-card {
      perspective: 1200px;
      transform-style: preserve-3d;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s ease, border-color 0.4s ease !important;
    }

    .feature-card:active, .pricing-card:active, .recording-card:active, .how-it-works-card:active, .testimonial-card:active, .founder-card:active, .roi-card-widget:active, .diagram-container-3d:active, .dashboard-showcase-card:active {
      transform: scale(0.97) rotateX(2deg) rotateY(-2deg) translateZ(2px) !important;
      transition: transform 0.15s ease !important;
    }

    .feature-card:hover, .recording-card:hover, .how-it-works-card:hover, .testimonial-card:hover, .founder-card:hover {
      transform: translateY(-8px) rotateX(5deg) rotateY(-4deg) translateZ(10px) !important;
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(28, 120, 149, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
    }

    .pricing-card:hover {
      transform: translateY(-12px) rotateX(4deg) rotateY(-3deg) translateZ(12px) scale(1.02) !important;
      box-shadow: 0 30px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(249, 187, 43, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
    }

    .roi-card-widget:hover, .dashboard-showcase-card:hover {
      transform: translateY(-6px) rotateX(2deg) rotateY(-2deg) translateZ(8px) !important;
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.06) !important;
    }

    .diagram-container-3d:hover {
      transform: translateY(-5px) rotateX(3deg) rotateY(-2deg) scale(1.01) !important;
      box-shadow: 0 30px 70px rgba(0, 0, 0, 0.6), 0 0 40px rgba(28, 120, 149, 0.3) !important;
    }

    .hero-mascot {
      perspective: 1000px;
      transform-style: preserve-3d;
    }

    .mascot-image {
      animation: float3D 6s ease-in-out infinite;
      transform-style: preserve-3d;
    }

    .phone-mockup {
      perspective: 1200px;
      transform-style: preserve-3d;
      transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      animation: float3DPhone 8s ease-in-out infinite;
    }
    
    .phone-mockup:hover {
      transform: rotateX(6deg) rotateY(12deg) rotateZ(-1deg) scale(1.03) !important;
      animation-play-state: paused;
    }

    @keyframes float3D {
      0% {
        transform: translateY(0px) rotateX(0deg) rotateY(0deg);
      }
      25% {
        transform: translateY(-6px) rotateX(2deg) rotateY(-2deg);
      }
      50% {
        transform: translateY(-12px) rotateX(-1deg) rotateY(3deg);
      }
      75% {
        transform: translateY(-6px) rotateX(1deg) rotateY(-1deg);
      }
      100% {
        transform: translateY(0px) rotateX(0deg) rotateY(0deg);
      }
    }

    @keyframes float3DPhone {
      0% {
        transform: translateY(0px) rotateX(2deg) rotateY(5deg);
      }
      50% {
        transform: translateY(-10px) rotateX(-2deg) rotateY(8deg);
      }
      100% {
        transform: translateY(0px) rotateX(2deg) rotateY(5deg);
      }
    }

    /* ========================================
       MOBILE-FIRST 3D KEYFRAMES
       ======================================== */
    @keyframes mobileCardFloat {
      0% {
        transform: translateY(0) rotateX(0deg) rotateY(0deg) translateZ(0);
      }
      25% {
        transform: translateY(-5px) rotateX(3deg) rotateY(-2deg) translateZ(5px);
      }
      50% {
        transform: translateY(-8px) rotateX(-2deg) rotateY(3deg) translateZ(8px);
      }
      75% {
        transform: translateY(-3px) rotateX(2deg) rotateY(-1deg) translateZ(3px);
      }
      100% {
        transform: translateY(0) rotateX(0deg) rotateY(0deg) translateZ(0);
      }
    }

    @keyframes mobileCardTilt {
      0% {
        transform: perspective(800px) rotateX(0deg) rotateY(0deg);
      }
      33% {
        transform: perspective(800px) rotateX(4deg) rotateY(-3deg) translateY(-4px);
      }
      66% {
        transform: perspective(800px) rotateX(-3deg) rotateY(4deg) translateY(-6px);
      }
      100% {
        transform: perspective(800px) rotateX(0deg) rotateY(0deg);
      }
    }

    @keyframes mobilePhoneFloat {
      0% {
        transform: perspective(1200px) translateY(0px) rotateX(4deg) rotateY(8deg) rotateZ(0deg);
      }
      33% {
        transform: perspective(1200px) translateY(-12px) rotateX(-3deg) rotateY(12deg) rotateZ(-2deg);
      }
      66% {
        transform: perspective(1200px) translateY(-6px) rotateX(5deg) rotateY(4deg) rotateZ(1deg);
      }
      100% {
        transform: perspective(1200px) translateY(0px) rotateX(4deg) rotateY(8deg) rotateZ(0deg);
      }
    }

    /* Simple translateY-only float for mobile - no 3D, no perspective, no GPU compositing layers */
    @keyframes mobileSimpleFloat {
      0% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-6px);
      }
      100% {
        transform: translateY(0);
      }
    }

    /* ========================================
       MASCOT ORBITING PARTICLES & RING
       ======================================== */
    .mascot-3d-wrapper {
      position: relative;
      display: inline-block;
    }

    .mascot-orbit-ring {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 360px;
      height: 360px;
      margin-top: -180px;
      margin-left: -180px;
      border-radius: 50%;
      border: 1.5px solid rgba(28, 120, 149, 0.15);
      animation: orbitRingSpin 20s linear infinite;
      transform-style: preserve-3d;
      pointer-events: none;
    }

    .mascot-orbit-ring::before {
      content: '';
      position: absolute;
      top: 0;
      left: 50%;
      width: 14px;
      height: 14px;
      margin-left: -7px;
      margin-top: -7px;
      border-radius: 50%;
      background: radial-gradient(circle, #f9bb2b, rgba(249, 187, 43, 0.3));
      box-shadow: 0 0 20px rgba(249, 187, 43, 0.8), 0 0 40px rgba(249, 187, 43, 0.4);
    }

    .mascot-orbit-ring::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 10px;
      height: 10px;
      margin-left: -5px;
      margin-bottom: -5px;
      border-radius: 50%;
      background: radial-gradient(circle, #1c7895, rgba(28, 120, 149, 0.3));
      box-shadow: 0 0 18px rgba(28, 120, 149, 0.8), 0 0 35px rgba(28, 120, 149, 0.4);
    }

    .orbit-particle {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
    }

    .orbit-particle-1 {
      width: 8px;
      height: 8px;
      top: 25%;
      right: -4px;
      background: radial-gradient(circle, #6366f1, rgba(99, 102, 241, 0.2));
      box-shadow: 0 0 15px rgba(99, 102, 241, 0.7);
      animation: particlePulse 2s ease-in-out infinite;
    }

    .orbit-particle-2 {
      width: 6px;
      height: 6px;
      bottom: 25%;
      left: -3px;
      background: radial-gradient(circle, #10b981, rgba(16, 185, 129, 0.2));
      box-shadow: 0 0 12px rgba(16, 185, 129, 0.7);
      animation: particlePulse 2.5s ease-in-out 0.5s infinite;
    }

    .orbit-particle-3 {
      width: 5px;
      height: 5px;
      top: 10%;
      left: 20%;
      background: radial-gradient(circle, #f43f5e, rgba(244, 63, 94, 0.2));
      box-shadow: 0 0 10px rgba(244, 63, 94, 0.6);
      animation: particlePulse 3s ease-in-out 1s infinite;
    }

    .mascot-glow-ring {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 250px;
      height: 250px;
      margin-top: -125px;
      margin-left: -125px;
      border-radius: 50%;
      background: radial-gradient(circle, transparent 40%, rgba(28, 120, 149, 0.12) 60%, rgba(249, 187, 43, 0.08) 80%, transparent 100%);
      animation: glowRingPulse 4s ease-in-out infinite;
      pointer-events: none;
    }

    @keyframes orbitRingSpin {
      0% { transform: rotateX(65deg) rotateZ(0deg); }
      100% { transform: rotateX(65deg) rotateZ(360deg); }
    }

    @keyframes particlePulse {
      0%, 100% { opacity: 0.5; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1.4); }
    }

    @keyframes glowRingPulse {
      0%, 100% { transform: scale(1); opacity: 0.6; }
      50% { transform: scale(1.15); opacity: 1; }
    }
  `}</style>
);

// Enhanced Audio player component without volume control
const AudioPlayer = ({ title, description, audioSrc, badge, isFeatured, tags, style, onTrackPlay }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef(null);

  const isMobileDevice = typeof window !== 'undefined' && window.innerWidth <= 768;
  const waveBars = useMemo(() => Array.from({ length: isMobileDevice ? 20 : 40 }, (_, i) => ({
    id: i,
    height: Math.random() * 20 + 5
  })), [isMobileDevice]);

  const syncDuration = () => {
    const audio = audioRef.current;
    if (audio && audio.duration && !isNaN(audio.duration) && audio.duration !== Infinity) {
      setDuration(audio.duration);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.readyState >= 1 && audio.duration && !isNaN(audio.duration)) {
      syncDuration();
    }

    const handleLoaded = () => syncDuration();
    const handleTime = () => {
      setCurrentTime(audio.currentTime);
      if (!duration && audio.duration) syncDuration();
    };
    const handleEnd = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('loadedmetadata', handleLoaded);
    audio.addEventListener('loadeddata', handleLoaded);
    audio.addEventListener('canplay', handleLoaded);
    audio.addEventListener('timeupdate', handleTime);
    audio.addEventListener('ended', handleEnd);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoaded);
      audio.removeEventListener('loadeddata', handleLoaded);
      audio.removeEventListener('canplay', handleLoaded);
      audio.removeEventListener('timeupdate', handleTime);
      audio.removeEventListener('ended', handleEnd);
    };
  }, [audioSrc, duration]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
  };

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !duration) return;

    // Support both RTL and LTR layouts accurately
    const isRtl = window.getComputedStyle(e.currentTarget).direction === 'rtl';
    const clickX = isRtl ? (rect.right - e.clientX) : (e.clientX - rect.left);
    const clickRatio = Math.max(0, Math.min(1, clickX / rect.width));
    const newTime = clickRatio * duration;

    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;
  useEffect(() => {
    document.title =
      "Bot 10 - סוכן קולי AI בעברית | בוט טלפוני למכירות, שירות וסינון לידים 24/7";
  }, []);
  return (
    <div className={`recording-card ${isFeatured ? 'featured-recording-card' : ''}`} style={style}>
      {badge && (
        <div className="recording-featured-badge">
          <Sparkles size={14} style={{ verticalAlign: 'middle', marginLeft: '6px' }} />
          <span>{badge}</span>
        </div>
      )}
      <h3 className="recording-title">{title}</h3>
      <p className="recording-description">{description}</p>
      {tags && tags.length > 0 && (
        <div className="recording-tags-container">
          {tags.map((tag, i) => (
            <span key={i} className="recording-tag-chip">{tag}</span>
          ))}
        </div>
      )}

      <div className="audio-player-container">
        <button
          type="button"
          className="play-button"
          onClick={togglePlay}
          disabled={isLoading}
          aria-label={isPlaying ? `השהה ${title}` : `נגן ${title}`}
        >
          {isLoading ? (
            <div style={{ width: '20px', height: '20px', border: '2px solid #1c7895', borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          ) : isPlaying ? (
            <Pause size={22} />
          ) : (
            <Play size={22} style={{ marginLeft: '4px' }} />
          )}
        </button>

        <div className="audio-controls">
          <div
            className="audio-wave-visualization"
            onClick={handleProgressClick}
            title="לחץ לקפיצה בשיחה"
          >
            {waveBars.map((bar, index) => {
              const isActive = (index / waveBars.length) * 100 <= progressPercentage;
              return (
                <div
                  key={bar.id}
                  className={`wave-bar ${isActive ? 'active' : ''}`}
                  style={{
                    height: `${bar.height}px`,
                    animation: (isPlaying && !isMobileDevice) ? `waveAnimationInner ${Math.random() * 2 + 1}s ease-in-out infinite alternate` : 'none'
                  }}
                />
              );
            })}
          </div>

          <div
            className="audio-progress-container"
            onClick={handleProgressClick}
            title="לחץ לקפיצה בשיחה"
          >
            <div
              className="audio-progress-bar"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <div className="audio-time-info">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={audioSrc}
        preload="none"
        onLoadedMetadata={syncDuration}
        onCanPlay={syncDuration}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onPlay={() => {
          setIsPlaying(true);
          if (onTrackPlay) onTrackPlay(title);
        }}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
};

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [leadModalSource, setLeadModalSource] = useState('homepage_modal');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [calculatorData, setCalculatorData] = useState(null);
  const [listenedRecordings, setListenedRecordings] = useState([]);

  const handleTrackPlay = (title) => {
    setListenedRecordings(prev => prev.includes(title) ? prev : [...prev, title]);
  };

  const handleSelectPlan = (planName) => {
    setSelectedPlan(planName);
    setLeadModalSource('pricing_plan');
    setIsLeadModalOpen(true);
  };

  const handleCalculatorCta = (data) => {
    setCalculatorData(data);
    setLeadModalSource('roi_calculator');
    setIsLeadModalOpen(true);
  };

  const handleOpenLeadModal = (source = 'homepage_modal') => {
    if (source !== 'pricing_plan') {
      setSelectedPlan(null);
    }
    setLeadModalSource(source);
    setIsLeadModalOpen(true);
  };

  const [activeDiagram, setActiveDiagram] = useState('scenario1');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mascotTilt, setMascotTilt] = useState({});

  const handleMascotMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const xNorm = x / (rect.width / 2);
    const yNorm = y / (rect.height / 2);
    const rotateX = -yNorm * 12; // max 12 degrees
    const rotateY = xNorm * 12;  // max 12 degrees
    setMascotTilt({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px) scale(1.05)`,
      transition: 'transform 0.1s ease',
      transformStyle: 'preserve-3d'
    });
  };

  const handleMascotMouseLeave = () => {
    setMascotTilt({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)',
      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
    });
  };



  const handleDiagramChange = (tab) => {
    if (activeDiagram === tab || isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveDiagram(tab);
      setIsTransitioning(false);
    }, 250);
  };

  const diagramKeys = ['scenario1', 'scenario2', 'scenario3', 'scenario4'];

  const handlePrevDiagram = () => {
    const currentIndex = diagramKeys.indexOf(activeDiagram);
    const prevIndex = (currentIndex - 1 + diagramKeys.length) % diagramKeys.length;
    handleDiagramChange(diagramKeys[prevIndex]);
  };

  const handleNextDiagram = () => {
    const currentIndex = diagramKeys.indexOf(activeDiagram);
    const nextIndex = (currentIndex + 1) % diagramKeys.length;
    handleDiagramChange(diagramKeys[nextIndex]);
  };



  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-triggered animations via IntersectionObserver
  useEffect(() => {
    const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-scale');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add stagger delay based on data attribute
            const delay = entry.target.dataset.delay || '0';
            entry.target.style.transitionDelay = `${delay}s`;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Set document title for SEO
  useEffect(() => {
    document.title = 'Bot 10 | תשתית AI קולית לארגונים ומוקדים — אבטחה, התאמה הנדסית ותוצאות בכסף';
  }, []);

  const features = [
    {
      icon: Clock,
      title: "מהירות < 1 שניה ואנושיות — כסטנדרט בסיס",
      description: "תגובה בזמן אמת (0.5–0.8 שנ׳), רגשות, צחוקים, נשימות וטיפול בקטיעות (Barge-In). מבחינתנו ב-2027 זה הבייסיק — ומשם מתחיל היתרון הארגוני."
    },
    {
      icon: ShieldCheck,
      title: "אבטחת מידע, אימות זהות ו-100% בקרת איכות (QA)",
      description: "אימות ת״ז ותאריך לידה בשיחה, ביקורת QA אוטומטית על 100% מהשיחות מול צ׳קליסט רגולטורי, הקלטות מוגנות ב-S3 וחוקיות קשיחה לשבתות וחגים."
    },
    {
      icon: RefreshCw,
      title: "שיחות נכנסות, יוצאות ומערך Follow-Up חכם",
      description: "ניהול מלא של כל ערוצי השיחה — מענה מיידי לנכנסות, חיוג יוצא אוטומטי ו-Follow-Up שמכבד שעות עסקים עד שהלקוח עונה."
    },
    {
      icon: Cpu,
      title: "הנדסה מותאמת לתהליכי הליבה (ERP / CRM / מרכזייה)",
      description: "לא מוצר מדף גנרי. צוות המייסדים ההנדסי תופר חיבורים דו-כיווניים ל-Priority, Salesforce, Monday, Fireberry, קטלוגים חיים ו-API פנימי."
    },
    {
      icon: TrendingUp,
      title: "יעילות 1:10 וכיסוי מלא של 45% השיחות מחוץ לשעות",
      description: "הורדת עומסים משעות שיא, מענה מיידי ל-45.3% מהפניות שמגיעות בערבים ובסופ״ש, וחיסכון ישיר של מאות אלפי שקלים בעלויות מוקד ומיקור חוץ."
    },
    {
      icon: BarChart3,
      title: "דשבורד ניהול, ציוני AI לכל שיחה ודוחות אקסל",
      description: "שליטה מלאה למנכ״לים ומנהלי מוקדים: ציון איכות אוטומטי (0–100) וסנטימנט לכל שיחה, האזנה בלחיצה, התראות חריגה וייצוא מלא לאקסל."
    }
  ];

  const howItWorksSteps = [
    {
      icon: ClipboardCheck,
      title: "אפיון והבנה",
      description: "התהליך מתחיל באפיון מעמיק על ידי צוות מקצועי עם רקע טכני והנדסי ב-AI, להבנת הצרכים העסקיים."
    },
    {
      icon: DraftingCompass,
      title: "תכנון וסקיצה",
      description: "לאחר מכן, תקבלו סקיצה מפורטת של תסריט השיחה והתהליכים המתוכננים לאישורכם."
    },
    {
      icon: FlaskConical,
      title: "בדיקות והטמעה",
      description: "עם קבלת האישור, נעבור לסביבת טסטים איכותית כדי להבטיח שהפתרון יעלה לאוויר באופן מושלם."
    },
    {
      icon: Rocket,
      title: "ליווי וצמיחה",
      description: "לאחר ההטמעה, תיהנו מליווי מלא ומתמשך, הכולל לא רק מענה טכני אלא גם ייעוץ אסטרטגי לצמיחה."
    }
  ];

  const clientLogos = [
    { name: "גפן ביטוחים", id: "gefen", src: gefenLogo },
    { name: "ניוקום", id: "newcom", src: newcomLogo },
    { name: "בשביל הזהב", id: "bshvil", src: bshvilLogo },
    { name: "דורית גלעד פיננסים", id: "durit", src: duritLogo },
    { name: "מגדל חברה לביטוח", id: "migdal", src: migdalLogo },
    { name: "Insurtech Israel", id: "insurtech", src: insurtechLogo },
  ];
  // Create a massive duplication (4 sets) to ensure the track is wide enough
  // We need enough content to fill the screen width at least once per track.
  const sliderLogos = [
    ...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos
  ];



  const nextGenRecordings = [
    {
      title: "מזכירה קולית AI – ניהול פניות ושינוי מועד פגישת חתימה",
      description: "שיחה טבעית בעברית שוטפת שבה העוזרת הקולית מאתרת את פרטי הפונה, מבררת את מהות הבקשה, מתעדת את המועד המבוקש (24 בדצמבר) ומעבירה את הפנייה לצוות כבקשה דחופה.",
      audioSrc: nextgenReschedule,
      badge: "הקלטות מהדור החדש",
      tags: [
        "🎙️ קול נשי טבעי וזורם",
        "📅 שינוי מועד פגישת חתימה",
        "⚡ העברת פנייה דחופה לצוות"
      ]
    },
    {
      title: "סוכן תיירות וקרוזים AI – התאמת מסלול, בדיקת זמינות ושליחה לוואטסאפ",
      description: "הסוכן הקולי מברר יעדים ותאריכים מבוקשים, בודק זמינות לתאילנד באוגוסט, מציע חלופה מדויקת של קרוז 20 יום במזרח אסיה כולל מחיר ופרטים, ומציע שליחת מסלול והרשמה ישירות בוואטסאפ.",
      audioSrc: nextgenTravel,
      badge: "הקלטות מהדור החדש",
      tags: [
        "🌍 התאמת טיולים וקרוזים",
        "🔍 בדיקת זמינות ותאריכים",
        "💬 שליחת מסלול והרשמה בוואטסאפ"
      ]
    },
    {
      title: "סוכן ביטוח ופיננסים AI – אימות עסקה, הקראת פוליסה והצהרת בריאות",
      description: "שיחה יוצאת מתקדמת הכוללת אימות תעודת זהות ותאריך לידה, הקראת סכומי ביטוח ופרמיות, אישור חתימה על טפסים, וביצוע שאלון הצהרת בריאות מלא לפני הפקת הפוליסה.",
      audioSrc: nextgenInsurance,
      badge: "הקלטות מהדור החדש",
      tags: [
        "🛡️ אימות זהות ועסקה",
        "📋 הצהרת בריאות מלאה בשיחה",
        "✅ אישור הפקת פוליסה אוטומטי"
      ]
    }
  ];

  const recordings = [
    {
      title: "👑 שכפול קול בלעדי - הדגל שלנו (שיחת סינון והדגמה חיה)",
      description: "הקול הטוב ביותר שלנו אי פעם! שכפול קול אותנטי ומדויק של ערן (ממייסדי Bot 10). שיחה יוצאת אמיתית שבה הבוט מציג את עצמו, מסנן לידים, וברגע שהלקוח מבקש הדגמה – הבוט מבצע סימולציה חיה של אפיון משכנתא, מתאים את עצמו לפידבק בזמן אמת, ומתאם פגישת המשך עם הצוות בטבעיות מדהימה ללא שום תחושת רובוטיות.",
      audioSrc: cloneVoice,
      badge: "⭐ הדגל שלנו - הקול הטוב ביותר אי פעם (שכפול קול אישי)",
      isFeatured: true,
      tags: [
        "🎙️ שכפול קול אותנטי 100%",
        "🎯 שיחה יוצאת & סינון לידים",
        "💡 סימולציה חיה של משכנתאות",
        "⚡ גמישות והתאמה בזמן אמת",
        "📅 תיאום פגישת המשך אוטומטית"
      ]
    },
    {
      title: " סוכנות ביטוח (סיפור הצלחה🏆)",
      description: "אימות לקוח באמצעות תעודת זהות+תאריך לידה ולאחר מכן מסירת פרטי הפוליסה",
      audioSrc: riski
    },

    {
      title: 'תיאום פגישת ייעוץ עו"ד',
      description: "פנייה ללקוח, בדיקת השירות הנדרש והעברת הבקשה לעורך דין שיחזור אליו",
      audioSrc: law_office
    },
    {
      title: 'משכנתא',
      description: "פנייה ללקוח, בדיקת השירות הנדרש והעברת הבקשה למשכנתא",
      audioSrc: mashcanta_record
    },

    {
      title: 'גביית תשלום',
      description: "גביית תשלום מלקוח",
      audioSrc: gevia
    },
    {
      title: "רואת חשבון",
      description: "הצעת שירותי ראיית חשבון",
      audioSrc: doritgilad
    },
    {
      title: "סוכנות ביטוח - גפן ביטוחים",
      description: "סוכנות גפן דיווחה על עלייה של 35% בסגירת פוליסות הודות למענה מיידי ללידים שהגיעו מחוץ לשעות הפעילות.",
      audioSrc: gefenUrl
    },

    {
      title: "סקר פוליטי",
      description: "סקר פוליטי שבודק שביעות רצון",
      audioSrc: politic
    },
    {
      title: "הזמנת פיצה",
      description: "קבלת הזמנה מלקוח, פירוט התפריט והצעת מכירה",
      audioSrc: pizza
    },
    {
      title: "גיוס עובדים",
      description: "בירור רלוונטיות המשרה עם המגויס ותיאום פגישה עם מגייס",
      audioSrc: jobRecruit
    },
    {
      title: "מכירת קורס",
      description: "הסבר על הקורס וקביעת שיחה עם יועץ",
      audioSrc: course_agent
    },


  ];


  const faqData = [
    {
      question: "איך Bot 10 מטפל באבטחת מידע, פרטיות ורגולציה בארגונים גדולים?",
      answer: "המערכת נבנית מראש לסטנדרט ארגוני: אימות זהות לקוח מאובטח בשיחה (תעודת זהות + תאריך לידה), ביקורת QA רגולטורית אוטומטית על 100% מהשיחות מול צ׳קליסט מוגדר (כמו הצהרות בריאות ואישורי עסקה), גיבוי הקלטות מאובטח בענן מבודד (S3) וחוקיות קשיחה לשעות פעילות, שבתות וחגים."
    },
    {
      question: "במה Bot 10 שונה מבוטים זולים או מוצרי מדף אחרים בשוק?",
      answer: "בוטי מדף מתחרים רק על מהירות או מחיר נמוך לעסקים קטנים. אצלנו מהירות תגובה של פחות משנייה ורגש אנושי הם רק הבסיס של 2027. ההבדל האמיתי הוא בהנדסה מותאמת אישית על ידי המייסדים (ניסיון Fortune-500 ו-NLP), חיבור עמוק ל-ERP/CRM/מרכזייה ו-API פנימי, בקרת איכות של 100% ותוצאות עסקיות מאומתות ביותר מ-11,400 שיחות ייצור."
    },
    {
      question: "כמה מהר הבוט עונה בשיחה? האם יש דיליי כמו בבוטים אחרים?",
      answer: "אין שום דיליי מביך! המנוע של Bot 10 עובד בזמן אמת ומגיב תוך פחות משנייה (0.5–0.8 שניות, ואף פחות מכך בתסריטים ממוקדים) — עם תמיכה טבעית בקטיעות (Barge-In), בזמן שרוב הבוטים המתחרים בשוק משהים כל תשובה ב-2.5 עד 4.5 שניות."
    },
    {
      question: "האם הבוט באמת מביע רגשות ונשמע כמו בן אדם?",
      answer: "כן! הבוט שלנו תומך ברגשות, צחוקים, נשימות טבעיות, היסוסים ספונטניים ואינטונציה חיה בעברית מדוברת. הוא לא מקריא טקסט מונוטוני, אלא מתאים את הטון והקצב ללקוח ומתנהג ממש כמו נציג אנושי מוביל. אפשר לנסות את זה בעצמכם למעלה בכפתור 'דברו עם הבוט'."
    },
    {
      question: "האם ניתן להשתמש בקול שלי או של נציג מהעסק (שכפול קול)?",
      answer: "בהחלט! אנו מתמחים בטכנולוגיית שכפול קול (Voice Cloning) מתקדמת ביותר ברמה בינלאומית. נוכל לדגום את הקול שלכם או של נציג מטעמכם, ולהטמיע אותו בבוט כך שהלקוחות שלכם ישמעו אתכם ישירות – בטבעיות, חום ורהיטות מושלמת (שמעו את הדוגמה הראשית שלנו בהקלטות למעלה!)."
    },
    {
      question: "איך הבוט יודע לענות על העסק הספציפי שלי?",
      answer: "אנו מבצעים אפיון מעמיק ומלמדים את הבוט על העסק שלכם ואת המטרה שלכם. הבוט יכול להתחבר למאגרי מידע שלכם, כך שהוא עונה מתוך מידע אמיתי של העסק."
    },
    {
      question: "מה קורה אם הלקוח מבקש לדבר עם נציג אמיתי?",
      answer: "כחלק מהשירות, הבוט יאומן לתאם שיחה חוזרת עם הליד שלכם. המטרה היא לעבוד בשילוב, לא להחליף לגמרי את האנשים."
    },
    {
      question: "תוך כמה זמן אפשר להפעיל את העוזר הקולי?",
      answer: "תהליך ההטמעה משתנה בהתאם למורכבות הבוט ולמשך זמן סביבת הטסטים. ככל שנרצה שהוא יעבוד באופן 'מושלם' יותר, משך ההטמעה יהיה ארוך יותר. ברוב המקרים, שבועיים הטמעה ואתם באוויר!"
    },
    {
      question: "האם אתם מתחברים ל-CRM?",
      answer: "כמובן, נוכל להתחבר לבסיסי מידע ומערכות ניהול לקוחות אשר יש להן יכולות התממשקות."
    },
    {
      question: "האם ניתן לשנות חבילה במהלך השירות?",
      answer: "וודאי, נתאם אתכם פגישת אפיון וכל ההתאמות הנדרשות יבוצעו כנדרש."
    },
    {
      question: "האם ניתן לרכוש דקות שיחה נוספות?",
      answer: "אכן כן! במידה ונגמרו לכם דקות השיחה ניתן לרכוש דקות בתוספת תשלום יחסית למספר הדקות."
    },
    {
      question: "האם ניתן לרכוש מספר נוסף כדי ששיחות יתבצעו במקביל?",
      answer: "בהחלט. ניתן לרכוש כמות מספרים כנדרש ולחברה אל אותו הבוט שכבר הטמענו."
    },
    {
      question: "במידה ואני עסק של אדם אחד, איזה סוג חבילה הכי מתאימה לי?",
      answer: "בהתאם לכך, מומלץ להתחיל מהחבילה הבסיסית וללמוד ממנה את קצב גדילת הלידים ויכולת התפוקה שלך לעמוד בהם. במידה ותצטרך, תמיד נוכל לשנות עבורך חבילה."
    }
  ];

  const comparisonData = [
    { feature: "עלות חודשית אמיתית", human: "₪12,000–₪14,000 (עלות מעביד למשרה)", competitor: "מוצר מדף ללא התאמה ארגונית", bot: "חלקיק מהעלות — חיסכון ₪120K+ בשנה" },
    { feature: "אבטחה, רגולציה ובקרת איכות (QA)", human: "דגימה ידנית של 1%–2% מהשיחות", competitor: "ללא ביקורת רגולציה / אימות בסיסי", bot: "100% ביקורת QA לכל שיחה + אימות ת״ז" },
    { feature: "התאמה הנדסית ואינטגרציות", human: "הקלדה ידנית למערכות (טעויות אנוש)", competitor: "תבנית גנרית עם חיבורים מוגבלים", bot: "תפור ל-ERP/CRM/מרכזייה ו-API פנימי" },
    { feature: "מהירות תגובה ואיכות אנושית", human: "~0.5–1 שניה (תלוי עייפות ושחיקה)", competitor: "2.5–4.5 שניות דיליי + קול רובוטי", bot: "< 1 שניה + רגשות ו-Barge-In (בייסיק אצלנו)" },
    { feature: "זמינות ושיחות במקביל", human: "9:00–17:00 · שיחה אחת בלבד בכל רגע", competitor: "24/7 · מוגבל בתסריטים מורכבים", bot: "24/7/365 · שיחות מקביליות ללא תור" },
    { feature: "שיחות יוצאות ו-Follow-Up", human: "נשחק ומפסיק לעקוב אחרי ניסיון 1–2", competitor: "חיוג בסיסי ללא חוקיות עסקית", bot: "Follow-Up חכם + חוקיות שבתות וחגים" },
  ];

  const testimonials = [
    { name: "דורון מאירי", role: "מנכ״ל סוכנות ביטוח", text: "הבוט חסך לנו שעתיים ביום של סינון לידים. פשוט תענוג." },
    { name: "ענת שקד", role: "בעלת משרד תיווך", text: "הלקוחות לא מאמינים שהם דיברו עם בוט. זה סגר לי עסקאות שהייתי מפספסת בגלל עומס." },
    { name: "ירון פלד", role: "מנהל מכירות", text: "השירות הכי טוב שעשיתי לעסק. הלידים מגיעים חמים ומוכנים לסגירה." }
  ];



  return (
    <div style={{ fontFamily: "'IBM Plex Sans Hebrew', sans-serif", direction: 'rtl', position: 'relative' }}>
      <Helmet>
        <title>Bot 10 | תשתית AI קולית לארגונים ומוקדים — אבטחה, התאמה הנדסית ותוצאות בכסף</title>
        <meta name="description" content="לא רק הכי מהיר (&lt; 1 שניה) והכי אנושי — תשתית AI קולית לארגונים ומוקדים בישראל. מעל 11,400 שיחות ייצור מאומתות, 100% בקרת רגולציה (QA), חיבור מלא ל-CRM/ERP וחיסכון של מאות אלפי שקלים בעלויות מוקד." />
        <meta name="keywords" content="תשתית AI קולית לארגונים, סוכן קולי AI למוקדים, בוט קולי לעסקים וארגונים, מענה טלפוני אוטומטי, בקרת איכות QA אוטומטית, אימות זהות לקוח, שכפול קול אישי, Voice Cloning בעברית, סינון לידים טלפוני, בוט שיחות יוצאות, Follow-Up אוטומטי, סנכרון CRM ERP" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href="https://bot-10.com/" />
        <link rel="alternate" hrefLang="he-IL" href="https://bot-10.com/" />
        <link rel="alternate" hrefLang="en" href="https://bot-10.com/en" />
        <link rel="alternate" hrefLang="es" href="https://bot-10.com/es" />
        <link rel="alternate" hrefLang="x-default" href="https://bot-10.com/" />
        <meta property="og:title" content="Bot 10 | תשתית AI קולית לארגונים ומוקדים — אבטחה, התאמה הנדסית ותוצאות בכסף" />
        <meta property="og:description" content="מעל 11,400 שיחות ייצור מאומתות, 100% בקרת רגולציה (QA), חיבור מלא ל-CRM/ERP, מהירות מתחת לשנייה ורגש אנושי כסטנדרט בסיס של 2027." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://bot-10.com/" />
        <meta property="og:image" content="https://bot-10.com/logo-og.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="he_IL" />
        <meta property="og:site_name" content="Bot 10 - תשתיות AI קוליות לארגונים ומוקדים" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bot 10 | תשתית AI קולית לארגונים ומוקדים — אבטחה, התאמה הנדסית ותוצאות בכסף" />
        <meta name="twitter:description" content="מעל 11,400 שיחות ייצור מאומתות, 100% בקרת רגולציה (QA) וחיבור מלא ל-CRM/ERP — מהירות ואנושיות זה רק הבסיס של 2027." />
        <meta name="twitter:image" content="https://bot-10.com/logo-og.jpg" />
      </Helmet>

      <CustomStyles />

      {/* Modern, Eye-catching Ambient Glow Background with Starfield */}
      <div className="ambient-bg">
        <div className="bg-stars"></div>
        <div className="bg-ray-left"></div>
        <div className="bg-ray-right"></div>
        <div className="bg-blob-1"></div>
        <div className="bg-blob-2"></div>
        <div className="bg-blob-3"></div>
        <div className="bg-horizon-glow"></div>
      </div>

      <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}>
          <a
            href={`https://wa.me/972526134734?text=${encodeURIComponent('הגעתי מאתר של בוט 10 אשמח לשמוע פרטים נוספים')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-float"
            aria-label="פנייה בוואטסאפ לבוט 10"
          >
            <svg viewBox="0 0 32 32" width="28" height="28" fill="#ffffff" aria-hidden="true" className="whatsapp-icon">
              <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.55 1.74 6.53L3.1 29l6.65-1.74A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm7.54 18.37c-.32.9-1.84 1.72-2.55 1.83-.66.1-1.5.14-2.42-.15-.56-.18-1.28-.42-2.2-.82-3.87-1.67-6.4-5.58-6.6-5.84-.2-.26-1.58-2.1-1.58-4.01 0-1.91 1-2.85 1.36-3.24.36-.39.78-.49 1.04-.49.26 0 .52 0 .75.01.24.01.56-.09.88.67.32.78 1.1 2.7 1.2 2.9.1.2.16.43.03.69-.13.26-.2.42-.39.65-.2.23-.41.51-.59.68-.2.2-.4.41-.17.8.23.39 1.02 1.68 2.19 2.72 1.51 1.34 2.78 1.76 3.17 1.95.39.2.62.17.85-.1.23-.26.98-1.14 1.24-1.53.26-.39.52-.33.88-.2.36.13 2.28 1.07 2.67 1.27.39.2.65.29.75.46.1.17.1.97-.22 1.87z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/bot10.agent/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="אינסטגרם Bot 10"
            style={{
              backgroundColor: '#E1306C',
              borderRadius: '50%',
              padding: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.2s'
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.359 2.618 6.78 6.98 6.98 1.28.059 1.689.073 4.948.073s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.947s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=61579199033129"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="פייסבוק Bot 10"
            style={{
              backgroundColor: '#1877F2',
              borderRadius: '50%',
              padding: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
        <nav>
          <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <li><a href="#try-bot-live" className="nav-live-bot-pill" onClick={() => setIsMenuOpen(false)}>📞 דברו עם הבוט</a></li>
            <li><a href="#enterprise-impact" onClick={() => setIsMenuOpen(false)}>תוצאות ומספרים</a></li>
            <li className="nav-dropdown">
              <a href="#services" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                פתרונות לפי ענף ▾
              </a>
              <ul className="nav-dropdown-menu" onClick={() => setIsMenuOpen(false)}>
                <li><Link to="/virtual-secretary">מזכירה וירטואלית AI</Link></li>
                <li><Link to="/insurance-finance">ביטוח, משכנתאות ופיננסים</Link></li>
                <li><Link to="/real-estate">נדל״ן ותיווך נכסים</Link></li>
                <li><Link to="/clinics-lawyers">מרפאות, רופאים ועו״ד</Link></li>
                <li><Link to="/outbound-sales">מוקד מכירות ושיחות יוצאות</Link></li>
              </ul>
            </li>
            <li><a href="#why-number-one" onClick={() => setIsMenuOpen(false)}>יתרון ארגוני</a></li>
            <li><a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>איך זה עובד?</a></li>
            <li><a href="#recordings" onClick={() => setIsMenuOpen(false)}>דוגמאות קוליות</a></li>
            <li><Link to="/roi-calculator" onClick={() => setIsMenuOpen(false)}>מחשבון ROI</Link></li>
            <li><a href="#pricing" onClick={() => setIsMenuOpen(false)}>חבילות ומחירים</a></li>
            <li><a href="#faq" onClick={() => setIsMenuOpen(false)}>שאלות ותשובות</a></li>
            <li><Link to="/blog" onClick={() => setIsMenuOpen(false)}>בלוג AI</Link></li>
            <li style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
              <Link
                to="/en"
                onClick={() => setIsMenuOpen(false)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.06)',
                  fontSize: '0.85rem',
                  fontWeight: 700
                }}
                title="Switch to English"
              >
                🌐 EN
              </Link>
              <Link
                to="/es"
                onClick={() => setIsMenuOpen(false)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.06)',
                  fontSize: '0.85rem',
                  fontWeight: 700
                }}
                title="Cambiar a Español"
              >
                ES
              </Link>
            </li>
            <li><a href="#contact" className="nav-cta-highlight" onClick={() => setIsMenuOpen(false)}>צור קשר <Mail size={16} /></a></li>
          </ul>
        </nav>
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'סגור תפריט ניווט' : 'פתח תפריט ניווט'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </header>

      <main>
      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="hero-content">
          <div className="hero-text-content">

            <div className="hero-authority-badge">
              <span className="badge-pulse-indicator"></span>
              <span>🛡️ תשתית AI קולית לארגונים ומוקדים • מהירות &lt; 1 שנ׳ ואנושיות מלאה כסטנדרט בסיס • התאמה הנדסית מלאה</span>
            </div>
            <img src={updatedLogo} alt="Bot 10 - תשתית AI קולית לארגונים ומוקדים בעברית 24/7" className="logo-image" width={400} height={566} style={{ width: 'auto', height: 'auto', maxWidth: '100%', objectFit: 'contain' }} fetchPriority="high" />
            <h1 className="main-title">לא רק הכי מהיר והכי אנושי — תשתית AI קולית שתפורה לתהליכים, לאבטחה ולתוצאות של הארגון שלך</h1>
            <p className="subtitle">
              מהירות תגובה של פחות משנייה וקול אנושי עם רגשות? מבחינתנו ב-2027 זה הבייסיק. היתרון של Bot 10 הוא בהבנה עסקית, הנדסה מותאמת לתהליכי הליבה שלכם (CRM, ERP ומרכזיות), אבטחת מידע ו-100% בקרת איכות — וחיסכון מדיד של מאות אלפי שקלים בעלויות המוקד.
            </p>
            <div className="hero-speed-strip" aria-label="יתרונות מרכזיים של Bot 10">
              <div className="hero-speed-pill">
                <span className="hero-speed-pill-val">⚡ &lt; 1 שניה + 🎭 אנושי</span>
                <span className="hero-speed-pill-lbl">סטנדרט בסיס ב-2027 — ללא דיליי</span>
              </div>
              <div className="hero-speed-pill">
                <span className="hero-speed-pill-val">📊 11,400+ שיחות ייצור</span>
                <span className="hero-speed-pill-lbl">99.6% השלמה · 45% מחוץ לשעות המוקד</span>
              </div>
              <div className="hero-speed-pill">
                <span className="hero-speed-pill-val">🛡️ אבטחה + 100% QA</span>
                <span className="hero-speed-pill-lbl">אימות זהות, רגולציה וחיבור CRM/ERP</span>
              </div>
            </div>
            <div className="hero-buttons-container">
              <a href="#try-bot-live" className="cta-button btn-shimmer">
                <Phone size={20} />
                דברו עם הבוט עכשיו (בלייב)
              </a>
              <button
                type="button"
                className="cta-button-secondary"
                onClick={() => handleOpenLeadModal('hero_demo_cta')}
              >
                <Sparkles size={18} />
                תיאום פגישת אפיון לארגון
              </button>
              <a href="#enterprise-impact" className="cta-button-secondary">
                תוצאות ומספרים ממוקדים
                <BarChart3 size={18} />
              </a>
            </div>

            {/* Above-the-fold Hero Audio Player */}
            <div id="hero-flagship-player" style={{ width: '100%' }}>
              <HeroAudioPlayer audioSrc={cloneVoice} onPlayTrack={handleTrackPlay} />
            </div>

            {/* Quick Hero Mini-Form */}
            <div style={{ marginTop: '20px', width: '100%' }}>
              <LeadCaptureForm
                sourceSection="hero_mini_form"
                selectedPlan={selectedPlan}
                calculatorData={calculatorData}
                listenedRecordings={listenedRecordings}
                title="רוצים לבדוק איך Bot 10 יפתור עומסים ויחסוך עלויות בארגון שלכם?"
                subtitle="השאירו פרטים לשיחת אפיון קצרה עם המייסדים — נבנה תסריט ראשוני ומודל חיסכון מותאם למוקד ולמערכות שלכם."
                submitButtonText="תאמו לי שיחת אפיון והדגמה לארגון ←"
                compact={true}
              />
            </div>
          </div>

          <div
            className="hero-mascot"
            onMouseMove={handleMascotMouseMove}
            onMouseLeave={handleMascotMouseLeave}
            style={mascotTilt}
          >
            <div className="mascot-3d-wrapper">
              {/* Pulsing glow ring behind mascot */}
              <div className="mascot-glow-ring"></div>
              {/* 3D orbiting ring with glowing particles */}
              <div className="mascot-orbit-ring">
                <div className="orbit-particle orbit-particle-1"></div>
                <div className="orbit-particle orbit-particle-2"></div>
                <div className="orbit-particle orbit-particle-3"></div>
              </div>
              <img
                src={other_logo}
                alt="Bot 10 – בוט טלפוני בעברית שמנהל שיחות עסקיות אוטומטיות"
                className="mascot-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clients/Partners Trust Strip (moved directly below Hero) */}
      <section id="clients" className="clients-section clients-hero-strip">
        <h2 className="section-title scroll-reveal">שותפים לדרך ולקוחות מובילים</h2>
        <p className="clients-hero-subtitle">
          ארגונים, חברות ביטוח ומוקדים מובילים שכבר עובדים עם הטכנולוגיה שלנו
        </p>
        <div className="logo-slider-container">
          {/* First Track */}
          <div className="logo-slider-track">
            {sliderLogos.map((logo, index) => (
              <div key={`track1-${logo.id}-${index}`} className="logo-item" style={{ gap: '10px' }}>
                <div style={{
                  width: '200px',
                  height: '110px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '5px'
                }}>
                  {logo.src && (
                    <img
                      src={logo.src}
                      alt={logo.name}
                      style={{
                        maxWidth: '100%',
                        objectFit: 'contain',
                        width: 'auto',
                        height: 'auto'
                      }}
                    />
                  )}
                </div>
                <span className="logo-item-text" style={{ fontSize: '1rem', color: '#fefef9', fontWeight: '600' }}>{logo.name}</span>
              </div>
            ))}
          </div>
          {/* Second Track (Duplicate for CSS Marquee with aria-hidden) */}
          <div className="logo-slider-track" aria-hidden="true">
            {sliderLogos.map((logo, index) => (
              <div key={`track2-${logo.id}-${index}`} className="logo-item" style={{ gap: '10px' }}>
                <div style={{
                  width: '200px',
                  height: '110px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '5px'
                }}>
                  {logo.src && (
                    <img
                      src={logo.src}
                      alt={logo.name}
                      style={{
                        maxWidth: '100%',
                        objectFit: 'contain',
                        width: 'auto',
                        height: 'auto'
                      }}
                    />
                  )}
                </div>
                <span className="logo-item-text" style={{ fontSize: '1rem', color: '#fefef9', fontWeight: '600' }}>{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Impact & Real Production Metrics */}
      <EnterpriseImpactSection onOpenLeadModal={handleOpenLeadModal} />

      {/* Two-Layer Superiority Showcase (2027 Baseline + Enterprise Security & Engineering) */}
      <SuperiorityShowcase onOpenLeadModal={handleOpenLeadModal} />

      {/* Live Bot Outbound Call Widget (Telnyx Verify SMS OTP) */}
      <LiveBotCallWidget onOpenLeadModal={(source) => handleOpenLeadModal(source)} />

      {/* Features Section - Glassmorphism */}
      <section id="features" className="section">
        <h2 className="section-title scroll-reveal">למה Bot 10?</h2>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <img src={power} alt="למה לבחור ב-Bot 10? יתרונות העוזר הקולי שלנו" className='logo-image' style={{ maxHeight: '120px' }} loading="lazy" decoding="async" />
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card glass-card scroll-reveal-scale"
              data-delay={`${index * 0.1}`}
            >
              <div className="feature-icon">
                <feature.icon size={36} />
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Section - NEW */}
      <section className="section" style={{ padding: '80px 20px', color: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 className="section-title scroll-reveal" style={{ textAlign: 'center', marginBottom: '10px' }}>שליטה מלאה ומעקב חכם בידיים שלכם</h2>
          <p className="scroll-reveal" style={{ maxWidth: '750px', margin: '0 auto 50px', fontSize: '1.15rem', color: '#cbd5e1', textAlign: 'center', lineHeight: '1.7' }}>
            דשבורד הניהול של Bot 10 מעניק לכם שליטה מוחלטת על פעילות הסוכן הקולי, החל ממעקב אנליטי מקיף ועד להגדרות תזמון מותאמות אישית.
          </p>

          <div className="dashboard-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '30px'
          }}>
            {/* Dashboard Card 1 - Analytics */}
            <div className="dashboard-showcase-card glass-card scroll-reveal-scale" style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '24px',
              borderRadius: '24px',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-glass)'
            }}>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'flex-end', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: '700', color: '#f9bb2b', margin: 0 }}>אנליטיקות וניהול שיחות בזמן אמת</h3>
                  <BarChart3 size={24} style={{ color: '#f9bb2b' }} />
                </div>
                <p style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: '1.6', textAlign: 'right', margin: 0 }}>
                  עקבו אחר סטטיסטיקות השיחות שלכם בכל רגע נתון. קבלו דוחות מפורטים על איכות המענה, זמני שיחה, סינון לידים חכם ואחוזי סגירת פגישות בעסק.
                </p>
              </div>
              <div style={{
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <img src={dashboardPreview} alt="דשבורד אנליטיקות Bot 10" style={{ width: '100%', display: 'block' }} loading="lazy" decoding="async" />
              </div>
            </div>

            {/* Dashboard Card 2 - Follow Up System */}
            <div className="dashboard-showcase-card glass-card scroll-reveal-scale" style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '24px',
              borderRadius: '24px',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-glass)'
            }}>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'flex-end', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: '700', color: '#f9bb2b', margin: 0 }}>מערך Follow-up וחוקיות חכמה</h3>
                  <RefreshCw size={24} style={{ color: '#f9bb2b' }} />
                </div>
                <p style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: '1.6', textAlign: 'right', margin: 0 }}>
                  מערכת חוקיות Follow-up מתקדמת עם שליטה מוחלטת על שעות וימי הפעילות (תזמונים מותאמים), הגדרת מרווחי ניסיונות חיוג מחדש, והשבתה אוטומטית מלאה בחגים ובשבתות.
                </p>
              </div>
              <div style={{
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <img src={combinedDashboard} alt="מערך Follow up מקיף Bot 10" style={{ width: '100%', display: 'block' }} loading="lazy" decoding="async" />
              </div>
            </div>
          </div>

          {/* AI Call & Customer Scoring + What We Specialize In */}
          <div style={{
            marginTop: '48px',
            background: 'linear-gradient(160deg, rgba(15, 23, 42, 0.85), rgba(8, 12, 24, 0.92))',
            border: '1px solid rgba(249, 187, 43, 0.28)',
            borderRadius: '22px',
            padding: '32px 24px',
            direction: 'rtl'
          }}>
            <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 28px' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '999px',
                background: 'rgba(249, 187, 43, 0.14)',
                border: '1px solid rgba(249, 187, 43, 0.35)',
                color: '#f9bb2b',
                fontSize: '0.86rem',
                fontWeight: 700,
                marginBottom: '12px'
              }}>
                <span>AI Insights &amp; Lead Scoring 0–100</span>
              </div>
              <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', fontWeight: 800, color: '#fff', margin: '0 0 12px' }}>
                ציון AI אוטומטי לכל שיחה ולקוח — ומומחיות שמייצרת מכירות
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#cbd5e1', margin: 0, lineHeight: 1.6 }}>
                כל שיחה מוקלטת, מתומללת ומקבלת ציון איכות אוטומטי (0–100 + סנטימנט חיובי/ניטרלי/שלילי) כדי שצוות המכירות שלכם יתמקד רק בלידים החמים ביותר.
              </p>
            </div>

            <div style={{
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
              marginBottom: '28px'
            }}>
              <img
                src={aiCallInsightsImg}
                alt="דשבורד ציוני שיחות ולקוחות AI - Bot 10"
                style={{ width: '100%', display: 'block' }}
              />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '16px',
              textAlign: 'right'
            }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '18px' }}>
                <h4 style={{ color: '#f9bb2b', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 6px' }}>✓ חיבור מלא לכל המערכות</h4>
                <p style={{ color: '#cbd5e1', fontSize: '0.93rem', margin: 0, lineHeight: 1.55 }}>
                  התממשקות דו-כיוונית לכל CRM, ERP, יומני פגישות, וואטסאפ, Zapier, Make ו-API מותאם — בלי עבודה ידנית.
                </p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '18px' }}>
                <h4 style={{ color: '#f9bb2b', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 6px' }}>✓ הבוט שנשמע הכי אנושי שיש</h4>
                <p style={{ color: '#cbd5e1', fontSize: '0.93rem', margin: 0, lineHeight: 1.55 }}>
                  תגובה תוך פחות משנייה (&lt; 1 שניה), צחוקים, רגשות, היסוסים, נשימות טבעיות, אינטונציה חמה, טיפול בקטיעות והתנגדויות בזמן אמת ושכפול קול אישי — אפס תחושה רובוטית.
                </p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '18px' }}>
                <h4 style={{ color: '#f9bb2b', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 6px' }}>✓ עבודה ישירה עם מומחים</h4>
                <p style={{ color: '#cbd5e1', fontSize: '0.93rem', margin: 0, lineHeight: 1.55 }}>
                  אתם לא לבד מול מערכת — אנחנו מאפיינים, כותבים תסריטי מכירה שיודעים לקרוא את השוק ומשפרים המרות באופן שוטף.
                </p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '18px' }}>
                <h4 style={{ color: '#f9bb2b', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 6px' }}>✓ ציון שיחה וייצוא לאקסל</h4>
                <p style={{ color: '#cbd5e1', fontSize: '0.93rem', margin: 0, lineHeight: 1.55 }}>
                  דירוג AI מיידי לכל שיחה ולקוח, האזנה בלחיצה, חיפוש לפי מספר טלפון וייצוא מלא לאקסל בלחיצת כפתור.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section >

      {/* Comparison Section */}
      {/* Comparison Section */}
      <section className="section comparison-section">
        <h2 className="section-title scroll-reveal">השוואה שקופה: Bot 10 מול נציג אנושי ומתחרים</h2>
        <div className="comparison-table-container">
          <table className="comparison-table">
            <thead>
              <tr>
                <th style={{ color: '#fefef9' }}>פרמטר</th>
                <th style={{ background: 'rgba(255,255,255,0.08)', color: '#cbd5e1' }}>נציג מוקד אנושי</th>
                <th style={{ background: 'rgba(239, 68, 68, 0.14)', color: '#fca5a5' }}>בוטים מתחרים (מוצר מדף)</th>
                <th style={{ background: 'rgba(249, 187, 43, 0.2)', color: '#f9bb2b', border: '1px solid #f9bb2b' }}>Bot 10 🏆 (תשתית ארגונית)</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr key={index}>
                  <td style={{ color: '#fefef9', fontWeight: 700 }}>{row.feature}</td>
                  <td className="human-cell" style={{ color: '#cbd5e1', background: 'rgba(255,255,255,0.04)' }}>{row.human}</td>
                  <td className="competitor-cell" style={{ color: '#fca5a5', background: 'rgba(239, 68, 68, 0.06)' }}>{row.competitor}</td>
                  <td className="bot-cell" style={{ color: '#fefef9', background: 'rgba(249, 187, 43, 0.08)', fontWeight: 700 }}>{row.bot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ textAlign: 'center', margin: '40px 0', width: '100%', display: 'flex', justifyContent: 'center' }}>
          נסו את המחשבון שלנו

          <Link
            to="/cost-calculator"
            style={{
              fontSize: '1rem',
              fontWeight: '700',
              color: '#f9bb2b',
              textDecoration: 'none',
              borderBottom: '2px solid #f9bb2b'
            }}
          >
            🤔 חישוב ROI - כמה תחסכו בחודש?
          </Link>
        </div>
      </section >

      <section id="demo-video" className="section who-is-it-for-section">
        <div className="content-wrapper">
          <h2 className="section-title scroll-reveal" style={{ marginBottom: '30px' }}>סרטון לדוגמא</h2>
          <div style={{ textAlign: 'center', margin: '40px 0', width: '100%', display: 'flex', justifyContent: 'center' }}>
            <LiteYouTubeEmbed videoId="6nNhLIcDXA0" title="שיחה בלייב עם הסוכן הקולי של Bot 10 בשכפול קול אישי" />
          </div>
        </div>
      </section >

      {/* Interactive Savings / ROI Calculator Widget */}
      <UpgradedRoiCalculator onCtaClick={handleCalculatorCta} />

      {/* Who is it for Section */}
      <section id="who-is-it-for" className="section who-is-it-for-section">
        <div className="content-wrapper">
          <h2 className="section-title scroll-reveal" style={{ marginBottom: '30px' }}>למי זה מתאים?</h2>
          <Users size={80} className="section-icon" />
          <p className="description">
            הפתרון שלנו בנוי בראש ובראשונה עבור <span className="highlight">ארגונים גדולים, חברות ביטוח ופיננסים, רשתות תיירות ומוקדי שירות ומכירות</span> המטפלים במאות עד אלפי שיחות בחודש ודורשים <span className="highlight">אבטחה, התאמה הנדסית מלאה</span> וחיסכון אמיתי בעלויות המוקד.
            בנוסף, אנו מלווים גם <span className="highlight">עסקים צומחים עתירי פניות</span> שרוצים לוודא שאף <span className="highlight">לקוח פוטנציאלי</span> לא נשאר ללא מענה.
          </p>
        </div>
      </section>

      {/* Scenario Flow Diagram Section */}
      <section className="section scroll-reveal" style={{ padding: '60px 20px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="section-title">איך זה עובד בפועל? תרשים זרימה</h2>
          <p style={{ maxWidth: '700px', margin: '0 auto 30px', fontSize: '1.2rem', color: '#cbd5e1' }}>
            הנה תיאור גרפי של תהליך ניהול השיחה והאינטגרציה של Bot 10 עם המערכות שלכם:
          </p>

          {/* Interactive tabs to choose scenario */}
          <div style={{
            display: 'inline-flex',
            background: 'rgba(15, 22, 42, 0.6)',
            padding: '6px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: '35px',
            gap: '8px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            <button
              className="diagram-tab-btn"
              onClick={() => handleDiagramChange('scenario1')}
              style={{
                padding: '12px 24px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: activeDiagram === 'scenario1' ? '800' : '500',
                fontSize: '1rem',
                fontFamily: 'inherit',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                background: activeDiagram === 'scenario1' ? '#1c7895' : 'transparent',
                color: activeDiagram === 'scenario1' ? '#fefef9' : '#94a3b8',
                boxShadow: activeDiagram === 'scenario1' ? '0 4px 15px rgba(28, 120, 149, 0.4)' : 'none',
              }}
            >
              תרחיש 1: שיחה נכנסת וטיפול בלידים
            </button>
            <button
              className="diagram-tab-btn"
              onClick={() => handleDiagramChange('scenario2')}
              style={{
                padding: '12px 24px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: activeDiagram === 'scenario2' ? '800' : '500',
                fontSize: '1rem',
                fontFamily: 'inherit',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                background: activeDiagram === 'scenario2' ? '#1c7895' : 'transparent',
                color: activeDiagram === 'scenario2' ? '#fefef9' : '#94a3b8',
                boxShadow: activeDiagram === 'scenario2' ? '0 4px 15px rgba(28, 120, 149, 0.4)' : 'none',
              }}
            >
              תרחיש 2: מעקב ושיחות יוצאות (Follow-up)
            </button>
            <button
              className="diagram-tab-btn"
              onClick={() => handleDiagramChange('scenario3')}
              style={{
                padding: '12px 24px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: activeDiagram === 'scenario3' ? '800' : '500',
                fontSize: '1rem',
                fontFamily: 'inherit',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                background: activeDiagram === 'scenario3' ? '#1c7895' : 'transparent',
                color: activeDiagram === 'scenario3' ? '#fefef9' : '#94a3b8',
                boxShadow: activeDiagram === 'scenario3' ? '0 4px 15px rgba(28, 120, 149, 0.4)' : 'none',
              }}
            >
              תרחיש 3: תיאום פגישות אוטומטי מ-CRM
            </button>
            <button
              className="diagram-tab-btn"
              onClick={() => handleDiagramChange('scenario4')}
              style={{
                padding: '12px 24px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: activeDiagram === 'scenario4' ? '800' : '500',
                fontSize: '1rem',
                fontFamily: 'inherit',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                background: activeDiagram === 'scenario4' ? '#1c7895' : 'transparent',
                color: activeDiagram === 'scenario4' ? '#fefef9' : '#94a3b8',
                boxShadow: activeDiagram === 'scenario4' ? '0 4px 15px rgba(28, 120, 149, 0.4)' : 'none',
              }}
            >
              תרחיש 4: ניתוב ומענה במרכזייה (IVR)
            </button>
          </div>

          {/* Diagram Slider Container with Right/Left Navigation Chevrons */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '1000px', margin: '0 auto', display: 'flex', alignItems: 'center' }}>
            <button
              className="diagram-arrow prev"
              onClick={handlePrevDiagram}
              aria-label="התרחיש הקודם"
            >
              <ChevronRight size={24} />
            </button>

            <div
              className="diagram-container-3d"
              style={{
                flex: 1,
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                border: '1px solid rgba(255,255,255,0.08)',
                background: 'rgba(15, 22, 42, 0.4)',
                padding: '20px'
              }}
            >
              <img
                src={
                  activeDiagram === 'scenario1' ? scenarioDiagram :
                    activeDiagram === 'scenario2' ? scenarioDiagram2 :
                      activeDiagram === 'scenario3' ? scenarioDiagram3 :
                        scenarioDiagram4
                }
                alt={
                  activeDiagram === 'scenario1' ? "תרשים זרימת שיחה של Bot 10 - שיחה נכנסת וטיפול בלידים" :
                    activeDiagram === 'scenario2' ? "תרשים זרימת שיחה של Bot 10 - מעקב ושיחות יוצאות (Follow-up)" :
                      activeDiagram === 'scenario3' ? "תרשים זרימת שיחה של Bot 10 - תיאום פגישות אוטומטי מלידים" :
                        "תרשים זרימת שיחה של Bot 10 - ניתוב שיחות ומענה במרכזייה"
                }
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  borderRadius: '14px',
                  transition: 'opacity 0.25s ease-in-out, transform 0.25s ease-in-out',
                  opacity: isTransitioning ? 0 : 1,
                  transform: isTransitioning ? 'scale(0.98)' : 'scale(1)'
                }}
              />
            </div>

            <button
              className="diagram-arrow next"
              onClick={handleNextDiagram}
              aria-label="התרחיש הבא"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section id="how-it-works" className="section how-it-works-section">
        <h2 className="section-title scroll-reveal">איך זה עובד? שותפות להצלחה</h2>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <img src={how_it} alt="תהליך העבודה" className="logo-image" style={{ maxHeight: '100px' }} loading="lazy" decoding="async" />
        </div>
        <div className="how-it-works-grid">
          {howItWorksSteps.map((step, index) => (
            <div className="how-it-works-card scroll-reveal" key={index} data-delay={`${index * 0.12}`}>
              <div className="how-it-works-icon-wrapper">
                <step.icon size={30} className="how-it-works-icon" />
                <span className="how-it-works-step-number">{index + 1}</span>
              </div>
              <h3 className="how-it-works-title">{step.title}</h3>
              <p className="how-it-works-description">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section (Moved above Pricing) */}
      <section id="services" className="section" style={{ position: 'relative' }}>
        <span id="solutions" style={{ position: 'absolute', top: '-90px', visibility: 'hidden' }}></span>
        <div className="services-card-container" style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '30px',
          padding: '60px 40px',
          margin: '0 auto 60px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          maxWidth: '1200px'
        }}>
          <h3 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            textAlign: 'center',
            marginBottom: '50px',
            color: '#fefef9'
          }}>
            השירותים שלנו
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '40px'
          }}>
            <div style={{ textAlign: 'center', padding: '10px' }}>
              <div className="service-icon-hover" style={{
                width: '80px', height: '80px', background: '#fef3c7', color: '#d97706',
                borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px'
              }}>
                <Star size={40} />
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '10px', color: '#fefef9' }}>
                הצעת מכירה / סינון לידים
              </h4>
              <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
                הבוט יבצע שיחות מכירה מקצועיות ויסנן לידים באיכות גבוהה עבורכם
              </p>
            </div>

            <div style={{ textAlign: 'center', padding: '10px' }}>
              <div className="service-icon-hover" style={{
                width: '80px', height: '80px', background: '#dbeafe', color: '#2563eb',
                borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px'
              }}>
                <Phone size={40} />
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '10px', color: '#fefef9' }}>
                מזכירה קולית
              </h4>
              <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
                קביעת פגישות, העברת הודעות וטיפול בפניות בסיסיות של לקוחות
              </p>
            </div>

            <div style={{ textAlign: 'center', padding: '10px' }}>
              <div className="service-icon-hover" style={{
                width: '80px', height: '80px', background: '#dcfce7', color: '#16a34a',
                borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px'
              }}>
                <MessageSquare size={40} />
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '10px', color: '#fefef9' }}>
                טיפול בהזמנות
              </h4>
              <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
                קבלת הזמנות מלקוחות, רישום פרטים והעברה למערכות הרלוונטיות
              </p>
            </div>

            <div style={{ textAlign: 'center', padding: '10px' }}>
              <div className="service-icon-hover" style={{
                width: '80px', height: '80px', background: '#f3e8ff', color: '#9333ea',
                borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px'
              }}>
                <Database size={40} />
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '10px', color: '#fefef9' }}>
                איסוף דאטה
              </h4>
              <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
                איסוף נתונים מלקוחות לפי הצרכים שלכם - מבסיסי ועד מפורט
              </p>
            </div>

            <div>
              <a href='#contact' >
                <img src={leaveDetailes} alt="השאר פרטים" className="leave-details-img" loading="lazy" decoding="async" />
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="section">
        <h2 className="section-title scroll-reveal" style={{ fontSize: '2.5rem' }}>
          מתממשק לכלים שאתם אוהבים
        </h2>
        <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '1.15rem', maxWidth: '750px', margin: '14px auto 0 auto' }} className="scroll-reveal">
          סנכרון מלא וחיבור בזמן אמת לכל מערכות ה-CRM, מסדי הנתונים וכלי האוטומציה המובילים
        </p>

        <div className="crm-section-container">
          <div className="crm-ambient-glow" />

          <div className="crm-floating-grid">
            {crmLogos.map((item, index) => (
              <div
                key={item.id}
                className="crm-card-wrapper scroll-reveal"
                data-delay={`${index * 0.1}`}
              >
                <div
                  className="crm-floating-card"
                  style={{
                    animation: item.floatAnim,
                  }}
                >
                  <div className="crm-logo-img-wrapper">
                    <img src={item.logo} alt={item.name} className="crm-logo-img" loading="lazy" decoding="async" />
                  </div>
                  <div className="crm-logo-title">{item.name}</div>
                  <div className="crm-logo-desc">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating Infinite Marquee Ticker */}
          {/* Floating Infinite Marquee Ticker */}
          <div className="crm-marquee-wrapper scroll-reveal">
            <div className="crm-marquee-track">
              {crmLogos.map((item, idx) => (
                <div key={`${item.id}-primary-${idx}`} className="crm-marquee-badge">
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 4, flexShrink: 0 }}>
                    <img src={item.logo} alt={item.name} className="crm-marquee-badge-img" loading="lazy" decoding="async" />
                  </div>
                  <span className="crm-marquee-badge-text">{item.name}</span>
                </div>
              ))}
              {crmLogos.map((item, idx) => (
                <div key={`${item.id}-dup-${idx}`} className="crm-marquee-badge" aria-hidden="true">
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 4, flexShrink: 0 }}>
                    <img src={item.logo} alt="" className="crm-marquee-badge-img" loading="lazy" decoding="async" />
                  </div>
                  <span className="crm-marquee-badge-text">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section">
        <h2 className="section-title scroll-reveal">מה הלקוחות אומרים?</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div style={{ color: '#f9bb2b', fontSize: '2rem', marginBottom: '10px' }}>★★★★★</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">{t.name}</div>
              <div className="testimonial-role">{t.role}</div>
            </div>
          ))}
        </div>
      </section>

      <PricingSection onSelectPlan={handleSelectPlan} />

      {/* Recordings Section */}
      <section id="recordings" className="section">
        <h2 className="section-title scroll-reveal">שמעו את הבוט שלנו בפעולה</h2>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <img src={record_image} alt="דוגמאות הקלטות" className="logo-image" style={{ maxHeight: '100px' }} loading="lazy" decoding="async" />
        </div>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '50px', maxWidth: '800px', margin: '0 auto 50px' }}>
          הקלטות אמיתיות במגוון קולות שהבוט שלנו מבצע. שימו לב לטבעיות ולמקצועיות.
        </p>

        {/* Next Generation Recordings Sub-section */}
        <div style={{
          maxWidth: '900px',
          margin: '0 auto 28px',
          padding: '18px 24px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, rgba(10, 118, 240, 0.14), rgba(249, 187, 43, 0.08))',
          border: '1px solid rgba(249, 187, 43, 0.35)',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'inline-block',
            padding: '4px 14px',
            borderRadius: '999px',
            background: 'rgba(249, 187, 43, 0.18)',
            color: '#f9bb2b',
            fontWeight: 700,
            fontSize: '0.88rem',
            marginBottom: '8px'
          }}>
            ⚡ הדור החדש של הסוכנים הקוליים
          </div>
          <h3 style={{
            margin: '0 0 6px',
            fontSize: '1.65rem',
            fontWeight: 800,
            color: '#fefef9'
          }}>
            הקלטות מהדור החדש
          </h3>
          <p style={{ margin: 0, color: '#cbd5e1', fontSize: '1rem' }}>
            שיחות מלאות ואמיתיות באיכות קול מתקדמת, אינטונציה טבעית והבנת הקשר בזמן אמת
          </p>
        </div>

        <div className="recordings-grid" style={{ marginBottom: '56px' }}>
          {nextGenRecordings.map((recording, index) => (
            <AudioPlayer
              key={`nextgen-${index}`}
              title={recording.title}
              description={recording.description}
              audioSrc={recording.audioSrc}
              badge={recording.badge}
              tags={recording.tags}
              style={{ animationDelay: `${index * 0.1 + 0.2}s` }}
              onTrackPlay={handleTrackPlay}
            />
          ))}
        </div>

        <h3 style={{
          textAlign: 'center',
          fontSize: '1.35rem',
          fontWeight: 700,
          color: '#e2e8f0',
          margin: '0 0 28px'
        }}>
          הקלטות נוספות במגוון תחומים
        </h3>

        <div className="recordings-grid">
          {recordings.map((recording, index) => (
            <AudioPlayer
              key={index}
              title={recording.title}
              description={recording.description}
              audioSrc={recording.audioSrc}
              badge={recording.badge}
              isFeatured={recording.isFeatured}
              tags={recording.tags}
              style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
              onTrackPlay={handleTrackPlay}
            />
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section faq-section">
        <h2 className="section-title scroll-reveal"> שאלות ותשובות </h2>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <img src={qa_logo} alt="שאלות נפוצות" className="logo-image" style={{ maxHeight: '80px' }} loading="lazy" decoding="async" />
        </div>
        <div className="faq-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqData.map((item, index) => (
            <details
              key={index}
              style={{ background: '#1e293b', color: '#fefef9', marginBottom: '10px', borderRadius: '10px', border: '1px solid #334155', padding: '14px 20px' }}
            >
              <summary
                style={{ fontFamily: 'IBM Plex Sans Hebrew', fontWeight: 'bold', fontSize: '1.15rem', cursor: 'pointer', listStyle: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}
              >
                <span>{item.question}</span>
                <ChevronDown size={20} style={{ color: '#f9bb2b', flexShrink: 0 }} />
              </summary>
              <p style={{ color: '#cbd5e1', marginTop: '12px', marginBottom: '4px', lineHeight: 1.65 }}>
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Keywords Section */}
      <IndustrySolutions />
      </main>

      <div className='footer'>
        <div id="about" className="about-content">
          <h2 className="section-title scroll-reveal">הסיפור שלנו</h2>

          <div className="about-story">
            <p>
              אנחנו ערן ומושיק, שני חברים שהכירו לגמרי במקרה בטיול אחרי צבא, התחברנו בזכות האהבה לחדשנות ורצון אחד פשוט - לעזור לבעלי עסקים להצליח!
            </p>
          </div>

          <div className="founders-section">
            <div className="founder-card">
              <h3 className="founder-name">ערן ציפל</h3>
              <p className="founder-description">
                מהנדס תעשייה וניהול עם ניסיון חוצה ארגונים בשיפור תהליכים והובלת פרויקטים, מנהל חברת שיווק שמלווה וחושפת עסקים בדיגיטל.
              </p>
            </div>

            <div className="founder-card">
              <h3 className="founder-name">מושיק ציוני</h3>
              <p className="founder-description">
                מפתח תוכנה ומומחה לאוטומציות. מפתח Full-Stack ומומחה NLP שבנה מערכות AI לחברות Fortune-500.
              </p>
            </div>
          </div>

          <div className="about-story">
            <p>
              במהלך הליווי השיווקי לעסקים הבנו את הכאב שחוזר שוב ושוב - לידים נופלים בין הכיסאות, לקוחות מאוכזבים לא זוכים למענה, זמן שווה כסף - והכול מתבזבז על משאבים לא יעילים.
              <strong> ככה נולד BOT10.</strong>
            </p>
          </div>

          <div className="mission-text">
            אנחנו מאמינים שהעתיד שייך למי שמאמין בשינוי ומוכן לאמץ אותו.
            <br />
            <strong>בואו נדבר, ונראה איך גם העסק שלכם יכול לגדול עם העוזר הקולי החכם שלנו</strong>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <section id="contact" className="section" style={{ padding: '80px 20px' }}>
        <LeadCaptureForm
          sourceSection="bottom_form"
          selectedPlan={selectedPlan}
          calculatorData={calculatorData}
          listenedRecordings={listenedRecordings}
          title="רוצים לשמוע איך Bot 10 יישמע בעסק שלכם? השאירו טלפון לשיחת אפיון והדגמה אישית"
          subtitle="אנחנו נכין תסריט ראשוני מותאם לעסק שלכם ונעלה מולכם לשיחת הדגמה קצרה ללא התחייבות."
          submitButtonText="תכינו לי הדגמה לעסק ודברו איתי ←"
        />
      </section>

      {/* Floating Sticky CTA */}
      {/* Floating Sticky CTA with Logo */}
      <div className="floating-talk-wrapper" style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '5px'
      }}>
        {/* Dial Logo */}
        {/* <div style={{
          width: '70px',
          height: '70px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '2px solid #f9bb2b',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          marginTop: '-40px',
          marginBottom: '5px',
          zIndex: 1001
        }}>
          <img
            src={diallogo}
            alt="Bot 10"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div> */}

        <a
          href="tel:+972526134734"
          className="floating-cta-sticky"
          style={{
            background: '#f9bb2b',
            color: '#080c16',
            padding: '12px 25px',
            borderRadius: '50px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            fontWeight: '700',
            transition: 'transform 0.3s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Phone size={24} />
          <span>דברו איתנו</span>
        </a>
      </div>

      {/* Footer */}
      <footer className="footer" style={{ padding: '60px 20px 40px', background: 'rgba(5, 12, 28, 0.95)', color: '#fefef9' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '35px' }}>
            <img src={updatedLogo} alt="לוגו Bot 10 - סוכני AI קוליים לעסקים" className="footer-logo" style={{ maxWidth: '180px', height: 'auto', marginBottom: '16px' }} loading="lazy" decoding="async" />
            <p style={{ fontSize: '1.05rem', opacity: '0.85', maxWidth: '650px', margin: '0 auto 24px', lineHeight: '1.6' }}>
              המהפכה בתקשורת עסקית בישראל. סוכן AI קולי חכם שמדבר בקול שלך, מנהל שיחות נכנסות ויוצאות, מסנן לידים ומתאם פגישות ביומן 24/7.
            </p>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '24px',
              flexWrap: 'wrap',
              fontSize: '0.95rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={18} color="#f9bb2b" />
                <a href="mailto:bot10.info@gmail.com" style={{ textDecoration: 'none', color: '#fefef9', opacity: 0.9 }}>
                  bot10.info@gmail.com
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={18} color="#f9bb2b" />
                <a href="tel:+972526134734" style={{ textDecoration: 'none', color: '#fefef9', opacity: 0.9 }}>
                  052-6134734
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Linkedin size={18} color="#f9bb2b" />
                <a href="https://www.linkedin.com/company/bot10-ai-voice-agents/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: '#fefef9', opacity: 0.9 }}>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* SEO Internal Links Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '30px',
            borderTop: '1px solid rgba(254, 254, 249, 0.1)',
            paddingTop: '35px',
            marginBottom: '35px',
            textAlign: 'right'
          }}>
            <div>
              <h4 style={{ color: '#f9bb2b', fontSize: '1.05rem', fontWeight: '700', marginBottom: '14px' }}>פתרונות AI לפי ענף</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li>
                  <Link to="/virtual-secretary" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem', transition: 'color 0.2s' }}>
                    מזכירה וירטואלית AI לעסקים
                  </Link>
                </li>
                <li>
                  <Link to="/insurance-finance" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem', transition: 'color 0.2s' }}>
                    סוכן AI לביטוח, משכנתאות ופיננסים
                  </Link>
                </li>
                <li>
                  <Link to="/real-estate" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem', transition: 'color 0.2s' }}>
                    סוכן AI לנדל״ן ותיווך נכסים
                  </Link>
                </li>
                <li>
                  <Link to="/clinics-lawyers" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem', transition: 'color 0.2s' }}>
                    סוכן AI למרפאות, רופאים ועו״ד
                  </Link>
                </li>
                <li>
                  <Link to="/outbound-sales" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem', transition: 'color 0.2s' }}>
                    מוקד מכירות ושיחות יוצאות Outbound
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 style={{ color: '#f9bb2b', fontSize: '1.05rem', fontWeight: '700', marginBottom: '14px' }}>מחשבוני ROI וחיסכון</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li>
                  <Link to="/roi-calculator" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem' }}>
                    מחשבון החזר השקעה (ROI) ושיחות שלא נענו
                  </Link>
                </li>
                <li>
                  <Link to="/cost-calculator" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem' }}>
                    מחשבון חיסכון בעלויות שכר ומענה אנושי
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 style={{ color: '#f9bb2b', fontSize: '1.05rem', fontWeight: '700', marginBottom: '14px' }}>מרכז ידע ומידע</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li>
                  <Link to="/blog" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem' }}>
                    בלוג ומאמרי בינה מלאכותית עסקית
                  </Link>
                </li>
                <li>
                  <Link to="/contactform" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem' }}>
                    יצירת קשר ותיאום הדגמה חיה
                  </Link>
                </li>
                <li>
                  <Link to="/accessibility" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem' }}>
                    הצהרת נגישות
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.92rem' }}>
                    מדיניות פרטיות
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div style={{
            borderTop: '1px solid rgba(254, 254, 249, 0.1)',
            paddingTop: '24px',
            textAlign: 'center',
            fontSize: '0.85rem',
            opacity: '0.7'
          }}>
            <p>© 2026 Bot 10 AI. כל הזכויות שמורות. | סוכני AI קוליים חכמים לעסקים בישראל</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA Bar */}
      <StickyMobileBar onOpenModal={() => handleOpenLeadModal('sticky_mobile_bar')} />

      {/* Conversion Lead Modal */}
      <LeadModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        sourceSection={leadModalSource}
        selectedPlan={selectedPlan}
        calculatorData={calculatorData}
        listenedRecordings={listenedRecordings}
      />    </div >
  );
}
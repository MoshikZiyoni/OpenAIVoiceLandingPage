import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  PhoneCall,
  PhoneOutgoing,
  Calendar,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Clock,
  TrendingUp,
  Play,
  Pause,
  Volume2,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Building2,
  Stethoscope,
  ShieldAlert,
  Scale,
  Wrench,
  Send
} from 'lucide-react';
import './EnglishLanding.css';

import updatedLogo from '../new_logo_white.webp?url';
import combinedDashboard from '../combined_dashboard.webp';
import aiCallInsightsImg from '../assets/ai_call_insights_dashboard.webp';
import enRealEstateDemo from '../assets/demos/en_real_estate_demo.mp3?url';
import enDentalDemo from '../assets/demos/en_dental_clinic_demo.mp3?url';
import esRealEstateDemo from '../assets/demos/es_real_estate_demo.mp3?url';
import esDentalDemo from '../assets/demos/es_dental_clinic_demo.mp3?url';
import hubspotLogo from '../CRM-LOGOS/hubspot.webp';
import salesforceLogo from '../CRM-LOGOS/salesforce.webp';
import mondayLogo from '../CRM-LOGOS/monday.webp';
import zapierLogo from '../CRM-LOGOS/Zapier.png';
import makeLogo from '../CRM-LOGOS/make.webp';
import googleSheetsLogo from '../CRM-LOGOS/google sheets.png';

const INTERNATIONAL_CRMS = [
  { name: 'HubSpot', logo: hubspotLogo },
  { name: 'Salesforce', logo: salesforceLogo },
  { name: 'Monday.com', logo: mondayLogo },
  { name: 'Zapier', logo: zapierLogo },
  { name: 'Make', logo: makeLogo },
  { name: 'Google Sheets', logo: googleSheetsLogo }
];

/**
 * Drop your future English/Spanish .mp3 files into src/ (or src/assets/) and import them above,
 * then replace `audioSrc: null` with the imported URL for each scenario.
 */
const AUDIO_DEMOS_BY_LANG = {
  en: [
    {
      id: 'real-estate-outbound',
      industry: 'Real Estate & Brokerage',
      tag: '5-Second Speed-to-Lead',
      title: 'Qualifying a Buyer Lead & Booking a Property Tour',
      description:
        'Outbound AI agent calls a Facebook/landing page lead within 5 seconds, verifies budget and pre-approval, and schedules a tour directly on the agent’s calendar.',
      audioSrc: enRealEstateDemo
    },
    {
      id: 'medical-dental-clinic',
      industry: 'Medical & Dental Clinics',
      tag: '24/7 Inbound Receptionist',
      title: 'Handling New Patient Intake & Calendar Scheduling',
      description:
        'Warm, empathetic AI receptionist answers after-hours calls, checks insurance/treatment type, and books the appointment without hold music.',
      audioSrc: enDentalDemo
    },
    {
      id: 'insurance-mortgage',
      industry: 'Insurance & Mortgage',
      tag: 'Lead Qualification',
      title: 'Pre-Qualifying Policy & Refinance Inquiries',
      description:
        'Collects coverage needs, loan amount, and contact details, filters out unqualified calls, and routes hot prospects with a full CRM summary.',
      audioSrc: null
    },
    {
      id: 'law-firm-intake',
      industry: 'Law Firms & Legal',
      tag: 'Discreet Intake 24/7',
      title: 'Urgent Legal Consultation Screening',
      description:
        'Captures case details calmly, screens by practice area, and books a consultation or transfers urgent matters to the on-call attorney.',
      audioSrc: null
    }
  ],
  es: [
    {
      id: 'real-estate-outbound',
      industry: 'Bienes Raíces e Inmobiliarias',
      tag: 'Llamada en 5 Segundos',
      title: 'Calificación de Compradores y Reserva de Visitas',
      description:
        'Nuestro agente de IA llama a cada nuevo lead en 5 segundos, verifica presupuesto y preaprobación, y agenda la visita directamente en tu calendario.',
      audioSrc: esRealEstateDemo
    },
    {
      id: 'medical-dental-clinic',
      industry: 'Clínicas Médicas y Dentales',
      tag: 'Recepcionista IA 24/7',
      title: 'Atención a Pacientes y Agendamiento Automático',
      description:
        'Recepcionista cálida y natural que atiende llamadas fuera de horario, consulta el tipo de tratamiento y agenda la cita sin esperas.',
      audioSrc: esDentalDemo
    },
    {
      id: 'insurance-mortgage',
      industry: 'Seguros e Hipotecas',
      tag: 'Calificación de Leads',
      title: 'Precalificación de Pólizas y Financiamiento',
      description:
        'Recopila necesidades de cobertura o monto hipotecario, filtra consultas no calificadas y envía un resumen completo al CRM.',
      audioSrc: null
    },
    {
      id: 'law-firm-intake',
      industry: 'Bufetes de Abogados',
      tag: 'Admisión Discreta 24/7',
      title: 'Filtro Inicial para Consultas Legales Urgentes',
      description:
        'Registra los detalles del caso con calma, clasifica por especialidad legal y agenda una consulta o transfiere urgencias al abogado de guardia.',
      audioSrc: null
    }
  ]
};

const CONTENT = {
  en: {
    meta: {
      title: 'Bot 10 | Done-For-You AI Voice Agents & 24/7 AI Receptionist for Business',
      description:
        'Stop missing high-value calls. Bot 10 builds custom, Done-For-You AI voice agents that answer 24/7, call web leads in 5 seconds, qualify prospects, and book directly into your CRM & calendar.',
      keywords:
        'AI voice agent, AI receptionist, done for you AI voice bot, outbound AI sales agent, 24/7 AI call answering, voice cloning for business, Bot 10',
      canonical: 'https://bot-10.com/en',
      ogLocale: 'en_US',
      ogTitle: 'Bot 10 | Done-For-You AI Voice Agents & 24/7 Receptionist',
      ogDescription:
        'Custom AI voice agents built for your business in 48 hours. Answer 100% of calls, qualify leads in 5 seconds, and sync directly with your CRM.'
    },
    nav: {
      capabilities: 'Capabilities',
      demos: 'Voice Demos',
      industries: 'Industries',
      roi: 'ROI Calculator',
      pricing: 'Pricing',
      faq: 'FAQ',
      cta: 'Book a Demo'
    },
    hero: {
      badge: '100% Done-For-You AI Voice Engineering',
      h1Prefix: 'The AI Voice Agent That ',
      h1Highlight: 'Sounds Human',
      h1Suffix: ', Calls Leads in 5 Seconds & Books Your Calendar 24/7',
      desc: 'No robotic IVR menus. No DIY prompt headaches. Our engineers build, train, and connect a custom AI voice agent to your phone line, calendar, and CRM in 48 hours.',
      ctaPrimary: 'Book a Live Custom Demo',
      ctaSecondary: 'Calculate Your ROI',
      trust: ['Live in 48 hours', 'Inbound & Outbound', '25+ Languages & Voice Cloning'],
      cardBadge: 'Real-Time Performance',
      cardTitle: 'Turn Every Missed Call Into a Booked Appointment',
      cardDesc:
        '85% of callers won’t leave a voicemail—they call your next competitor on Google. Bot 10 answers every call on the first ring and follows up with web leads in seconds.',
      stats: [
        { val: '5 sec', lbl: 'Outbound speed-to-lead' },
        { val: '24/7/365', lbl: 'Zero missed calls or hold time' },
        { val: 'Up to 70%', lbl: 'Lower staffing overhead' },
        { val: '48 hrs', lbl: 'Done-for-you launch time' }
      ],
      cardCta: 'Get a Custom Agent Built for Your Business'
    },
    crmLabel: 'Seamless Two-Way Sync With Your Existing Tech Stack',
    features: {
      badge: 'Built for Conversion',
      title: 'Everything a Top Receptionist & SDR Does—At Scale',
      subtitle:
        'Your Bot 10 agent handles hundreds of concurrent conversations without sick days, overtime, or missed follow-ups.',
      items: [
        {
          icon: PhoneCall,
          title: '24/7 Inbound Receptionist',
          desc: 'Answers immediately in a natural human voice, handles FAQs, screens spam, and routes urgent calls to the right person.'
        },
        {
          icon: PhoneOutgoing,
          title: '5-Second Outbound Speed-to-Lead',
          desc: 'Dials new Facebook, Google, and website leads seconds after they submit a form—qualifying and booking them while interest peaks.'
        },
        {
          icon: Calendar,
          title: 'Live Calendar Booking',
          desc: 'Checks real-time availability on Google Calendar or Outlook and confirms appointments directly while the prospect is on the line.'
        }
      ]
    },
    demos: {
      badge: 'Voice Demos',
      title: 'Hear How Bot 10 Handles Real Business Calls',
      subtitle:
        'Natural pacing, interruption handling, and accurate data capture tailored to your industry.',
      comingSoon: 'English sample uploading soon',
      hearLive: 'Hear Live Demo'
    },
    industries: {
      badge: 'Industry-Specific Scripts',
      title: 'Engineered for High-Value Service Businesses',
      subtitle:
        'We don’t hand you a blank template. We design your agent around your exact qualification rules and compliance needs.',
      items: [
        {
          icon: Building2,
          title: 'Real Estate & Property',
          desc: 'Call new leads in 5 seconds, qualify budget & timeline, and book property viewings automatically.'
        },
        {
          icon: Stethoscope,
          title: 'Medical & Dental Clinics',
          desc: 'Zero missed patient calls. 24/7 appointment booking, rescheduling, and automated reminders.'
        },
        {
          icon: ShieldAlert,
          title: 'Insurance & Finance',
          desc: 'Secure caller verification, policy/mortgage qualification, and instant two-way CRM logging.'
        },
        {
          icon: Scale,
          title: 'Law Firms & Agencies',
          desc: 'Professional, discreet client intake that filters practice areas and schedules paid consultations.'
        },
        {
          icon: PhoneOutgoing,
          title: 'Outbound Sales Teams',
          desc: 'Reactivate dormant CRM databases and qualify inbound form leads before competitors even dial.'
        },
        {
          icon: Wrench,
          title: 'Home & Field Services',
          desc: 'Capture emergency HVAC, plumbing, or roofing calls on the spot while your crew is in the field.'
        }
      ]
    },
    howItWorks: {
      badge: 'Zero Technical Effort',
      title: 'From Kickoff to Live Calls in 48 Hours',
      steps: [
        {
          step: 'STEP 01',
          title: 'Discovery & Script',
          desc: 'We map your call flows, qualification criteria, and brand tone in a 20-minute kickoff call.'
        },
        {
          step: 'STEP 02',
          title: 'Custom Build & Voice',
          desc: 'Our engineers train your AI agent, configure your voice or voice clone, and test edge cases.'
        },
        {
          step: 'STEP 03',
          title: 'CRM & Calendar Sync',
          desc: 'We connect your phone number, calendar, and CRM so every booked lead syncs automatically.'
        },
        {
          step: 'STEP 04',
          title: 'Go Live & Optimize',
          desc: 'Your agent answers 24/7 while we monitor transcripts and continuously refine conversion rates.'
        }
      ]
    },
    roi: {
      badge: 'Interactive ROI Estimator',
      title: 'How Much Revenue Are Missed Calls Costing You?',
      subtitle: 'Adjust the sliders to estimate your monthly revenue recovery and staffing savings in USD.',
      tabRevenue: 'Revenue Recovery (24/7)',
      tabSavings: 'Staff Cost Savings',
      monthlyInquiries: 'Monthly Inbound Calls & Leads',
      missedRate: 'Missed / After-Hours Rate',
      avgDealValue: 'Average Client / Deal Value',
      estRecovered: 'Estimated Monthly Recovered Revenue',
      callsAnswered: 'Calls answered instantly',
      extraDeals: 'Extra closed deals / mo',
      ctaRevenue: 'Capture This Revenue With Bot 10',
      leadsHandled: 'Monthly Calls / Leads Handled',
      hourlyCost: 'Receptionist / SDR Hourly Cost',
      estSavings: 'Estimated Monthly Labor Savings',
      hoursFreed: 'Team hours freed / mo',
      activeCoverage: 'Active coverage',
      ctaSavings: 'Automate My Phone Desk'
    },
    showcase: {
      badge: 'Command Center',
      title: 'Full Visibility Into Every Call, Transcript & Booked Meeting',
      subtitle:
        'Monitor live call recordings, AI qualification summaries, and instant calendar bookings from one clean dashboard.',
      urlLabel: 'app.bot-10.com/dashboard',
      pills: [
        'Live Call Recordings & Transcripts',
        'Real-Time Calendar Booking',
        'Two-Way CRM Sync'
      ]
    },
    insights: {
      badge: 'AI Call Scoring & Sales Intelligence',
      title: 'Automatic 0–100 Call & Customer Scoring—Built by Voice AI Specialists',
      subtitle:
        'Every call is recorded, transcribed, and scored automatically (Positive / Neutral / Negative) so your sales team focuses only on hot, high-intent leads.',
      urlLabel: 'app.bot-10.com/ai-insights',
      cards: [
        {
          title: 'Deep Integration With Every System',
          desc: 'Seamless two-way sync with HubSpot, Salesforce, Monday.com, ERPs, calendars, Zapier, Make, and custom APIs—zero manual data entry.'
        },
        {
          title: 'The Most Human-Sounding Voice Agent',
          desc: 'Natural breathing, pacing, interruption handling, and custom Voice Cloning so callers feel like they are speaking with your best rep.'
        },
        {
          title: 'Hands-On Experts Who Read the Market',
          desc: 'You work directly with Voice AI & sales specialists who design objection-handling scripts that actually close deals and adapt to your industry.'
        },
        {
          title: 'Real-Time AI Call & Lead Scoring (0–100)',
          desc: 'Instant sentiment insights, searchable call logs, inline audio playback, and 1-click Excel export to track team & campaign ROI.'
        }
      ]
    },
    pricing: {
      badge: 'Done-For-You Packages',
      title: 'Transparent USD Pricing Built for ROI',
      subtitle:
        'Every plan includes full engineering setup, script design, CRM integration, and ongoing founder-led optimization.',
      anchor: 'Save 85%+ vs. a $3,500/mo full-time receptionist',
      plans: [
        {
          id: 'start',
          name: 'Business Start',
          badge: null,
          target: 'For businesses ready to stop missing inbound calls & leads',
          priceDisplay: '$299 / month',
          priceSub: 'Includes 600 call minutes · One-time custom setup from $900',
          ctaText: 'Book a Discovery Call',
          featured: false,
          bullets: [
            'Natural 24/7 AI voice receptionist for inbound calls',
            'Lead qualification & live Google/Outlook calendar booking',
            'Dedicated local virtual phone number + full call transcripts',
            'Instant call summary to Email, Slack, or CRM',
            'Custom conversation script & engineering setup in 48 hours'
          ]
        },
        {
          id: 'pro',
          name: 'Pro AI & Voice Clone',
          badge: 'Most Popular',
          target: 'For high-volume teams needing outbound speed-to-lead & CRM sync',
          priceDisplay: '$399 / month',
          priceSub: 'Custom setup from $1,200 · Positive ROI from month one',
          ctaText: 'Get a Custom Demo',
          featured: true,
          bullets: [
            'Custom Voice Cloning of your founder or top sales rep',
            '5-second automated outbound calling for new web/ad leads',
            'Two-way CRM sync (HubSpot, Salesforce, Monday, Zapier, Make)',
            'Dynamic objection handling & smart follow-up workflows',
            'Real-time analytics dashboard & dedicated optimization'
          ]
        },
        {
          id: 'enterprise',
          name: 'Enterprise',
          badge: 'Multi-Location & Call Centers',
          target: 'For enterprises, call centers & multi-branch organizations',
          priceDisplay: 'Custom Pricing',
          priceSub: 'Tailored to your call volume, security & ERP stack',
          ctaText: 'Talk to Solutions Team',
          featured: false,
          bullets: [
            '5,000+ monthly minutes & unlimited concurrent calls',
            'Custom API/ERP integrations & strict compliance workflows',
            'Multi-language & multi-accent agent routing',
            'Dedicated engineering support & guaranteed SLA'
          ]
        }
      ]
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'Do I have to build or configure the AI bot myself?',
          a: 'No. Bot 10 is a 100% Done-For-You service. Our engineering team writes your scripts, trains the agent on your business knowledge base, connects your calendar and CRM, and launches everything within 48 hours.'
        },
        {
          q: 'Will callers realize they are speaking with an AI?',
          a: 'We use ultra-low-latency voice synthesis with natural pacing, breathing, and conversational turn-taking. Callers experience a warm, responsive conversation—not a robotic IVR menu.'
        },
        {
          q: 'How fast does the outbound agent call new leads?',
          a: 'Within 5 seconds of a prospect submitting a form on your website, Facebook/Instagram ad, or CRM—while they are still looking at your offer.'
        },
        {
          q: 'Which CRMs and calendars do you integrate with?',
          a: 'We integrate natively and via webhooks with HubSpot, Salesforce, Monday.com, Pipedrive, GoHighLevel, Google Calendar, Outlook, Zapier, Make, and custom REST APIs.'
        },
        {
          q: 'What languages and accents are supported?',
          a: 'We support fluent American, British, and Australian English, as well as Spanish, French, German, and 25+ additional languages with seamless switching.'
        }
      ]
    },
    contact: {
      badge: 'Book Your Demo',
      title: 'Ready to Hear Your Custom AI Voice Agent?',
      subtitle: 'Tell us about your business and we’ll prepare a tailored voice script and live demo call.',
      modalTitle: 'Book Your Custom AI Voice Demo',
      modalTitlePlan: 'Request Demo: ',
      modalSubtitle: 'Leave your details and our team will prepare a live demo tailored to your call flow.'
    },
    form: {
      fields: [
        'Real Estate & Brokerage',
        'Medical / Dental Clinic',
        'Insurance & Finance',
        'Law Firm / Legal',
        'Sales / Outbound Call Center',
        'Home & Field Services',
        'Other'
      ],
      nameLabel: 'Full Name *',
      namePlaceholder: 'Alex Morgan',
      emailLabel: 'Work Email *',
      emailPlaceholder: 'alex@company.com',
      phoneLabel: 'Phone / WhatsApp (with country code)',
      phonePlaceholder: '+1 (555) 234-5678',
      industryLabel: 'Industry',
      notesLabel: 'What should your AI voice agent handle? (Optional)',
      notesPlaceholder: 'e.g., Answer missed inbound calls, qualify leads, book into HubSpot/Google Calendar...',
      submit: 'Book My Custom AI Demo',
      sending: 'Sending...',
      trust: '100% Done-For-You · Custom built in 48 hours · No long-term lock-in',
      errName: 'Please enter your full name.',
      errEmail: 'Please enter a valid work email address.',
      errSubmit: 'Something went wrong. Please email us directly at bot10.info@gmail.com.',
      errNetwork: 'Network error. Please try again or email bot10.info@gmail.com.',
      successTitle: 'Thank you, ',
      successBody1: 'We received your request for ',
      successBody2: '. Our engineering team will reach out to ',
      successBody3: ' shortly with a custom demo script.',
      selectedPlanLabel: 'Selected plan: '
    },
    footer: {
      rights: 'Bot 10 AI · Global Done-For-You AI Voice Agents · bot10.info@gmail.com',
      enLabel: 'English (EN)',
      esLabel: 'Español (ES)',
      heLabel: 'Israel (HE)'
    }
  },
  es: {
    meta: {
      title: 'Bot 10 | Agentes de Voz IA Llave en Mano y Recepcionista 24/7 para Empresas',
      description:
        'Deja de perder llamadas y clientes. Bot 10 construye agentes de voz IA a medida que responden 24/7, llaman a tus leads en 5 segundos, califican prospectos y agendan citas en tu calendario y CRM.',
      keywords:
        'agente de voz IA, recepcionista virtual IA, bot de voz para empresas, agente de ventas IA, llamadas automáticas IA, clonación de voz, Bot 10',
      canonical: 'https://bot-10.com/es',
      ogLocale: 'es_ES',
      ogTitle: 'Bot 10 | Agentes de Voz IA a Medida y Recepcionista 24/7',
      ogDescription:
        'Agentes de voz IA creados para tu negocio en 48 horas. Atiende el 100% de llamadas, contacta leads en 5 segundos y sincroniza con tu CRM.'
    },
    nav: {
      capabilities: 'Funciones',
      demos: 'Demos de Voz',
      industries: 'Industrias',
      roi: 'Calculadora ROI',
      pricing: 'Precios',
      faq: 'Preguntas',
      cta: 'Agendar Demo'
    },
    hero: {
      badge: 'Ingeniería de Voz IA 100% Llave en Mano',
      h1Prefix: 'El Agente de Voz IA que ',
      h1Highlight: 'Suena Humano',
      h1Suffix: ', Llama a tus Leads en 5 Segundos y Agenda Citas 24/7',
      desc: 'Sin menús robóticos ni dolores de cabeza configurando prompts. Nuestros ingenieros diseñan, entrenan y conectan un agente de voz IA a tu teléfono, calendario y CRM en 48 horas.',
      ctaPrimary: 'Agendar Demo Personalizada',
      ctaSecondary: 'Calcular tu ROI',
      trust: ['Activo en 48 horas', 'Entrante y Saliente', '+25 Idiomas y Clonación de Voz'],
      cardBadge: 'Rendimiento en Tiempo Real',
      cardTitle: 'Convierte Cada Llamada Perdida en una Cita Confirmada',
      cardDesc:
        'El 85% de los clientes no deja buzón de voz: llama al siguiente competidor en Google. Bot 10 contesta al primer timbre y contacta leads web en segundos.',
      stats: [
        { val: '5 seg', lbl: 'Velocidad de llamada a leads' },
        { val: '24/7/365', lbl: 'Cero llamadas perdidas o esperas' },
        { val: 'Hasta 70%', lbl: 'Ahorro en costos operativos' },
        { val: '48 hrs', lbl: 'Implementación llave en mano' }
      ],
      cardCta: 'Solicitar un Agente a Medida para mi Negocio'
    },
    crmLabel: 'Sincronización Bidireccional con tus Herramientas Actuales',
    features: {
      badge: 'Diseñado para Convertir',
      title: 'Todo lo que Hace tu Mejor Recepcionista y SDR—a Escala',
      subtitle:
        'Tu agente de Bot 10 gestiona cientos de conversaciones simultáneas sin bajas, horas extra ni seguimientos olvidados.',
      items: [
        {
          icon: PhoneCall,
          title: 'Recepcionista IA 24/7',
          desc: 'Responde al instante con voz natural, resuelve preguntas frecuentes, filtra llamadas no deseadas y transfiere urgencias.'
        },
        {
          icon: PhoneOutgoing,
          title: 'Llamada Saliente en 5 Segundos',
          desc: 'Marca automáticamente a nuevos leads de Facebook, Google o tu web segundos después de que dejen sus datos.'
        },
        {
          icon: Calendar,
          title: 'Agendamiento en Vivo',
          desc: 'Consulta disponibilidad real en Google Calendar u Outlook y confirma citas directamente durante la llamada.'
        }
      ]
    },
    demos: {
      badge: 'Demos de Voz',
      title: 'Escucha Cómo Bot 10 Atiende Llamadas Reales',
      subtitle:
        'Ritmo natural, manejo de interrupciones y captura precisa de datos adaptada a tu sector.',
      comingSoon: 'Audio en español disponible muy pronto',
      hearLive: 'Solicitar Demo en Vivo'
    },
    industries: {
      badge: 'Guiones por Industria',
      title: 'Especializado en Empresas de Servicios de Alto Valor',
      subtitle:
        'No entregamos plantillas vacías. Entrenamos tu agente según tus reglas exactas de calificación y cumplimiento.',
      items: [
        {
          icon: Building2,
          title: 'Bienes Raíces e Inmobiliarias',
          desc: 'Llama a cada lead en 5 segundos, califica presupuesto y agenda visitas a propiedades automáticamente.'
        },
        {
          icon: Stethoscope,
          title: 'Clínicas Médicas y Dentales',
          desc: 'Cero llamadas perdidas. Reserva, reprogramación y recordatorios automáticos de citas 24/7.'
        },
        {
          icon: ShieldAlert,
          title: 'Seguros y Finanzas',
          desc: 'Verificación segura de identidad, calificación de pólizas o hipotecas y registro inmediato en CRM.'
        },
        {
          icon: Scale,
          title: 'Bufetes de Abogados',
          desc: 'Admisión profesional y discreta que filtra por área legal y agenda consultas calificadas.'
        },
        {
          icon: PhoneOutgoing,
          title: 'Equipos de Ventas Outbound',
          desc: 'Reactiva bases de datos antiguas y califica leads antes de que tu competencia siquiera marque.'
        },
        {
          icon: Wrench,
          title: 'Servicios Técnicos y Hogar',
          desc: 'Captura llamadas urgentes de climatización, plomería o reformas mientras tu equipo está en campo.'
        }
      ]
    },
    howItWorks: {
      badge: 'Cero Esfuerzo Técnico',
      title: 'De la Reunión Inicial a Llamadas en Vivo en 48 Horas',
      steps: [
        {
          step: 'PASO 01',
          title: 'Análisis y Guion',
          desc: 'Definimos tus flujos de llamada, criterios de filtro y tono de marca en una breve llamada de 20 minutos.'
        },
        {
          step: 'PASO 02',
          title: 'Construcción y Voz',
          desc: 'Nuestros ingenieros entrenan el agente, configuran la voz o clonación de voz y prueban cada escenario.'
        },
        {
          step: 'PASO 03',
          title: 'Conexión CRM y Agenda',
          desc: 'Conectamos tu número telefónico, calendario y CRM para que cada cita se sincronice automáticamente.'
        },
        {
          step: 'PASO 04',
          title: 'Lanzamiento y Mejora',
          desc: 'Tu agente atiende 24/7 mientras monitoreamos transcripciones y optimizamos la tasa de conversión.'
        }
      ]
    },
    roi: {
      badge: 'Calculadora de ROI',
      title: '¿Cuánto Dinero te Cuestan las Llamadas Perdidas?',
      subtitle: 'Ajusta los controles para estimar tus ingresos recuperados y el ahorro mensual en USD.',
      tabRevenue: 'Ingresos Recuperados (24/7)',
      tabSavings: 'Ahorro en Personal',
      monthlyInquiries: 'Llamadas y Leads Mensuales',
      missedRate: 'Porcentaje sin Respuesta / Fuera de Horario',
      avgDealValue: 'Valor Promedio por Cliente / Venta',
      estRecovered: 'Ingresos Mensuales Recuperados Estimados',
      callsAnswered: 'Llamadas atendidas al instante',
      extraDeals: 'Ventas adicionales / mes',
      ctaRevenue: 'Recuperar Estos Ingresos con Bot 10',
      leadsHandled: 'Llamadas / Leads Gestionados al Mes',
      hourlyCost: 'Costo por Hora de Recepción / SDR',
      estSavings: 'Ahorro Mensual Estimado en Nómina',
      hoursFreed: 'Horas liberadas del equipo / mes',
      activeCoverage: 'Cobertura activa',
      ctaSavings: 'Automatizar mi Atención Telefónica'
    },
    showcase: {
      badge: 'Centro de Control',
      title: 'Visibilidad Total de Cada Llamada, Transcripción y Cita',
      subtitle:
        'Supervisa grabaciones en vivo, resúmenes de calificación con IA y reservas directas en tu calendario desde un solo panel.',
      urlLabel: 'app.bot-10.com/dashboard',
      pills: [
        'Grabaciones y Transcripciones en Vivo',
        'Agendamiento en Tiempo Real',
        'Sincronización Bidireccional CRM'
      ]
    },
    insights: {
      badge: 'Puntuación IA e Inteligencia Comercial',
      title: 'Calificación Automática de 0 a 100 por Llamada y Cliente—Creado por Especialistas',
      subtitle:
        'Cada llamada se graba, transcribe y puntúa automáticamente (Positiva / Neutral / Negativa) para que tu equipo cierre los leads más calientes.',
      urlLabel: 'app.bot-10.com/ai-insights',
      cards: [
        {
          title: 'Integración Total con Cada Sistema',
          desc: 'Sincronización bidireccional con HubSpot, Salesforce, Monday.com, ERPs, calendarios, Zapier, Make y APIs a medida sin carga manual.'
        },
        {
          title: 'El Agente de Voz Más Humano del Mercado',
          desc: 'Respiración natural, pausas, manejo de interrupciones y clonación de voz para que tus clientes sientan una atención 100% humana.'
        },
        {
          title: 'Especialistas que Entienden tu Mercado y Ventas',
          desc: 'Trabajas directo con expertos en IA de voz y ventas que redactan guiones persuasivos para superar objeciones y cerrar más citas.'
        },
        {
          title: 'Puntuación IA de 0 a 100 en Tiempo Real',
          desc: 'Análisis de sentimiento al instante, historial filtrable por teléfono, reproductor de audio integrado y exportación a Excel en 1 clic.'
        }
      ]
    },
    pricing: {
      badge: 'Planes Llave en Mano',
      title: 'Precios Transparentes en USD Enfocados en Retorno',
      subtitle:
        'Cada plan incluye ingeniería completa, diseño de guiones, integración con CRM y optimización continua.',
      anchor: 'Ahorra +85% vs. una recepcionista de $3,500/mes',
      plans: [
        {
          id: 'start',
          name: 'Business Start',
          badge: null,
          target: 'Para negocios que quieren dejar de perder llamadas y clientes',
          priceDisplay: '$299 / mes',
          priceSub: 'Incluye 600 minutos · Implementación única desde $900',
          ctaText: 'Agendar Llamada de Diagnóstico',
          featured: false,
          bullets: [
            'Recepcionista de voz IA natural 24/7 para llamadas entrantes',
            'Calificación de leads y reserva en Google Calendar / Outlook',
            'Número virtual dedicado + transcripciones completas',
            'Resumen instantáneo a Email, Slack o CRM',
            'Guion e ingeniería personalizada lista en 48 horas'
          ]
        },
        {
          id: 'pro',
          name: 'Pro AI & Voice Clone',
          badge: 'Más Popular',
          target: 'Para equipos con alto volumen que necesitan llamadas salientes en 5 seg',
          priceDisplay: '$399 / mes',
          priceSub: 'Implementación desde $1,200 · ROI positivo desde el primer mes',
          ctaText: 'Solicitar Demo Personalizada',
          featured: true,
          bullets: [
            'Clonación de voz personalizada del fundador o mejor vendedor',
            'Llamada saliente automática en 5 segundos para nuevos leads',
            'Sincronización bidireccional CRM (HubSpot, Salesforce, Monday, Zapier, Make)',
            'Manejo dinámico de objeciones y flujos de seguimiento',
            'Panel de analíticas en tiempo real y optimización dedicada'
          ]
        },
        {
          id: 'enterprise',
          name: 'Enterprise',
          badge: 'Multisede y Call Centers',
          target: 'Para grandes empresas, call centers y organizaciones multisede',
          priceDisplay: 'Precio a Medida',
          priceSub: 'Adaptado a tu volumen de llamadas, seguridad y sistemas ERP',
          ctaText: 'Hablar con Ingeniería',
          featured: false,
          bullets: [
            'Más de 5,000 minutos mensuales y llamadas simultáneas ilimitadas',
            'Integraciones API/ERP a medida y cumplimiento estricto',
            'Enrutamiento multi-idioma y multi-acento',
            'Soporte de ingeniería dedicado y SLA garantizado'
          ]
        }
      ]
    },
    faq: {
      title: 'Preguntas Frecuentes',
      items: [
        {
          q: '¿Tengo que construir o configurar el bot por mi cuenta?',
          a: 'No. Bot 10 es un servicio 100% Llave en Mano (Done-For-You). Nuestro equipo escribe los guiones, entrena al agente, conecta tu calendario y CRM, y lo deja funcionando en 48 horas.'
        },
        {
          q: '¿Los clientes notarán que hablan con una inteligencia artificial?',
          a: 'Utilizamos síntesis de voz de latencia ultrabaja con pausas naturales, respiración y turnos de conversación reales. Tus clientes viven una conversación fluida, no un menú robótico.'
        },
        {
          q: '¿Qué tan rápido llama el agente a los nuevos leads?',
          a: 'En menos de 5 segundos desde que el prospecto envía un formulario en tu web, anuncio de Facebook/Instagram o CRM.'
        },
        {
          q: '¿Con qué CRMs y calendarios se integra?',
          a: 'Nos integramos de forma nativa y vía webhooks con HubSpot, Salesforce, Monday.com, Pipedrive, GoHighLevel, Google Calendar, Outlook, Zapier, Make y APIs REST propias.'
        },
        {
          q: '¿Qué idiomas y acentos soporta?',
          a: 'Soportamos español neutro, latinoamericano y de España, además de inglés (EE. UU., Reino Unido, Australia), francés, alemán y más de 25 idiomas.'
        }
      ]
    },
    contact: {
      badge: 'Agenda tu Demo',
      title: '¿Listo para Escuchar tu Agente de Voz IA?',
      subtitle: 'Cuéntanos sobre tu negocio y prepararemos un guion personalizado con una llamada de demostración en vivo.',
      modalTitle: 'Agenda tu Demo Personalizada',
      modalTitlePlan: 'Solicitar Demo: ',
      modalSubtitle: 'Déjanos tus datos y nuestro equipo preparará una demo adaptada a tu flujo de llamadas.'
    },
    form: {
      fields: [
        'Bienes Raíces e Inmobiliaria',
        'Clínica Médica / Dental',
        'Seguros y Finanzas',
        'Bufete de Abogados',
        'Ventas / Call Center Outbound',
        'Servicios Técnicos y Hogar',
        'Otro'
      ],
      nameLabel: 'Nombre Completo *',
      namePlaceholder: 'Carlos Mendoza',
      emailLabel: 'Correo Corporativo *',
      emailPlaceholder: 'carlos@empresa.com',
      phoneLabel: 'Teléfono / WhatsApp (con código de país)',
      phonePlaceholder: '+34 612 345 678',
      industryLabel: 'Industria',
      notesLabel: '¿Qué debe gestionar tu agente de voz IA? (Opcional)',
      notesPlaceholder: 'Ej.: Contestar llamadas perdidas, calificar leads, agendar en HubSpot/Google Calendar...',
      submit: 'Solicitar mi Demo Personalizada',
      sending: 'Enviando...',
      trust: '100% Llave en Mano · Listo en 48 horas · Sin permanencia forzosa',
      errName: 'Por favor ingresa tu nombre completo.',
      errEmail: 'Por favor ingresa un correo electrónico válido.',
      errSubmit: 'Ocurrió un error. Escríbenos directamente a bot10.info@gmail.com.',
      errNetwork: 'Error de conexión. Inténtalo de nuevo o escribe a bot10.info@gmail.com.',
      successTitle: '¡Gracias, ',
      successBody1: 'Recibimos tu solicitud para ',
      successBody2: '. Nuestro equipo de ingeniería se pondrá en contacto contigo en ',
      successBody3: ' muy pronto con un guion de demostración.',
      selectedPlanLabel: 'Plan seleccionado: '
    },
    footer: {
      rights: 'Bot 10 AI · Agentes de Voz IA Llave en Mano · bot10.info@gmail.com',
      enLabel: 'English (EN)',
      esLabel: 'Español (ES)',
      heLabel: 'Israel (HE)'
    }
  }
};

function AudioDemoCard({ demo, tDemos, onBookDemo }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  const formatTime = (sec) => {
    if (!sec || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
    setProgress(ratio * 100);
  };

  return (
    <div className="en-audio-card">
      <div>
        <div className="en-audio-top">
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#7dd3fc' }}>
            {demo.industry}
          </span>
          <span className="en-audio-tag">{demo.tag}</span>
        </div>
        <h3 style={{ fontSize: '1.14rem', fontWeight: 700, margin: '12px 0 8px', color: '#fff' }}>
          {demo.title}
        </h3>
        <p style={{ fontSize: '0.92rem', color: '#94a3b8', margin: 0 }}>{demo.description}</p>
      </div>

      {demo.audioSrc ? (
        <div className="en-audio-player-bar">
          <button
            type="button"
            className="en-play-btn"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: '2px' }} />}
          </button>
          <div className="en-progress-track" onClick={handleSeek} title="Click to seek">
            <div className="en-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span style={{ fontSize: '0.78rem', color: '#cbd5e1', minWidth: '72px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <Volume2 size={16} color="#94a3b8" />
          <audio
            ref={audioRef}
            src={demo.audioSrc}
            preload="metadata"
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
            onTimeUpdate={(e) => {
              const el = e.currentTarget;
              setCurrentTime(el.currentTime);
              if (el.duration) {
                setDuration(el.duration);
                setProgress((el.currentTime / el.duration) * 100);
              }
            }}
            onEnded={() => {
              setIsPlaying(false);
              setProgress(0);
              setCurrentTime(0);
            }}
          />
        </div>
      ) : (
        <div className="en-audio-placeholder">
          <span>{tDemos.comingSoon}</span>
          <button type="button" onClick={() => onBookDemo(`Audio Request: ${demo.industry}`)}>
            {tDemos.hearLive}
          </button>
        </div>
      )}
    </div>
  );
}

function InternationalLeadForm({ lang, tForm, sourceSection, selectedPlan, calculatorData, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessField: tForm.fields[0],
    notes: ''
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, businessField: tForm.fields[0] }));
  }, [lang, tForm.fields]);

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim()) {
      setErrorMsg(tForm.errName);
      return;
    }
    if (!isValidEmail(formData.email)) {
      setErrorMsg(tForm.errEmail);
      return;
    }

    setIsSubmitting(true);
    const payload = {
      language: lang,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim() || 'Not provided',
      businessField: formData.businessField,
      notes: formData.notes.trim() || 'None',
      selectedPlan: selectedPlan || 'General Inquiry',
      sourceSection: sourceSection || `${lang}_landing`,
      calculatorData: calculatorData ? JSON.stringify(calculatorData) : 'Not used',
      marketingConsent: marketingConsent ? 'Opted in to marketing' : 'No marketing opt-in',
      submittedAt: new Date().toISOString(),
      pageUrl: typeof window !== 'undefined' ? window.location.href : `https://bot-10.com/${lang}`
    };

    try {
      const res = await fetch('https://formspree.io/f/xpwrjdyl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setIsSubmitted(true);
        if (onSuccess) onSuccess();
      } else {
        setErrorMsg(tForm.errSubmit);
      }
    } catch (err) {
      setErrorMsg(tForm.errNetwork);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div style={{ textAlign: 'center', padding: '24px 12px' }}>
        <CheckCircle2 size={52} color="#10b981" style={{ marginBottom: '14px' }} />
        <h3 style={{ fontSize: '1.45rem', margin: '0 0 10px', color: '#fff' }}>
          {tForm.successTitle}{formData.name}!
        </h3>
        <p style={{ color: '#cbd5e1', margin: '0 0 14px' }}>
          {tForm.successBody1}<strong>{formData.businessField}</strong>{tForm.successBody2}
          <strong>{formData.email}</strong>{tForm.successBody3}
        </p>
        {selectedPlan && (
          <div style={{ color: '#f9bb2b', fontWeight: 600, fontSize: '0.92rem' }}>
            {tForm.selectedPlanLabel}{selectedPlan}
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="en-form-grid">
        <div className="en-field">
          <label htmlFor={`${lang}-name`}>{tForm.nameLabel}</label>
          <input
            id={`${lang}-name`}
            type="text"
            placeholder={tForm.namePlaceholder}
            value={formData.name}
            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            required
          />
        </div>
        <div className="en-field">
          <label htmlFor={`${lang}-email`}>{tForm.emailLabel}</label>
          <input
            id={`${lang}-email`}
            type="email"
            placeholder={tForm.emailPlaceholder}
            value={formData.email}
            onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
            required
          />
        </div>
      </div>

      <div className="en-form-grid">
        <div className="en-field">
          <label htmlFor={`${lang}-phone`}>{tForm.phoneLabel}</label>
          <input
            id={`${lang}-phone`}
            type="tel"
            placeholder={tForm.phonePlaceholder}
            value={formData.phone}
            onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
          />
        </div>
        <div className="en-field">
          <label htmlFor={`${lang}-industry`}>{tForm.industryLabel}</label>
          <select
            id={`${lang}-industry`}
            value={formData.businessField}
            onChange={(e) => setFormData((p) => ({ ...p, businessField: e.target.value }))}
          >
            {tForm.fields.map((field) => (
              <option key={field} value={field}>
                {field}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="en-field">
        <label htmlFor={`${lang}-notes`}>{tForm.notesLabel}</label>
        <textarea
          id={`${lang}-notes`}
          rows={3}
          placeholder={tForm.notesPlaceholder}
          value={formData.notes}
          onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
        />
      </div>

      <label className="lead-consent-label" style={{ marginBottom: '14px', textAlign: 'left' }}>
        <input
          type="checkbox"
          className="lead-consent-checkbox"
          checked={marketingConsent}
          onChange={(e) => setMarketingConsent(e.target.checked)}
        />
        <span>
          {lang === 'es'
            ? 'Acepto recibir actualizaciones, ofertas y contenido comercial de BOT10 por correo electrónico o mensajería (opcional, puedes darte de baja en cualquier momento).'
            : 'I agree to receive updates, offers, and marketing communications from BOT10 via email or messaging (optional, unsubscribe anytime).'}
        </span>
      </label>

      {errorMsg && <div className="en-error-text" style={{ marginBottom: '12px' }}>{errorMsg}</div>}

      <button
        type="submit"
        className="en-btn-primary"
        style={{ width: '100%' }}
        disabled={isSubmitting}
      >
        <Send size={18} />
        <span>{isSubmitting ? tForm.sending : tForm.submit}</span>
      </button>

      <p className="lead-privacy-notice" style={{ marginTop: '12px' }}>
        {lang === 'es' ? (
          <>El envío de tus datos es voluntario para atender tu solicitud conforme a nuestra <Link to="/privacy">Política de Privacidad</Link>.</>
        ) : (
          <>Submitting your details is voluntary and used to handle your inquiry in accordance with our <Link to="/privacy">Privacy Policy</Link>.</>
        )}
      </p>

      <div
        style={{
          marginTop: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontSize: '0.84rem',
          color: '#94a3b8'
        }}
      >
        <ShieldCheck size={16} color="#10b981" />
        <span>{tForm.trust}</span>
      </div>
    </form>
  );
}

export default function InternationalLanding({ lang = 'en' }) {
  const safeLang = lang === 'es' ? 'es' : 'en';
  const t = CONTENT[safeLang];
  const audioDemos = AUDIO_DEMOS_BY_LANG[safeLang];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // ROI Calculator State (USD)
  const [roiTab, setRoiTab] = useState('revenue');
  const [monthlyInquiries, setMonthlyInquiries] = useState(250);
  const [missedRate, setMissedRate] = useState(25);
  const [avgDealValue, setAvgDealValue] = useState(800);
  const [leadsForSavings, setLeadsForSavings] = useState(350);
  const [hourlyWage, setHourlyWage] = useState(25);

  const [modalState, setModalState] = useState({
    isOpen: false,
    source: 'hero_cta',
    plan: null,
    calcData: null
  });

  useEffect(() => {
    const prevLang = document.documentElement.lang;
    const prevDir = document.documentElement.dir;
    const prevBodyDir = document.body.style.direction;

    document.documentElement.lang = safeLang;
    document.documentElement.dir = 'ltr';
    document.body.style.direction = 'ltr';
    window.scrollTo(0, 0);

    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.documentElement.lang = prevLang || 'he';
      document.documentElement.dir = prevDir || 'rtl';
      document.body.style.direction = prevBodyDir;
    };
  }, [safeLang]);

  const missedCalls = Math.round(monthlyInquiries * (missedRate / 100));
  const recoveredDeals = Math.max(1, Math.round(missedCalls * 0.2));
  const addedRevenue = recoveredDeals * avgDealValue;

  const hoursSaved = Math.max(1, Math.round((leadsForSavings * 3.5) / 60));
  const monthlySavings = Math.round(hoursSaved * hourlyWage * 1.25);

  const openModal = (source, plan = null, calcData = null) => {
    setModalState({ isOpen: true, source, plan, calcData });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const formatNum = (n) => n.toLocaleString('en-US');

  return (
    <div className="en-landing" dir="ltr">
      <Helmet>
        <html lang={safeLang} dir="ltr" />
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="keywords" content={t.meta.keywords} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href={t.meta.canonical} />
        <link rel="alternate" hrefLang="en" href="https://bot-10.com/en" />
        <link rel="alternate" hrefLang="es" href="https://bot-10.com/es" />
        <link rel="alternate" hrefLang="he-IL" href="https://bot-10.com/" />
        <link rel="alternate" hrefLang="x-default" href="https://bot-10.com/" />
        <meta property="og:title" content={t.meta.ogTitle} />
        <meta property="og:description" content={t.meta.ogDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={t.meta.canonical} />
        <meta property="og:image" content="https://bot-10.com/logo-og.jpg" />
        <meta property="og:locale" content={t.meta.ogLocale} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <div className="en-ambient-bg">
        <div className="en-glow-1" />
        <div className="en-glow-2" />
        <div className="en-glow-3" />
      </div>

      {/* Header */}
      <header className={`en-header ${isScrolled ? 'scrolled' : ''}`}>
        <Link to={`/${safeLang}`} className="en-brand" aria-label="Bot 10 Home">
          <img src={updatedLogo} alt="Bot 10 AI Voice Agents" />
        </Link>

        <nav className="en-nav">
          <ul className={`en-nav-links ${isMenuOpen ? 'open' : ''}`}>
            <li><a href="#features" onClick={() => setIsMenuOpen(false)}>{t.nav.capabilities}</a></li>
            <li><a href="#demos" onClick={() => setIsMenuOpen(false)}>{t.nav.demos}</a></li>
            <li><a href="#industries" onClick={() => setIsMenuOpen(false)}>{t.nav.industries}</a></li>
            <li><a href="#roi-calculator" onClick={() => setIsMenuOpen(false)}>{t.nav.roi}</a></li>
            <li><a href="#pricing" onClick={() => setIsMenuOpen(false)}>{t.nav.pricing}</a></li>
            <li><a href="#faq" onClick={() => setIsMenuOpen(false)}>{t.nav.faq}</a></li>
          </ul>
        </nav>

        <div className="en-header-actions">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Link
              to="/en"
              className="en-lang-pill"
              style={safeLang === 'en' ? { borderColor: '#f9bb2b', color: '#f9bb2b' } : undefined}
            >
              EN
            </Link>
            <Link
              to="/es"
              className="en-lang-pill"
              style={safeLang === 'es' ? { borderColor: '#f9bb2b', color: '#f9bb2b' } : undefined}
            >
              ES
            </Link>
            <Link to="/" className="en-lang-pill">
              HE
            </Link>
          </div>
          <button
            type="button"
            className="en-nav-cta"
            onClick={() => openModal('header_cta')}
          >
            <span>{t.nav.cta}</span>
          </button>
          <button
            type="button"
            className="en-mobile-toggle"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="en-hero">
        <div className="en-hero-grid">
          <div>
            <div className="en-pill-badge gold">
              <Sparkles size={15} />
              <span>{t.hero.badge}</span>
            </div>
            <h1 className="en-hero-h1">
              {t.hero.h1Prefix}
              <span>{t.hero.h1Highlight}</span>
              {t.hero.h1Suffix}
            </h1>
            <p className="en-hero-desc">{t.hero.desc}</p>
            <div className="en-hero-cta-row">
              <button
                type="button"
                className="en-btn-primary"
                onClick={() => openModal('hero_primary')}
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight size={18} />
              </button>
              <a href="#roi-calculator" className="en-btn-secondary">
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>
            <div className="en-hero-trust-list">
              {t.hero.trust.map((item) => (
                <span key={item} className="en-hero-trust-item">
                  <CheckCircle2 size={16} /> {item}
                </span>
              ))}
            </div>
          </div>

          <div className="en-hero-card">
            <div className="en-hero-card-badge">
              <Zap size={14} />
              <span>{t.hero.cardBadge}</span>
            </div>
            <h3>{t.hero.cardTitle}</h3>
            <p>{t.hero.cardDesc}</p>
            <div className="en-stat-grid">
              {t.hero.stats.map((st) => (
                <div key={st.lbl} className="en-stat-box">
                  <div className="en-stat-val">{st.val}</div>
                  <div className="en-stat-lbl">{st.lbl}</div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="en-btn-secondary"
              style={{ width: '100%' }}
              onClick={() => openModal('hero_card_cta')}
            >
              <PhoneCall size={17} />
              <span>{t.hero.cardCta}</span>
            </button>
          </div>
        </div>
      </section>

      {/* International CRM Strip */}
      <section className="en-crm-strip" aria-label="CRM Integrations">
        <div className="en-crm-label">{t.crmLabel}</div>
        <div className="en-crm-logos">
          {INTERNATIONAL_CRMS.map((crm) => (
            <div key={crm.name} className="en-crm-item">
              <img src={crm.logo} alt={crm.name} />
              <span>{crm.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section id="features" className="en-section">
        <div className="en-container">
          <div className="en-section-header">
            <div className="en-pill-badge">
              <Zap size={15} />
              <span>{t.features.badge}</span>
            </div>
            <h2 className="en-section-title">{t.features.title}</h2>
            <p className="en-section-subtitle">{t.features.subtitle}</p>
          </div>

          <div className="en-grid-3">
            {t.features.items.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="en-card">
                  <div className="en-icon-box"><Icon size={22} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product & Dashboard Showcase */}
      <section className="en-section">
        <div className="en-container">
          <div className="en-section-header">
            <div className="en-pill-badge">
              <Sparkles size={15} />
              <span>{t.showcase.badge}</span>
            </div>
            <h2 className="en-section-title">{t.showcase.title}</h2>
            <p className="en-section-subtitle">{t.showcase.subtitle}</p>
          </div>

          <div className="en-showcase-frame">
            <div className="en-showcase-topbar">
              <div className="en-showcase-dots">
                <span style={{ background: '#ef4444' }} />
                <span style={{ background: '#f59e0b' }} />
                <span style={{ background: '#10b981' }} />
              </div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>
                {t.showcase.urlLabel}
              </div>
              <div style={{ width: '48px' }} />
            </div>
            <img
              src={combinedDashboard}
              alt="Bot 10 AI Voice Dashboard"
              className="en-showcase-img"
            />
          </div>

          <div className="en-showcase-pills">
            {t.showcase.pills.map((pill) => (
              <div key={pill} className="en-showcase-pill">
                <CheckCircle2 size={16} />
                <span>{pill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Call & Customer Scoring + Specialization */}
      <section className="en-section" style={{ paddingTop: '20px' }}>
        <div className="en-container">
          <div className="en-section-header">
            <div className="en-pill-badge gold">
              <TrendingUp size={15} />
              <span>{t.insights.badge}</span>
            </div>
            <h2 className="en-section-title">{t.insights.title}</h2>
            <p className="en-section-subtitle">{t.insights.subtitle}</p>
          </div>

          <div className="en-showcase-frame" style={{ marginBottom: '36px' }}>
            <div className="en-showcase-topbar">
              <div className="en-showcase-dots">
                <span style={{ background: '#ef4444' }} />
                <span style={{ background: '#f59e0b' }} />
                <span style={{ background: '#10b981' }} />
              </div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>
                {t.insights.urlLabel}
              </div>
              <div style={{ width: '48px' }} />
            </div>
            <img
              src={aiCallInsightsImg}
              alt="Bot 10 AI Call & Customer Scoring Dashboard"
              className="en-showcase-img"
            />
          </div>

          <div className="en-grid-2">
            {t.insights.cards.map((card) => (
              <div key={card.title} className="en-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <CheckCircle2 size={20} color="#10b981" />
                  <h3 style={{ margin: 0 }}>{card.title}</h3>
                </div>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audio Demos */}
      <section id="demos" className="en-section" style={{ background: 'rgba(12, 18, 36, 0.35)' }}>
        <div className="en-container">
          <div className="en-section-header">
            <div className="en-pill-badge gold">
              <Volume2 size={15} />
              <span>{t.demos.badge}</span>
            </div>
            <h2 className="en-section-title">{t.demos.title}</h2>
            <p className="en-section-subtitle">{t.demos.subtitle}</p>
          </div>

          <div className="en-grid-2">
            {audioDemos.map((demo) => (
              <AudioDemoCard
                key={demo.id}
                demo={demo}
                tDemos={t.demos}
                onBookDemo={(planNote) => openModal('audio_demo', planNote)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="en-section">
        <div className="en-container">
          <div className="en-section-header">
            <div className="en-pill-badge">
              <Building2 size={15} />
              <span>{t.industries.badge}</span>
            </div>
            <h2 className="en-section-title">{t.industries.title}</h2>
            <p className="en-section-subtitle">{t.industries.subtitle}</p>
          </div>

          <div className="en-grid-3">
            {t.industries.items.map((ind) => {
              const Icon = ind.icon;
              return (
                <div key={ind.title} className="en-card">
                  <div className="en-icon-box"><Icon size={22} /></div>
                  <h3>{ind.title}</h3>
                  <p>{ind.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="en-section" style={{ background: 'rgba(12, 18, 36, 0.35)' }}>
        <div className="en-container">
          <div className="en-section-header">
            <div className="en-pill-badge gold">
              <Clock size={15} />
              <span>{t.howItWorks.badge}</span>
            </div>
            <h2 className="en-section-title">{t.howItWorks.title}</h2>
          </div>

          <div className="en-grid-4">
            {t.howItWorks.steps.map((s) => (
              <div key={s.step} className="en-card">
                <div style={{ color: '#f9bb2b', fontWeight: 800, marginBottom: '8px' }}>{s.step}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section id="roi-calculator" className="en-section">
        <div className="en-container">
          <div className="en-section-header">
            <div className="en-pill-badge gold">
              <TrendingUp size={15} />
              <span>{t.roi.badge}</span>
            </div>
            <h2 className="en-section-title">{t.roi.title}</h2>
            <p className="en-section-subtitle">{t.roi.subtitle}</p>
          </div>

          <div className="en-roi-box">
            <div className="en-roi-tabs">
              <button
                type="button"
                className={`en-roi-tab ${roiTab === 'revenue' ? 'active' : ''}`}
                onClick={() => setRoiTab('revenue')}
              >
                <TrendingUp size={17} />
                <span>{t.roi.tabRevenue}</span>
              </button>
              <button
                type="button"
                className={`en-roi-tab ${roiTab === 'savings' ? 'active' : ''}`}
                onClick={() => setRoiTab('savings')}
              >
                <Clock size={17} />
                <span>{t.roi.tabSavings}</span>
              </button>
            </div>

            {roiTab === 'revenue' ? (
              <div className="en-roi-grid">
                <div>
                  <div className="en-slider-group">
                    <div className="en-slider-label">
                      <span>{t.roi.monthlyInquiries}</span>
                      <strong>{formatNum(monthlyInquiries)}</strong>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="2000"
                      step="25"
                      value={monthlyInquiries}
                      onChange={(e) => setMonthlyInquiries(Number(e.target.value))}
                    />
                  </div>
                  <div className="en-slider-group">
                    <div className="en-slider-label">
                      <span>{t.roi.missedRate}</span>
                      <strong>{missedRate}%</strong>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="60"
                      step="5"
                      value={missedRate}
                      onChange={(e) => setMissedRate(Number(e.target.value))}
                    />
                  </div>
                  <div className="en-slider-group">
                    <div className="en-slider-label">
                      <span>{t.roi.avgDealValue}</span>
                      <strong>${formatNum(avgDealValue)}</strong>
                    </div>
                    <input
                      type="range"
                      min="150"
                      max="10000"
                      step="50"
                      value={avgDealValue}
                      onChange={(e) => setAvgDealValue(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="en-roi-result-panel">
                  <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>{t.roi.estRecovered}</div>
                  <div className="en-roi-big-num">+${formatNum(addedRevenue)} / mo</div>
                  <div className="en-roi-submetrics">
                    <div className="en-roi-subbox">
                      <span>{formatNum(missedCalls)}</span>
                      <small>{t.roi.callsAnswered}</small>
                    </div>
                    <div className="en-roi-subbox">
                      <span>+{formatNum(recoveredDeals)}</span>
                      <small>{t.roi.extraDeals}</small>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="en-btn-primary"
                    style={{ width: '100%' }}
                    onClick={() =>
                      openModal('roi_calculator_revenue', 'ROI Revenue Recovery', {
                        monthlyInquiries,
                        missedRate: `${missedRate}%`,
                        avgDealValue: `$${avgDealValue}`,
                        addedRevenue: `$${addedRevenue}`
                      })
                    }
                  >
                    <span>{t.roi.ctaRevenue}</span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="en-roi-grid">
                <div>
                  <div className="en-slider-group">
                    <div className="en-slider-label">
                      <span>{t.roi.leadsHandled}</span>
                      <strong>{formatNum(leadsForSavings)}</strong>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="3000"
                      step="50"
                      value={leadsForSavings}
                      onChange={(e) => setLeadsForSavings(Number(e.target.value))}
                    />
                  </div>
                  <div className="en-slider-group">
                    <div className="en-slider-label">
                      <span>{t.roi.hourlyCost}</span>
                      <strong>${hourlyWage} / hr</strong>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="75"
                      step="1"
                      value={hourlyWage}
                      onChange={(e) => setHourlyWage(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="en-roi-result-panel">
                  <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>{t.roi.estSavings}</div>
                  <div className="en-roi-big-num">${formatNum(monthlySavings)} / mo</div>
                  <div className="en-roi-submetrics">
                    <div className="en-roi-subbox">
                      <span>{formatNum(hoursSaved)} hrs</span>
                      <small>{t.roi.hoursFreed}</small>
                    </div>
                    <div className="en-roi-subbox">
                      <span>24/7</span>
                      <small>{t.roi.activeCoverage}</small>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="en-btn-primary"
                    style={{ width: '100%' }}
                    onClick={() =>
                      openModal('roi_calculator_savings', 'ROI Cost Savings', {
                        leadsForSavings,
                        hourlyWage: `$${hourlyWage}`,
                        hoursSaved,
                        monthlySavings: `$${monthlySavings}`
                      })
                    }
                  >
                    <span>{t.roi.ctaSavings}</span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="en-section" style={{ background: 'rgba(12, 18, 36, 0.35)' }}>
        <div className="en-container">
          <div className="en-section-header">
            <div className="en-pill-badge gold">
              <ShieldCheck size={15} />
              <span>{t.pricing.badge}</span>
            </div>
            <h2 className="en-section-title">{t.pricing.title}</h2>
            <p className="en-section-subtitle">{t.pricing.subtitle}</p>
            <div className="en-pricing-anchor">
              <CheckCircle2 size={16} />
              <span>{t.pricing.anchor}</span>
            </div>
          </div>

          <div className="en-grid-3">
            {t.pricing.plans.map((plan) => (
              <div key={plan.id} className={`en-pricing-card ${plan.featured ? 'featured' : ''}`}>
                {plan.badge && (
                  <div className="en-pricing-badge">
                    <Sparkles size={13} />
                    <span>{plan.badge}</span>
                  </div>
                )}
                <h3 style={{ fontSize: '1.3rem', margin: '0 0 6px', color: '#fff' }}>{plan.name}</h3>
                <p style={{ fontSize: '0.9rem', color: '#94a3b8', margin: 0 }}>{plan.target}</p>
                <div className="en-pricing-price">{plan.priceDisplay}</div>
                <div className="en-pricing-sub">{plan.priceSub}</div>

                <ul className="en-pricing-list">
                  {plan.bullets.map((b) => (
                    <li key={b}>
                      <CheckCircle2 size={17} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={plan.featured ? 'en-btn-primary' : 'en-btn-secondary'}
                  style={{ width: '100%' }}
                  onClick={() => openModal('pricing_card', plan.name)}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="en-section">
        <div className="en-container">
          <div className="en-section-header">
            <h2 className="en-section-title">{t.faq.title}</h2>
          </div>

          <div className="en-faq-list">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="en-faq-item">
                  <button
                    type="button"
                    className="en-faq-q"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={19} /> : <ChevronDown size={19} />}
                  </button>
                  {isOpen && <div className="en-faq-a">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="en-section" style={{ background: 'rgba(12, 18, 36, 0.35)' }}>
        <div className="en-container">
          <div className="en-section-header">
            <div className="en-pill-badge gold">
              <PhoneCall size={15} />
              <span>{t.contact.badge}</span>
            </div>
            <h2 className="en-section-title">{t.contact.title}</h2>
            <p className="en-section-subtitle">{t.contact.subtitle}</p>
          </div>

          <div className="en-form-card">
            <InternationalLeadForm lang={safeLang} tForm={t.form} sourceSection={`${safeLang}_bottom_form`} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="en-footer">
        <div className="en-footer-inner">
          <div>
            <img src={updatedLogo} alt="Bot 10" style={{ height: '32px', marginBottom: '8px' }} />
            <div style={{ fontSize: '0.86rem', color: '#94a3b8' }}>
              © {new Date().getFullYear()} {t.footer.rights}
            </div>
          </div>
          <div className="en-footer-links">
            <a href="#features">{t.nav.capabilities}</a>
            <a href="#pricing">{t.nav.pricing}</a>
            <a href="#roi-calculator">{t.nav.roi}</a>
            <Link to="/en">{t.footer.enLabel}</Link>
            <Link to="/es">{t.footer.esLabel}</Link>
            <Link to="/">{t.footer.heLabel}</Link>
            <Link to="/privacy">{lang === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}</Link>
          </div>
        </div>
      </footer>

      {/* Lead Modal */}
      {modalState.isOpen && (
        <div className="en-modal-overlay" onClick={closeModal}>
          <div className="en-modal-dialog" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <button type="button" className="en-modal-close" onClick={closeModal} aria-label="Close modal">
              <X size={18} />
            </button>
            <div className="en-form-card">
              <h3 style={{ fontSize: '1.4rem', margin: '0 0 8px', color: '#fff' }}>
                {modalState.plan ? `${t.contact.modalTitlePlan}${modalState.plan}` : t.contact.modalTitle}
              </h3>
              <p style={{ fontSize: '0.94rem', color: '#94a3b8', margin: '0 0 22px' }}>
                {t.contact.modalSubtitle}
              </p>
              <InternationalLeadForm
                lang={safeLang}
                tForm={t.form}
                sourceSection={modalState.source}
                selectedPlan={modalState.plan}
                calculatorData={modalState.calcData}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

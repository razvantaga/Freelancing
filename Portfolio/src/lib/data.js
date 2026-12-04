import {
  CalendarCheck,
  Code,
  Database,
  FileText,
  Gauge,
  Layers,
  LayoutDashboard,
  ListTodo,
  Mail,
  Plug,
  RefreshCw,
  Server,
  ShoppingCart,
  Sparkles,
  Terminal,
  Users,
  Wrench,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons.jsx'
import profilePhoto from '../assets/profile.jpg'
import cvFile from '../assets/Taga-Stefan-Razvan.pdf'
import contractsManagerImage from '../assets/project-contracts-manager.png'
import jobsTrackerImage from '../assets/project-jobs-tracker.png'
import crmImage from '../assets/project-crm.png'

// Placeholder personal data: replace with real values
export const PROFILE = {
  name: 'Taga Stefan',
  initials: 'TS',
  role: 'Full-Stack Developer',
  photo: profilePhoto,
  cv: {
    url: cvFile,
    fileName: 'Taga-Stefan-Razvan-CV.pdf',
  },
  logo: {
    name: 'Taga Stefan',
    accent: 'Razvan',
    tagline: 'Frontend Developer',
  },
  email: 'razvantaga97@gmail.com',
  // Placeholder phone number: replace with the real one
  phone: '+40 747 371 844',
  location: 'Iasi, România',
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
}

export const NAV_LINKS = [
  { id: 'acasa', label: 'Acasă' },
  { id: 'servicii', label: 'Servicii' },
  { id: 'proiecte', label: 'Proiecte' },
  { id: 'experienta', label: 'Experiență' },
  { id: 'testimoniale', label: 'Testimoniale' },
  { id: 'skilluri', label: 'Skill-uri' },
  { id: 'contact', label: 'Contact' },
]

export const CATEGORIES = ['Toate', 'Laravel', 'React.js', 'Next.js', 'Full-Stack']

export const PROJECTS = [
  // {
  //   title: 'Platformă E-commerce',
  //   description: 'Magazin online de produse personalizate cu coș de cumpărături, plăți online, gestiune stocuri și panou de administrare pentru comenzi.',
  //   category: 'Laravel',
  //   tags: ['React', 'Laravel', 'MySQL'],
  //   icon: ShoppingCart,
  //   gradient: 'from-indigo-600/40 to-blue-500/20',
  //   github: '#',
  //   demo: '#',
  // },
  {
    title: 'Contracts Manager SaaS',
    description: 'Aplicație de management al contractelor, roluri, autentificare și API Laravel consumat din Next.js.',
    category: 'Next.js',
    tags: ['Next.js', 'Sanctum'],
    icon: ListTodo,
    image: contractsManagerImage,
    gradient: 'from-indigo-600/40 to-purple-500/20',
    github: '#',
    demo: '#',
  },
  {
    title: 'Jobs Tracker',
    description: 'Aplicație de management al joburilor, aplicarile la joburi, situatia interviurilor si calendar interactiv.',
    category: 'React.js',
    tags: ['React.js', 'REST API'],
    icon: ListTodo,
    image: jobsTrackerImage,
    gradient: 'from-indigo-600/40 to-purple-500/20',
    github: '#',
    demo: '#',
  },
  {
    title: 'CRM Intern',
    description: 'Sistem de gestiune a clienților cu pipeline de vânzări, istoric de interacțiuni și rapoarte lunare.',
    category: 'React.js',
    tags: ['React.js', 'REST API'],
    icon: Users,
    image: crmImage,
    gradient: 'from-blue-600/40 to-indigo-500/20',
    github: '#',
    demo: '#',
  },
]

export const HERO_STATS = [
  { label: 'Backend', value: '2+ ani' },
  { label: 'Frontend', value: '2+ ani' },
  { label: 'Proiecte', value: `${PROJECTS.length}+` },
]

export const SERVICES = [
  {
    title: 'Aplicații web la comandă',
    icon: Layers,
    problem: 'Procesele interne se fac manual, în Excel sau pe email.',
    description:
      'Construiesc aplicații personalizate care automatizează fluxurile de lucru, de la panouri de administrare la portaluri pentru clienți.',
    features: ['Analiză și planificare', 'Backend Laravel + frontend React', 'Roluri și permisiuni'],
  },
  {
    title: 'Magazine online',
    icon: ShoppingCart,
    problem: 'Vinzi doar offline sau platforma actuală te limitează.',
    description:
      'Dezvolt magazine online rapide, cu gestiune de produse și comenzi, plăți cu cardul și integrare cu firmele de curierat.',
    features: ['Plăți online', 'Gestiune stocuri', 'Integrare curieri'],
  },
  {
    title: 'API-uri și integrări',
    icon: Plug,
    problem: 'Sistemele pe care le folosești nu comunică între ele.',
    description:
      'Creez API-uri REST documentate și conectez aplicația ta la servicii externe: CRM, ERP, facturare, plăți sau notificări.',
    features: ['REST API documentat', 'Autentificare securizată', 'Integrări terțe'],
  },
  {
    title: 'Optimizare performanță',
    icon: Gauge,
    problem: 'Site-ul se încarcă greu și pierzi vizitatori.',
    description:
      'Identific blocajele din frontend și backend și îmbunătățesc timpii de încărcare, scorurile Lighthouse și experiența utilizatorilor.',
    features: ['Audit de performanță', 'Randare pe server (Next.js)', 'Caching și optimizare'],
  },
  {
    title: 'Modernizare aplicații existente',
    icon: RefreshCw,
    problem: 'Aplicația veche e greu de întreținut și de extins.',
    description:
      'Actualizez aplicații PHP vechi la versiuni moderne de Laravel și refac interfețele în React, fără să opresc funcționarea curentă.',
    features: ['Migrare pe etape', 'Cod ușor de întreținut', 'Interfață modernă'],
  },
  {
    title: 'Baze de date și rapoarte',
    icon: Database,
    problem: 'Datele sunt dezorganizate, iar rapoartele se generează greu.',
    description:
      'Proiectez structuri MySQL eficiente, optimizez interogările lente și creez rapoarte și dashboard-uri clare pentru decizii rapide.',
    features: ['Modelare MySQL', 'Optimizare interogări', 'Dashboard-uri și export'],
  },
]

// Placeholder work history: replace with real companies and periods
export const EXPERIENCE = [
  {
    company: 'Land of Web SRL',
    role: 'Frontend Developer (React & Next.js)',
    period: 'Jun 2025 – Prezent',
    location: 'Iasi',
    current: true,
    description: 'Implementare de design-uri folosind tehnologiile de baza HTML & CSS & Javascript. Dezvoltarea de module pentru e-commerce in ReactJS.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    company: 'Urbica SRL',
    role: 'Frontend Developer (React & Next.js)',
    period: 'April 2023 – Jun 2024',
    location: 'Iasi',
    current: false,
    description: 'Gestionarea bazei de date, implementarea de module pentru arhitectura aplicatiei, folosind PHP.',
    tags: ['PHP', 'MySQL', 'Semantic UI'],
  },
  {
    company: 'Lead Software SRL',
    role: 'Backend Developer (Laravel & PHP)',
    period: 'March 2022 – Nov 2022',
    location: 'Remote',
    current: false,
    description: 'Dezvoltarea de module pentru imbunatatirea flow-urilor aplicatiilor.',
    tags: ['Laravel', 'PHP', 'MySQL', 'REST API'],
  },
]

// Placeholder testimonials: replace with real recommendations before publishing
export const TESTIMONIALS = [
  {
    quote:
      'Text placeholder pentru o recomandare reală. Descrie pe scurt proiectul livrat, cum a decurs colaborarea și ce rezultat concret a obținut clientul.',
    name: 'Nume Client',
    role: 'Fondator',
    company: 'Companie Exemplu 1',
  },
  {
    quote:
      'Text placeholder pentru o recomandare reală. Ideal, menționează o problemă rezolvată și un rezultat măsurabil, de exemplu timp de încărcare redus sau proces automatizat.',
    name: 'Nume Coleg',
    role: 'Tech Lead',
    company: 'Companie Exemplu 2',
  },
  {
    quote:
      'Text placeholder pentru o recomandare reală. Poate veni de la un manager, coleg sau client și poate evidenția comunicarea, calitatea codului sau respectarea termenelor.',
    name: 'Nume Manager',
    role: 'Project Manager',
    company: 'Companie Exemplu 3',
  },
]

export const SKILL_GROUPS = [
  {
    title: 'Frontend',
    icon: Code,
    description: '2 ani de experiență în interfețe moderne și performante.',
    skills: ['JavaScript (ES6+)', 'React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    title: 'Backend',
    icon: Server,
    description: '2 ani de experiență în aplicații server-side și baze de date.',
    skills: ['PHP 8', 'Laravel', 'MySQL', 'Eloquent ORM', 'REST API', 'Autentificare & Autorizare', 'Queues & Jobs'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    description: 'Unelte folosite zilnic în dezvoltare și livrare.',
    skills: ['Git & GitHub', 'Composer', 'npm', 'Vite', 'Postman', 'VS Code', 'Linux CLI'],
  },
]

export const SKILL_HIGHLIGHTS = [
  { label: 'Modelare și optimizare baze de date', icon: Database },
  { label: 'API-uri REST documentate', icon: Terminal },
  { label: 'Interfețe accesibile și responsive', icon: Sparkles },
]

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: PROFILE.github, icon: GithubIcon },
  { label: 'LinkedIn', href: PROFILE.linkedin, icon: LinkedinIcon },
  { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail },
]

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

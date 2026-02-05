import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  CalendarIcon,
  FlagIcon,
  MapIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

import GithubIcon from '../components/Icon/GithubIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import heroImage from '../images/header-background.webp';
import porfolioImage1 from '../images/portfolio/portfolio-1.jpg';
import porfolioImage2 from '../images/portfolio/portfolio-2.jpg';
import porfolioImage3 from '../images/portfolio/portfolio-3.jpg';
import porfolioImage4 from '../images/portfolio/portfolio-4.jpg';
import porfolioImage5 from '../images/portfolio/portfolio-5.jpg';
import porfolioImage6 from '../images/portfolio/portfolio-6.jpg';
import porfolioImage7 from '../images/portfolio/portfolio-7.jpg';
import porfolioImage8 from '../images/portfolio/portfolio-8.jpg';
import porfolioImage9 from '../images/portfolio/portfolio-9.jpg';
import porfolioImage10 from '../images/portfolio/portfolio-10.jpg';
import porfolioImage11 from '../images/portfolio/portfolio-11.jpg';
import profilepic from '../images/profilepic.jpg';
import testimonialImage from '../images/testimonial.webp';

import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TimelineItem,
} from './dataDef';

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'resume',
  Skills: 'skills',
  Stats: 'stats',
  Testimonials: 'testimonials',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Mohamed Jamal | IT Graduate & Software Developer',
  description:
    'Portfolio of Mohamed Jamal — Information Technology graduate, software developer, and data analytics enthusiast.',
};

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: `I'm Mohamed Jamal.`,
  description: (
    <>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        IT Graduate & <strong className="text-stone-100">Software Developer</strong>
      </p>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        Based in <strong className="text-stone-100">Medina, Saudi Arabia</strong>.  
        Passionate about building applications, solving problems, and learning new technologies.
      </p>
    </>
  ),
  actions: [
    {
      href: '/assets/resume.pdf',
      text: 'Download Resume',
      primary: true,
      Icon: ArrowDownTrayIcon,
    },
    {
      href: '#contact',
      text: 'Contact Me',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: `I’m an Information Technology graduate with a strong foundation in software development, problem-solving, and data handling. I enjoy turning ideas into practical digital solutions—whether that’s building applications from scratch, designing clean user interfaces, or working on backend logic and databases.

Alongside my technical background, I bring solid communication and teamwork skills shaped by experience in customer service, teaching, and volunteering. I’ve trained new team members, simplified complex concepts for students of different ages, and contributed to real-world projects that required both technical thinking and empathy.

I’m comfortable working independently or as part of a team, and I adapt quickly in fast-changing environments. I’m continuously learning and actively expanding my skills in software engineering, data analytics, and modern development tools.

My goal is to grow as an IT professional by contributing value, learning from real-world challenges, and building solutions that make a meaningful impact.`,
  aboutItems: [
    { label: 'Location', text: 'Medina, Saudi Arabia', Icon: MapIcon },
    { label: 'Age', text: '28', Icon: CalendarIcon },
    { label: 'Nationality', text: 'Sudanese', Icon: FlagIcon },
    { label: 'Interests', text: 'Gaming, Movies, Basketball', Icon: SparklesIcon },
    { label: 'Education', text: 'BSc Information Technology', Icon: AcademicCapIcon },
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'Programming & Development',
    skills: [
      { name: 'Dart / Flutter', level: 7 },
      { name: 'JavaScript', level: 7 },
      { name: 'React', level: 6 },
      { name: 'HTML & CSS', level: 8 },
    ],
  },
  {
    name: 'Backend & Databases',
    skills: [
      { name: 'Firebase', level: 7 },
      { name: 'REST APIs', level: 7 },
      { name: 'SQL', level: 6 },
    ],
  },
  {
    name: 'Data & Tools',
    skills: [
      { name: 'Data Analysis', level: 6 },
      { name: 'Google Data Analytics', level: 6 },
      { name: 'Git & GitHub', level: 7 },
    ],
  },
  {
    name: 'Languages',
    skills: [
      { name: 'Arabic', level: 10 },
      { name: 'English', level: 7 },
    ],
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Project title 1',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage1,
  },
  {
    title: 'Project title 2',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage2,
  },
  {
    title: 'Project title 3',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage3,
  },
  {
    title: 'Project title 4',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage4,
  },
  {
    title: 'Project title 5',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage5,
  },
  
];

/**
 * Resume section
 */
export const education: TimelineItem[] = [
  {
    date: '2020 – 2025',
    location: 'The Future University, Sudan',
    title: 'BSc (Hons) in Information Technology',
    content: (
      <p>
        Second Upper-Class degree with a CGPA of 3.14.  
        Focused on software development, databases, programming fundamentals, and problem-solving.
      </p>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: '2024 – 2025',
    location: 'Cairo, Egypt',
    title: 'Customer Service Senior Agent — Foundever',
    content: (
      <p>
        Trained new employees, provided technical and customer support, implemented a ticketing system,
        and created documentation to standardize responses and improve efficiency.
      </p>
    ),
  },
  {
    date: '2023 – 2025',
    location: 'Khartoum, Sudan',
    title: 'Software Engineer — Freelance',
    content: (
      <p>
        Built mobile apps and web applications from scratch, worked on frontend and backend development,
        and collaborated on UI/UX design.
      </p>
    ),
  },
  {
    date: '2022',
    location: 'Khartoum, Sudan',
    title: 'Science Teacher — Beacon International Schools',
    content: <p>Taught science concepts clearly and adapted lessons to different student levels.</p>,
  },
];

/**
 * Contact section
 */
export const contact: ContactSection = {
  headerText: 'Get in touch',
  description:
    'Interested in working together or have a question? Feel free to reach out.',
  items: [
    {
      type: ContactType.Email,
      text: 'moeeltoam@gmail.com',
      href: 'mailto:moeeltoam@gmail.com',
    },
    {
      type: ContactType.Location,
      text: 'Medina, Saudi Arabia',
      href: 'https://www.google.com/maps/place/Medina',
    },
    {
      type: ContactType.Github,
      text: 'github.com/yourusername',
      href: 'https://github.com/yourusername',
    },
    {
      type: ContactType.LinkedIn,
      text: 'linkedin.com/in/yourusername',
      href: 'https://www.linkedin.com/in/yourusername/',
    },
  ],
};

/**
 * Social links
 */
export const socialLinks: Social[] = [
  { label: 'GitHub', Icon: GithubIcon, href: 'https://github.com/yourusername' },
  { label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/yourusername/' },
];

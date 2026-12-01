import { Github, Linkedin, Mail, Instagram, type LucideIcon } from 'lucide-vue-next'

/* Données neutres (liens, dates, technologies). Les textes sont dans src/locales. */

export const SITE_URL = 'https://portfolio-romain-bessede.vercel.app'
export const EMAIL = 'romain.bessede@gmail.com'

export interface SocialLink {
    id: string
    label: string
    href: string
    icon: LucideIcon
}

export const socials: SocialLink[] = [
    { id: 'github', label: 'GitHub', href: 'https://github.com/romainb82', icon: Github },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/romain-bessede-688249203/', icon: Linkedin },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/roooomain___/', icon: Instagram },
    { id: 'email', label: 'Email', href: `mailto:${EMAIL}`, icon: Mail },
]

export interface ExperienceItem {
    id: string
    company: string
    location: string
    tech: string[]
    current?: boolean
}

export const experiences: ExperienceItem[] = [
    { id: 'webpremiere', company: 'Web Premiere', location: 'Castres', tech: ['PrestaShop', 'PHP', 'Symfony', 'MySQL'], current: true },
    { id: 'sopra', company: 'Sopra Steria', location: 'Albi', tech: ['Java'] },
    { id: 'mecachrome', company: 'Mecachrome', location: 'Montauban', tech: ['PHP', 'Symfony', 'Batch'] },
    { id: 'proapro', company: 'Pro à Pro Distribution', location: 'Montauban', tech: ['PHP'] },
    { id: 'apem', company: 'APEM SAS', location: 'Caussade', tech: ['Office 365'] },
]

export interface ProjectImage {
    src: string
    label: string
}

export interface ProjectItem {
    id: string
    year: string
    tech: string[]
    live?: string
    repo?: string
    images: ProjectImage[]
}

export const projects: ProjectItem[] = [
    {
        id: 'goudronnage',
        year: '2025',
        tech: ['Vue.js', 'Supabase', 'Render'],
        live: 'https://goudronnage-occitanie.onrender.com',
        images: [
            { src: '/projects/goudronnage-occitanie.jpg', label: 'desktop / accueil' },
            { src: '/projects/goudronnage-occitanie-mobile.jpg', label: 'mobile' },
            { src: '/projects/goudronnage-occitanie-2.jpg', label: 'desktop / zone d\'intervention' },
            { src: '/projects/goudronnage-occitanie-3.jpg', label: 'desktop / contact' },
        ],
    },
    {
        id: 'blog',
        year: '2025',
        tech: ['Vue.js', 'Supabase', 'Vercel'],
        live: 'https://blog-maitresse.vercel.app',
        images: [
            { src: '/projects/blog-maitresse.jpg', label: 'desktop / accueil' },
            { src: '/projects/blog-maitresse-mobile.jpg', label: 'mobile' },
            { src: '/projects/blog-maitresse-2.jpg', label: 'desktop / article' },
            { src: '/projects/blog-maitresse-3.jpg', label: 'desktop / ressources' },
        ],
    },
    {
        id: 'portfolio',
        year: '2026',
        tech: ['Vue 3', 'TypeScript', 'GSAP', 'SCSS', 'Vite', 'Vercel'],
        live: SITE_URL,
        repo: 'https://github.com/romainb82/portfolio',
        images: [
            { src: '/projects/portfolio.jpg', label: 'desktop / accueil' },
            { src: '/projects/portfolio-mobile.jpg', label: 'mobile' },
            { src: '/projects/portfolio-2.jpg', label: 'desktop / projets' },
            { src: '/projects/portfolio-3.jpg', label: 'desktop / thème clair' },
        ],
    },
]

export interface SkillGroup {
    id: string
    items: string[]
}

export const skillGroups: SkillGroup[] = [
    { id: 'frontend', items: ['JavaScript', 'TypeScript', 'Vue', 'React', 'Angular', 'CSS', 'SCSS'] },
    { id: 'backend', items: ['PHP', 'Symfony', 'Node', 'Express', 'Java'] },
    { id: 'data', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Vertica', 'Supabase'] },
    { id: 'ecommerce', items: ['PrestaShop'] },
    { id: 'devops', items: ['Git', 'GitHub Actions', 'CI/CD', 'Docker', 'Nginx', 'Bash', 'Vite', 'Vercel'] },
]

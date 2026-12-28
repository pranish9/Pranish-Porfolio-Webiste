/**
 * Everything about Pranish's business lives here. Edit this file, not the components.
 * Values in [brackets] are placeholders and show on the site until you replace them.
 */

export const site = {
  name: 'Pranish Raj Tuladhar',
  url: 'https://pranishtuladhar.com.np',
  email: 'pranishtuladhar9@gmail.com',

  // WhatsApp number in international format, digits only (country code first, no +, spaces or dashes).
  // Leave empty to hide every WhatsApp button; the contact form then sends by email only.
  whatsapp: '9779861882575',

  replyTime: '24 hours',
  supportPeriod: '30 days',
  quoteTime: '2 days',

  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranish-tuladhar' },
    { label: 'GitHub', href: 'https://github.com/pranish9' }
  ],

  // Starting prices: NPR for clients in Nepal, USD for clients abroad
  services: [
    {
      name: 'Websites and web apps',
      summary:
        'Fast, mobile-first sites that explain what you do and ask visitors to act. Booking, ordering or client portals when you need more than pages.',
      includes: ['Page structure and copy planned with you', 'Contact forms and WhatsApp wired to you', 'Speed, SEO basics and analytics'],
      price: { npr: 'Rs 15,000', usd: '$400' }
    },
    {
      name: 'UI/UX and brand design',
      summary:
        'A logo, colours and type that make a small business look established, and app screens people understand without a manual.',
      includes: ['Logo, palette and a one-page brand guide', 'Clickable Figma prototypes', 'A design system your future team can reuse'],
      price: { npr: 'Rs 20,000', usd: '$300' }
    },
    {
      name: 'Full-stack development',
      summary:
        'The front end, the database and the server, built and deployed by one person, so nothing gets lost between teams.',
      includes: ['Dashboards, logins, payments, APIs', 'Hosting set up in your name', 'Full source code handed over at launch'],
      price: { npr: 'Rs 80,000', usd: '$1,200' }
    },
    {
      name: 'DevOps and deployment',
      summary:
        'Your app shipped and kept running: automatic builds and deploys on every change, containers, servers and monitoring, so releases stop being a risky weekend job.',
      includes: ['CI/CD pipelines with GitHub Actions', 'Docker setup and cloud or VPS deployment', 'Domains, SSL, backups and uptime alerts'],
      price: { npr: 'Rs 20,000', usd: '$300' }
    }
  ],

  // Projects from github.com/pranish9. The first three show on the homepage; all of them show on /work.
  // `cover` is the card colour until a screenshot is added (put it in /public and set `image: '/file.webp'`).
  work: [
    {
      client: 'Kathmandu Repairing Center',
      what: 'Company website',
      type: 'Website',
      result: 'A 27-page site for a Lalitpur repair company: services, products, technician profiles and online booking.',
      tech: ['React', 'Vite', 'Tailwind CSS'],
      live: 'https://krc-website1.vercel.app',
      image: '/krc-mockup.webp',
      cover: '#f8dccb'
    },
    {
      client: 'PatronNP',
      what: 'Creator support platform',
      type: 'Full-stack',
      result: 'Memberships, donations, posts and real-time interactions for Nepali creators, with eSewa and Khalti payments. Designed in Figma, then built end to end.',
      tech: ['React', 'Spring Boot', 'Spring Security', 'MySQL'],
      repo: 'https://github.com/pranish9/PatronNP',
      image: '/patronnp.webp',
      video: 'https://www.linkedin.com/posts/pranish-r-tuladhar-67aa38217_creatoreconomy-nepal-springboot-ugcPost-7487484223444951040-H1U6/',
      cover: '#e2daf0'
    },
    {
      client: 'MakeLocalTrip',
      what: 'Travel with a local friend',
      type: 'UI/UX design',
      result: 'A platform that matches travellers in Nepal with verified local friends: city guides, local friend profiles, trip requests and itineraries. Website and mobile, in English, Nepali and Chinese, with traveller, local friend and admin views.',
      tech: ['Figma', 'Design system', 'Mobile and web'],
      image: '/makelocaltrip.webp',
      figma: 'https://www.figma.com/design/bOhslG7fKnvsN3c1i6oMvS/makelocaltrip?node-id=3263-101',
      cover: '#f6d4d0'
    },
    {
      client: 'Bosai Mitra',
      what: 'Disaster preparedness website',
      type: 'Website',
      result: 'A site for a disaster risk reduction learning centre in Lalitpur: programmes, news, events with add-to-calendar, centre visits, volunteering and donations, for climate, health and disaster education across Nepal.',
      tech: ['Vite', 'Responsive design', 'Vercel'],
      live: 'https://bosai-mitra-website.vercel.app',
      image: '/bosai-mitra.webp',
      cover: '#d3e6e6'
    },
    {
      client: 'AI Resume Analyser',
      what: 'Resume scoring with Azure AI',
      type: 'Full-stack',
      result: 'Upload a resume and a job description to get a match score, skill gaps and specific suggestions, using prompt engineering on Azure AI.',
      tech: ['Spring Boot', 'Azure AI', 'JavaScript'],
      repo: 'https://github.com/pranish9/AI-Resume-Analyzer-Smart-Resume-Insights-Scoring-Engine-Spring-boot-Hibernate-Spring-AI-Azure-OpenAI',
      video: 'https://www.youtube.com/watch?v=rHX43PKg65o',
      image: '/resume-analyser.webp',
      cover: '#d3e3d2'
    },
    {
      client: 'TiffinSathi',
      what: 'Meal subscription marketplace',
      type: 'Backend and team lead',
      result: 'Led the team and built the REST APIs for users, orders, vendors and eSewa/Khalti payments. Also the UI/UX capstone: research, personas and Figma prototypes.',
      tech: ['Spring Boot', 'MySQL', 'React', 'Figma'],
      repo: 'https://github.com/pranish9/TiffinSathi',
      cover: '#f3e3b8'
    },
    {
      client: 'Care Sathi',
      what: 'IoT health monitor',
      type: 'IoT',
      result: 'Real-time vital signs, location tracking and alerts for elderly people on ESP32 and Arduino Cloud. Runner-up at IS Hackathon 2024.',
      tech: ['C++', 'ESP32', 'Arduino Cloud'],
      repo: 'https://github.com/pranish9/Health-Guardian-IOT-ArdinoCloud',
      image: '/care-sathi/device.webp',
      video: 'https://www.youtube.com/shorts/1jBz9HdoDvo',
      gallery: [
        { src: '/care-sathi/circuit.webp', alt: 'Circuit: ESP32 with GPS, pulse-oximeter and temperature sensors' },
        { src: '/care-sathi/app.webp', alt: 'Live vitals on the phone app' },
        { src: '/care-sathi/whatsapp-alert.webp', alt: 'Abnormal health alert sent on WhatsApp' }
      ],
      cover: '#d3e6f1'
    },
    {
      client: 'Bhatbhateni',
      what: 'Loyalty app and online store redesign',
      type: 'UI/UX case study',
      result: 'An HCI project with Amish Man Joshi: field research with shoppers and staff at Bhatbhateni Sanogaun, then personas, user flows and a high-fidelity Figma prototype on a reusable design system.',
      tech: ['Figma', 'User research', 'Prototyping'],
      image: '/bhatbhateni.webp',
      figma: 'https://www.figma.com/design/T0XnFlS1DX5WKqVEUuOOu4/e-commerce-and-loyalty-app?node-id=1-46136',
      post: 'https://www.linkedin.com/posts/pranish-r-tuladhar-67aa38217_hci-ugcPost-7184226510910758912-4BYi/',
      cover: '#ffd9c9'
    }
  ] as { client: string; what: string; type: string; result: string; tech: string[]; repo?: string; live?: string; image?: string; gallery?: { src: string; alt: string }[]; video?: string; post?: string; figma?: string; cover: string }[],

  // Experience, education and awards, newest first. Shown on /work.
  experience: [
    {
      kind: 'Work',
      role: 'Junior Software Engineer',
      org: 'J-NEX Nepal',
      period: 'Dec 2026 – Present',
      summary: 'Joined the engineering team after my full-stack and DevOps internship at the company.'
    },
    {
      kind: 'Work',
      role: 'Full Stack and DevOps Engineer (Internship)',
      org: 'J-NEX Nepal',
      period: 'Sept 2026 – Dec 2026',
      summary: 'On-site in Kirtipur. Built full-stack features with a focus on UI and UX, and ran DevOps: build pipelines, deployments and the servers the products run on.'
    },
    {
      kind: 'Work',
      role: 'UI/UX Designer (Freelance)',
      org: 'Mindrisers Technologies',
      period: 'Aug 2026 – Present',
      summary: 'Remote, from Kathmandu. Designing interfaces and interactive prototypes for client products.'
    },
    {
      kind: 'Work',
      role: 'Microsoft Learn Student Ambassador',
      org: 'Microsoft',
      period: 'Apr 2025 – Mar 2026',
      summary: 'Ran hands-on workshops on Azure AI services and AI agent development, with live demos of Azure OpenAI, Cognitive Services and Bot Framework.'
    },
    {
      kind: 'Work',
      role: 'Volunteer UI/UX Design Instructor',
      org: 'Teach to Learn Club, Virinchi College',
      period: 'Sept 2023 – Mar 2026',
      summary: 'Taught 20+ of my 30+ workshops here, on UI/UX and Figma, guiding students through user-centred design and design thinking.'
    },
    {
      kind: 'Award',
      role: 'First place, Pixel Purse',
      org: 'DesignXplore 2024, Herald College',
      period: '2024',
      summary: 'Designed and presented a financial management product for legal and public policy professionals, winning against 8 teams.'
    },
    {
      kind: 'Award',
      role: 'Runner-up, IS Hackathon 2024',
      org: 'Information System Club, KUSOM',
      period: '2024',
      summary: 'IoT health monitoring project; led system design, the presentation and the documentation among 24 teams.'
    },
    {
      kind: 'Education',
      role: 'Bachelor in Information and Communication Technology',
      org: 'Virinchi College, Lalitpur',
      period: 'Sept 2022 – Sept 2026',
      summary: 'Organised 2 UI/UX competitions and a girls-only hackathon, trained 200+ students in 30+ UI/UX workshops, and won 2 of 3 hackathons entered.'
    }
  ],

  // Headline numbers on /work
  stats: [
    { value: '30+', label: 'UI/UX workshops taught' },
    { value: '200+', label: 'Students trained' },
    { value: '2 of 3', label: 'Hackathons won' },
    { value: '1st', label: 'Place, Pixel Purse 2024' }
  ],

  // Skills on /work, grouped the way a client thinks about a project
  stack: [
    { area: 'Backend and APIs', tools: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'REST', 'WebSockets', 'MySQL', 'Hibernate'] },
    { area: 'Frontend', tools: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive design'] },
    { area: 'UI/UX design', tools: ['Figma', 'FigJam', 'Design systems', 'User research', 'Prototyping', 'Usability testing'] },
    { area: 'AI and IoT', tools: ['Azure AI', 'RAG', 'Prompt engineering', 'C++', 'ESP32'] },
    { area: 'DevOps', tools: ['Docker', 'GitHub Actions CI/CD', 'Linux servers', 'Kubernetes', 'Terraform'] }
  ],

  // Certificates on /work; images in /public/certificates
  certificates: [
    { title: 'Winner, Pixel Purse', issuer: 'DesignXplore 2024, Herald College', date: 'Aug 2024', image: '/certificates/pixel-purse.webp' },
    { title: '2nd place, IS Hackathon 2024 (36 hours)', issuer: 'Information System Club, KUSOM', date: '2024', image: '/certificates/is-hackathon.webp' },
    { title: '2025 Aspire Leaders Program', issuer: 'Aspire Institute, founded at Harvard', date: 'Mar 2025', image: '/certificates/aspire-leaders.webp' },
    { title: 'Microsoft Learn Student Ambassador', issuer: 'Microsoft', date: '2025', image: '/certificates/mlsa.webp' },
    { title: 'AI Agents Hackathon', issuer: 'Microsoft', image: '/certificates/ai-agents-hackathon.webp' },
    { title: 'Principles of UX/UI Design', issuer: 'Meta, on Coursera', date: 'Mar 2024', image: '/certificates/meta-ux-ui.webp' },
    { title: 'Version Control', issuer: 'Meta, on Coursera', date: 'Nov 2023', image: '/certificates/meta-version-control.webp' },
    { title: 'API Fundamentals Student Expert', issuer: 'Postman', image: '/certificates/postman.webp' },
    { title: 'Geographic Information System (GIS)', issuer: 'Lalitpur Metropolitan City and Genesis Consultancy', date: 'Dec 2024 – Jan 2025', image: '/certificates/gis.webp' },
    { title: 'Karate, 1st Dan black belt', issuer: 'International Karatedo Tanaka-Shitoryu Shobukan', date: 'Aug 2018', image: '/certificates/karate.webp' }
  ] as { title: string; issuer: string; date?: string; image: string }[],

  // Downloadable CVs in /public. Remove an entry to hide its button.
  cvs: [
    { label: 'Developer CV', href: '/pranish-tuladhar-cv-developer.pdf' },
    { label: 'UI/UX CV', href: '/pranish-tuladhar-cv-uiux.pdf' }
  ],

  // Hidden while null. Add a real client's words: { quote: '...', author: 'Name, Role, Company' }
  testimonial: null as { quote: string; author: string } | null,

  faqs: [
    {
      q: 'How much does a website cost?',
      a: 'It depends on the pages and features you need. After a free call you get a fixed price in writing, so the number never changes halfway through. Simple business websites start at Rs 15,000 in Nepal, or $400 for international clients.'
    },
    {
      q: 'How long does it take?',
      a: 'Most business websites take 3 to 5 weeks from approved quote to launch. Web apps take longer; you get a firm date with your quote.'
    },
    {
      q: 'Do you work with clients in other countries?',
      a: 'Yes. Everything runs online: calls, a shared progress board and a private preview link. You can pay by Payoneer or international bank transfer; clients in Nepal can also use eSewa, Khalti or a local bank transfer.'
    },
    {
      q: 'What do I need to prepare?',
      a: 'Just an idea of what your business offers and who your customers are. I help with the words, structure and images if you don’t have them yet.'
    },
    {
      q: 'Who owns the website and the code?',
      a: 'You do. The domain, hosting and code are set up in your name, and you get every login and file at launch.'
    },
    {
      q: 'Can you fix or redesign my existing site?',
      a: 'Yes. I start with a short review of what’s holding it back, then quote for a redesign or targeted fixes.'
    }
  ]
}

export const whatsappLink = (text?: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` : null

import { Mentor } from '../types';

export const INITIAL_MENTORS: Mentor[] = [
  {
    id: 'mentor-1',
    name: 'Elena Rostova',
    title: 'Staff Software Engineer & Tech Lead',
    company: 'Google Cloud',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    location: 'San Francisco, CA (Remote)',
    timezone: 'PST (UTC-8)',
    category: 'Engineering & Tech',
    bio: '12+ years building distributed systems and high-throughput microservices. Passionate about helping engineers crack senior & staff promotions.',
    aboutStory: 'I started my career as an intern at a mid-sized startup before transitioning into Big Tech. Over the last decade, I have led core infrastructure teams at Google Cloud and Uber. Having personally mentored over 80+ engineers into L5/L6 roles and career transitions, I focus on practical system design, communication with leadership, and systematic interview prep.',
    yearsOfExperience: 12,
    rating: 4.96,
    reviewCount: 48,
    totalMenteesHelped: 112,
    hourlyRate: 0, // Volunteer mentorship
    languages: ['English', 'Russian'],
    skills: ['Distributed Systems', 'System Design', 'Kubernetes', 'Go / Golang', 'Cloud Architecture', 'Staff Eng Career Growth', 'Mock Technical Interviews'],
    targetCandidates: ['Mid-level to Senior Engineers', 'Engineers targeting FAANG/BigTech', 'Career switchers to Backend', 'Aspiring Tech Leads'],
    featured: true,
    availableThisWeek: true,
    socialLinks: {
      linkedin: 'https://linkedin.com/in/elena-rostova-demo',
      github: 'https://github.com/elena-systems-demo',
      twitter: 'https://x.com/elena_tech_demo',
      website: 'https://elenarostova.dev',
      substack: 'https://distributed-notes.substack.com'
    },
    education: [
      {
        id: 'edu-1-1',
        degree: 'Master of Science (M.S.)',
        fieldOfStudy: 'Computer Science & Distributed Systems',
        institution: 'Stanford University',
        yearStart: 2012,
        yearEnd: 2014,
        honors: 'Graduate Fellowship, High Distinction',
        location: 'Stanford, CA'
      },
      {
        id: 'edu-1-2',
        degree: 'Bachelor of Science (B.S.)',
        fieldOfStudy: 'Computer Engineering',
        institution: 'University of Illinois Urbana-Champaign',
        yearStart: 2008,
        yearEnd: 2012,
        honors: 'Summa Cum Laude, Dean’s List',
        location: 'Urbana, IL'
      }
    ],
    experience: [
      {
        id: 'exp-1-1',
        title: 'Staff Software Engineer & Team Lead',
        company: 'Google Cloud',
        location: 'Sunnyvale, CA',
        startDate: '2020',
        endDate: 'Present',
        isCurrent: true,
        description: 'Architecting cross-region control plane services processing 4M+ requests/sec across global clusters.',
        highlights: [
          'Led a team of 14 engineers building multi-tenant serverless orchestration engine.',
          'Reduced 99.9th percentile latencies by 38% while cutting infra costs by $2.4M annually.',
          'Spearheaded the Google Cloud engineering mentoring initiative for underrepresented engineers.'
        ],
        technologies: ['Go', 'gRPC', 'Spanner', 'Borg', 'Kubernetes', 'Prometheus']
      },
      {
        id: 'exp-1-2',
        title: 'Senior Distributed Systems Engineer',
        company: 'Uber Infrastructure',
        location: 'San Francisco, CA',
        startDate: '2016',
        endDate: '2020',
        isCurrent: false,
        description: 'Designed real-time geospatial dispatch and routing caches serving peak surges.',
        highlights: [
          'Rewrote real-time vehicle indexing pipeline from monolithic Java to distributed Go microservices.',
          'Mentored 6 junior engineers to senior promotions within 2.5 years.'
        ],
        technologies: ['Go', 'Kafka', 'Redis', 'Docker', 'Cassandra']
      },
      {
        id: 'exp-1-3',
        title: 'Software Engineer',
        company: 'Palantir Technologies',
        location: 'Palo Alto, CA',
        startDate: '2014',
        endDate: '2016',
        isCurrent: false,
        description: 'Built data pipeline ingest connectors and security compliance backends.',
        highlights: ['Shipped enterprise integration modules for Fortune 500 financial clients.'],
        technologies: ['Java', 'PostgreSQL', 'Python']
      }
    ],
    certifications: [
      {
        id: 'cert-1-1',
        name: 'Google Cloud Certified Professional Cloud Architect',
        issuer: 'Google Cloud',
        issueDate: '2023',
        expiryDate: '2026',
        credentialId: 'GCP-PCA-983141',
        credentialUrl: 'https://cloud.google.com/certification',
        verified: true
      },
      {
        id: 'cert-1-2',
        name: 'Certified Kubernetes Administrator (CKA)',
        issuer: 'Cloud Native Computing Foundation (CNCF)',
        issueDate: '2022',
        expiryDate: '2025',
        credentialId: 'CKA-882731',
        credentialUrl: 'https://cncf.io',
        verified: true
      },
      {
        id: 'cert-1-3',
        name: 'AWS Certified Solutions Architect – Professional',
        issuer: 'Amazon Web Services',
        issueDate: '2021',
        credentialId: 'AWS-SAP-741920',
        verified: true
      }
    ],
    offerings: [
      {
        id: 'off-1-1',
        title: 'System Design Mock & Architecture Deep Dive',
        durationMinutes: 45,
        description: 'Realistic FAANG-style system design interview with live diagramming, feedback, and rubric score.',
        price: 0,
        iconName: 'Cpu'
      },
      {
        id: 'off-1-2',
        title: 'Senior to Staff Eng Career Strategy',
        durationMinutes: 30,
        description: 'Tactical roadmap to gain organizational scope, executive presence, and navigate promotion packets.',
        price: 0,
        iconName: 'TrendingUp'
      },
      {
        id: 'off-1-3',
        title: 'Resume & Project Portfolio Review',
        durationMinutes: 30,
        description: 'Line-by-line breakdown of your engineering resume to pass recruiter screens and technical committees.',
        price: 0,
        iconName: 'FileText'
      }
    ],
    availability: [
      { id: 'av-1-1', date: '2026-08-20', dayOfWeek: 'Thursday', startTime: '10:00 AM', endTime: '10:45 AM', isBooked: false, timezone: 'PST' },
      { id: 'av-1-2', date: '2026-08-20', dayOfWeek: 'Thursday', startTime: '02:00 PM', endTime: '02:45 PM', isBooked: false, timezone: 'PST' },
      { id: 'av-1-3', date: '2026-08-21', dayOfWeek: 'Friday', startTime: '11:00 AM', endTime: '11:45 AM', isBooked: false, timezone: 'PST' },
      { id: 'av-1-4', date: '2026-08-22', dayOfWeek: 'Saturday', startTime: '09:00 AM', endTime: '09:45 AM', isBooked: false, timezone: 'PST' },
      { id: 'av-1-5', date: '2026-08-24', dayOfWeek: 'Monday', startTime: '04:00 PM', endTime: '04:45 PM', isBooked: false, timezone: 'PST' }
    ],
    reviews: [
      {
        id: 'rev-1-1',
        candidateName: 'Marcus Vance',
        candidateRole: 'Senior Backend Engineer at FinTech startup',
        rating: 5,
        date: 'August 12, 2026',
        comment: 'Elena gave me the most actionable system design feedback I have ever received. Her breakdown of distributed consensus trade-offs helped me land an L6 offer last week!',
        sessionTopic: 'System Design Mock'
      },
      {
        id: 'rev-1-2',
        candidateName: 'Priya Narang',
        candidateRole: 'Software Engineer II',
        rating: 5,
        date: 'July 28, 2026',
        comment: 'She helped me craft my promotion narrative and pitch my architectural proposals with confidence. Invaluable mentorship.',
        sessionTopic: 'Career Strategy'
      }
    ]
  },
  {
    id: 'mentor-2',
    name: 'David Chen',
    title: 'Director of Product Management',
    company: 'Stripe',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    location: 'Seattle, WA',
    timezone: 'PST (UTC-8)',
    category: 'Product & Management',
    bio: 'Ex-Airbnb & Microsoft PM lead. Specialized in fintech products, 0-to-1 launches, monetization strategy, and PM interview coaching.',
    aboutStory: 'I transitioned from a background in economics and data analytics into product management at Microsoft, later leading host monetization at Airbnb before joining Stripe. I know how intimidating breaking into PM or leveling up into Director roles can be. My mentorship focuses on product sense, metric frameworks, executive alignment, and mastering case interviews.',
    yearsOfExperience: 10,
    rating: 4.98,
    reviewCount: 62,
    totalMenteesHelped: 140,
    hourlyRate: 60,
    languages: ['English', 'Mandarin'],
    skills: ['Product Strategy', '0 to 1 Launch', 'PM Case Interviews', 'Pricing & Monetization', 'Data-Driven Roadmaps', 'Cross-Functional Leadership'],
    targetCandidates: ['Aspiring PMs / APMs', 'Product Analysts transitioning to PM', 'Senior PMs seeking Management', 'Founders validating product market fit'],
    featured: true,
    availableThisWeek: true,
    socialLinks: {
      linkedin: 'https://linkedin.com/in/david-chen-pm-demo',
      twitter: 'https://x.com/davidchen_prod',
      website: 'https://davidchen.pm',
      youtube: 'https://youtube.com/@davidchenpm'
    },
    education: [
      {
        id: 'edu-2-1',
        degree: 'Master of Business Administration (MBA)',
        fieldOfStudy: 'Technology & Entrepreneurship',
        institution: 'UC Berkeley Haas School of Business',
        yearStart: 2016,
        yearEnd: 2018,
        honors: 'Haas Tech Club President',
        location: 'Berkeley, CA'
      },
      {
        id: 'edu-2-2',
        degree: 'Bachelor of Arts (B.A.)',
        fieldOfStudy: 'Economics & Statistics',
        institution: 'Columbia University',
        yearStart: 2011,
        yearEnd: 2015,
        honors: 'Magna Cum Laude',
        location: 'New York, NY'
      }
    ],
    experience: [
      {
        id: 'exp-2-1',
        title: 'Director of Product Management',
        company: 'Stripe',
        location: 'Seattle, WA',
        startDate: '2022',
        endDate: 'Present',
        isCurrent: true,
        description: 'Leading global checkout optimization and alternate payment methods across 40+ countries.',
        highlights: [
          'Grew recurring transaction volume by 42% YoY through frictionless authentication flows.',
          'Manage an organization of 8 Group PMs and product designers.'
        ],
        technologies: ['Stripe API', 'A/B Testing', 'SQL', 'Figma', 'Mixpanel']
      },
      {
        id: 'exp-2-2',
        title: 'Group Product Manager - Host Growth',
        company: 'Airbnb',
        location: 'San Francisco, CA',
        startDate: '2018',
        endDate: '2022',
        isCurrent: false,
        description: 'Built onboarding flow and dynamic pricing recommendations for new property hosts.',
        highlights: ['Increased first-month listing activation by 27% across North America and Europe.']
      },
      {
        id: 'exp-2-3',
        title: 'Product Manager',
        company: 'Microsoft Azure',
        location: 'Redmond, WA',
        startDate: '2015',
        endDate: '2016',
        isCurrent: false,
        description: 'Product owner for enterprise developer telemetry portal.'
      }
    ],
    certifications: [
      {
        id: 'cert-2-1',
        name: 'Reforge Product Leadership Certification',
        issuer: 'Reforge',
        issueDate: '2021',
        verified: true
      },
      {
        id: 'cert-2-2',
        name: 'Certified Scrum Product Owner (CSPO)',
        issuer: 'Scrum Alliance',
        issueDate: '2019',
        credentialId: 'CSPO-392019',
        verified: true
      }
    ],
    offerings: [
      {
        id: 'off-2-1',
        title: 'PM Case Interview & Product Sense Mock',
        durationMinutes: 45,
        description: 'Simulated PM interview with instant grading across Product Sense, Metrics, and Execution.',
        price: 60,
        iconName: 'Briefcase'
      },
      {
        id: 'off-2-2',
        title: 'Career Switch to Product Management',
        durationMinutes: 30,
        description: 'Personalized strategy for engineers, consultants, and analysts wanting to break into PM roles.',
        price: 45,
        iconName: 'Compass'
      },
      {
        id: 'off-2-3',
        title: 'PRD & Feature Strategy Review',
        durationMinutes: 45,
        description: 'Deep critique of your feature specification or product case study deck.',
        price: 60,
        iconName: 'Layout'
      }
    ],
    availability: [
      { id: 'av-2-1', date: '2026-08-19', dayOfWeek: 'Wednesday', startTime: '05:00 PM', endTime: '05:45 PM', isBooked: false, timezone: 'PST' },
      { id: 'av-2-2', date: '2026-08-21', dayOfWeek: 'Friday', startTime: '04:30 PM', endTime: '05:15 PM', isBooked: false, timezone: 'PST' },
      { id: 'av-2-3', date: '2026-08-22', dayOfWeek: 'Saturday', startTime: '10:00 AM', endTime: '10:45 AM', isBooked: false, timezone: 'PST' },
      { id: 'av-2-4', date: '2026-08-23', dayOfWeek: 'Sunday', startTime: '01:00 PM', endTime: '01:45 PM', isBooked: false, timezone: 'PST' }
    ],
    reviews: [
      {
        id: 'rev-2-1',
        candidateName: 'Samantha Wu',
        candidateRole: 'Associate PM',
        rating: 5,
        date: 'August 14, 2026',
        comment: 'David is extraordinary. He pinpointed the exact flaws in how I framed product metrics and taught me a clean structure that landed me an offer at DoorDash!',
        sessionTopic: 'PM Case Mock'
      }
    ]
  },
  {
    id: 'mentor-3',
    name: 'Dr. Aris Thorne',
    title: 'Lead AI Research Scientist',
    company: 'DeepMind / Google',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    location: 'London, UK / Remote',
    timezone: 'BST (UTC+1)',
    category: 'Data Science & AI',
    bio: 'PhD in Machine Learning from Cambridge. Published author in NeurIPS & ICML. Specializing in LLM fine-tuning, RAG architectures, and AI career pathways.',
    aboutStory: 'With over 9 years in foundational AI research and generative modeling, I bridge the gap between academic machine learning and real-world industrial deployments. I love mentoring data scientists, ML engineers, and graduate researchers on paper publishing, technical ML interviews, and practical GenAI production systems.',
    yearsOfExperience: 9,
    rating: 4.99,
    reviewCount: 53,
    totalMenteesHelped: 95,
    hourlyRate: 50,
    languages: ['English', 'German', 'French'],
    skills: ['PyTorch', 'Large Language Models (LLMs)', 'RAG & Vector DBs', 'Transformer Architectures', 'MLOps & Inference Optimization', 'PhD / Research Mentorship'],
    targetCandidates: ['Data Scientists transitioning to ML/AI', 'Software Engineers learning GenAI', 'Grad students & PhD candidates', 'Applied AI practitioners'],
    featured: true,
    availableThisWeek: true,
    socialLinks: {
      linkedin: 'https://linkedin.com/in/aris-thorne-ai-demo',
      github: 'https://github.com/aris-thorne-research',
      twitter: 'https://x.com/aris_ml_deep',
      website: 'https://aristhorne.ai',
      substack: 'https://frontier-ai.substack.com'
    },
    education: [
      {
        id: 'edu-3-1',
        degree: 'Doctor of Philosophy (Ph.D.)',
        fieldOfStudy: 'Artificial Intelligence & Neural Representations',
        institution: 'University of Cambridge',
        yearStart: 2015,
        yearEnd: 2019,
        honors: 'Cambridge Trust Scholar, Best Thesis Runner-Up',
        location: 'Cambridge, UK'
      },
      {
        id: 'edu-3-2',
        degree: 'Bachelor & Master of Engineering (MEng)',
        fieldOfStudy: 'Information Engineering',
        institution: 'Imperial College London',
        yearStart: 2011,
        yearEnd: 2015,
        honors: 'First Class Honours',
        location: 'London, UK'
      }
    ],
    experience: [
      {
        id: 'exp-3-1',
        title: 'Lead AI Research Scientist',
        company: 'Google DeepMind',
        location: 'London, UK',
        startDate: '2021',
        endDate: 'Present',
        isCurrent: true,
        description: 'Leading research on multimodal reasoning, alignment protocols, and speculative decoding for low-latency models.',
        highlights: [
          'Co-authored 8 papers in NeurIPS, ICLR, and ICML.',
          'Supervised 5 research interns resulting in 3 full-time scientist conversions.'
        ],
        technologies: ['JAX', 'PyTorch', 'TPU Clusters', 'Python', 'C++']
      },
      {
        id: 'exp-3-2',
        title: 'Senior Machine Learning Scientist',
        company: 'Amazon Web Services (AWS AI)',
        location: 'London, UK',
        startDate: '2019',
        endDate: '2021',
        isCurrent: false,
        description: 'Built custom Transformer fine-tuning pipelines for Bedrock precursors and SageMaker algorithms.'
      }
    ],
    certifications: [
      {
        id: 'cert-3-1',
        name: 'Deep Learning Specialization with Honors',
        issuer: 'DeepLearning.AI / Andrew Ng',
        issueDate: '2018',
        verified: true
      },
      {
        id: 'cert-3-2',
        name: 'NVIDIA Certified Deep Learning Institute Ambassador',
        issuer: 'NVIDIA DLI',
        issueDate: '2020',
        credentialId: 'NVD-DLI-449102',
        verified: true
      }
    ],
    offerings: [
      {
        id: 'off-3-1',
        title: 'AI / ML Technical Interview & Coding Prep',
        durationMinutes: 45,
        description: 'Deep dive into ML coding, loss derivations, neural architectures, and live Python/PyTorch problems.',
        price: 50,
        iconName: 'BrainCircuit'
      },
      {
        id: 'off-3-2',
        title: 'GenAI Production & RAG Architecture Review',
        durationMinutes: 45,
        description: 'Consultation on scaling your LLM application, vector indexes, prompt evaluation, and guardrails.',
        price: 50,
        iconName: 'Database'
      },
      {
        id: 'off-3-3',
        title: 'Transitioning into AI Research or Applied ML',
        durationMinutes: 30,
        description: 'Clear step-by-step roadmap from standard software engineering or academic math into top AI labs.',
        price: 35,
        iconName: 'Sparkles'
      }
    ],
    availability: [
      { id: 'av-3-1', date: '2026-08-20', dayOfWeek: 'Thursday', startTime: '02:00 PM', endTime: '02:45 PM', isBooked: false, timezone: 'BST' },
      { id: 'av-3-2', date: '2026-08-21', dayOfWeek: 'Friday', startTime: '03:30 PM', endTime: '04:15 PM', isBooked: false, timezone: 'BST' },
      { id: 'av-3-3', date: '2026-08-22', dayOfWeek: 'Saturday', startTime: '11:00 AM', endTime: '11:45 AM', isBooked: false, timezone: 'BST' }
    ],
    reviews: [
      {
        id: 'rev-3-1',
        candidateName: 'Alexei Ivanov',
        candidateRole: 'Backend Dev studying ML',
        rating: 5,
        date: 'August 10, 2026',
        comment: 'Dr. Thorne demystified multi-head attention and helped me restructure my portfolio project so effectively that I immediately got interviews at Cohere and Scale AI.',
        sessionTopic: 'Transition to Applied ML'
      }
    ]
  },
  {
    id: 'mentor-4',
    name: 'Maya Lin-Sanders',
    title: 'Principal Product Designer',
    company: 'Figma',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    location: 'New York, NY',
    timezone: 'EST (UTC-5)',
    category: 'Design & UX',
    bio: '11+ years leading design systems, complex enterprise UI, and mobile interactions. Ex-Apple & Airbnb. Helping designers build world-class portfolios.',
    aboutStory: 'I believe design is about solving ambiguous business problems through delightful craftsmanship. Before Figma, I crafted user experiences at Apple and led design system foundations at Airbnb. I mentor early and mid-career designers on case study storytelling, design critique mastery, and collaborating seamlessly with engineering.',
    yearsOfExperience: 11,
    rating: 4.97,
    reviewCount: 39,
    totalMenteesHelped: 88,
    hourlyRate: 0, // Volunteer
    languages: ['English', 'Spanish'],
    skills: ['Design Systems', 'Figma Prototyping', 'Portfolio Case Studies', 'UX Research', 'Design Critique Prep', 'Enterprise Tooling Design'],
    targetCandidates: ['Product Designers', 'UI/UX Career Switchers', 'Design System Architects', 'Junior to Senior Designers'],
    featured: false,
    availableThisWeek: true,
    socialLinks: {
      linkedin: 'https://linkedin.com/in/maya-lin-demo',
      dribbble: 'https://dribbble.com/mayalindesign',
      twitter: 'https://x.com/mayadesigns_ux',
      portfolio: 'https://mayalinsanders.design'
    },
    education: [
      {
        id: 'edu-4-1',
        degree: 'Bachelor of Fine Arts (B.F.A.)',
        fieldOfStudy: 'Graphic & Interaction Design',
        institution: 'Rhode Island School of Design (RISD)',
        yearStart: 2010,
        yearEnd: 2014,
        honors: 'Presidential Fellowship',
        location: 'Providence, RI'
      }
    ],
    experience: [
      {
        id: 'exp-4-1',
        title: 'Principal Product Designer',
        company: 'Figma',
        location: 'New York, NY',
        startDate: '2022',
        endDate: 'Present',
        isCurrent: true,
        description: 'Leading the canvas interaction and component tokens design pod.',
        highlights: [
          'Shipped modern variable token support adopted by over 2M creators worldwide.',
          'Mentored 8 incoming design apprentices.'
        ],
        technologies: ['Figma', 'Design Tokens', 'HTML/CSS/JS', 'User Testing']
      },
      {
        id: 'exp-4-2',
        title: 'Senior UX Designer',
        company: 'Apple',
        location: 'Cupertino, CA',
        startDate: '2017',
        endDate: '2022',
        isCurrent: false,
        description: 'Worked on developer experience applications and Human Interface Guidelines.'
      }
    ],
    certifications: [
      {
        id: 'cert-4-1',
        name: 'Nielsen Norman Group UX Master Certified (NN/g)',
        issuer: 'Nielsen Norman Group',
        issueDate: '2019',
        credentialId: 'NNG-UX-841920',
        verified: true
      },
      {
        id: 'cert-4-2',
        name: 'Design Leadership & Strategy Accelerator',
        issuer: 'DesignX',
        issueDate: '2022',
        verified: true
      }
    ],
    offerings: [
      {
        id: 'off-4-1',
        title: 'Portfolio & Case Study Teardown',
        durationMinutes: 45,
        description: 'Unfiltered, constructive feedback on your design portfolio, storytelling, and presentation deck.',
        price: 0,
        iconName: 'Palette'
      },
      {
        id: 'off-4-2',
        title: 'Design Critique & Whiteboard Challenge Mock',
        durationMinutes: 45,
        description: 'Interactive live whiteboard design challenge matching Figma / Google interview rounds.',
        price: 0,
        iconName: 'PenTool'
      }
    ],
    availability: [
      { id: 'av-4-1', date: '2026-08-20', dayOfWeek: 'Thursday', startTime: '06:00 PM', endTime: '06:45 PM', isBooked: false, timezone: 'EST' },
      { id: 'av-4-2', date: '2026-08-22', dayOfWeek: 'Saturday', startTime: '01:00 PM', endTime: '01:45 PM', isBooked: false, timezone: 'EST' },
      { id: 'av-4-3', date: '2026-08-23', dayOfWeek: 'Sunday', startTime: '02:00 PM', endTime: '02:45 PM', isBooked: false, timezone: 'EST' }
    ],
    reviews: [
      {
        id: 'rev-4-1',
        candidateName: 'Julian Foster',
        candidateRole: 'Junior UI Designer',
        rating: 5,
        date: 'August 05, 2026',
        comment: 'Maya helped me restructure my case study from a boring step-by-step summary to a compelling user problem-solving journey. It directly resulted in my first offer!',
        sessionTopic: 'Portfolio Teardown'
      }
    ]
  },
  {
    id: 'mentor-5',
    name: 'Tariq Al-Mansoor, CFA',
    title: 'VP of Financial Strategy & Operations',
    company: 'FinTech scaleup (Series D)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    location: 'Chicago, IL',
    timezone: 'CST (UTC-6)',
    category: 'Finance & Strategy',
    bio: '14+ years in Investment Banking (Goldman Sachs) and Tech Financial Leadership. Helping finance professionals & career switchers thrive in tech.',
    aboutStory: 'After spending 6 years in investment banking executing M&A and equity financings, I moved to hyper-growth tech to lead FP&A, unit economics modeling, and venture debt strategy. I mentor candidates on financial modeling tests, compensation negotiations, and transitioning from traditional finance to tech corporate strategy.',
    yearsOfExperience: 14,
    rating: 4.95,
    reviewCount: 31,
    totalMenteesHelped: 70,
    hourlyRate: 75,
    languages: ['English', 'Arabic'],
    skills: ['Financial Modeling', 'Venture Capital & Tech FP&A', 'CFA Exam Coaching', 'Executive Compensation Negotiation', 'M&A Due Diligence', 'Unit Economics'],
    targetCandidates: ['Investment Banking Analysts wanting Tech exit', 'FP&A Analysts', 'Aspiring CFOs / Finance Leads', 'Startup Founders planning rounds'],
    featured: false,
    availableThisWeek: false,
    socialLinks: {
      linkedin: 'https://linkedin.com/in/tariq-al-mansoor-cfa-demo',
      twitter: 'https://x.com/tariq_fintech',
      website: 'https://tariqfinance.com'
    },
    education: [
      {
        id: 'edu-5-1',
        degree: 'Master of Science (M.S.)',
        fieldOfStudy: 'Computational Finance',
        institution: 'University of Chicago Booth School of Business',
        yearStart: 2014,
        yearEnd: 2016,
        honors: 'Wall Street Scholar Award',
        location: 'Chicago, IL'
      },
      {
        id: 'edu-5-2',
        degree: 'Bachelor of Science (B.S.)',
        fieldOfStudy: 'Finance & Applied Mathematics',
        institution: 'Northwestern University',
        yearStart: 2008,
        yearEnd: 2012,
        honors: 'Summa Cum Laude',
        location: 'Evanston, IL'
      }
    ],
    experience: [
      {
        id: 'exp-5-1',
        title: 'VP of Financial Strategy & Operations',
        company: 'NovaPay (FinTech Scaleup)',
        location: 'Chicago, IL',
        startDate: '2021',
        endDate: 'Present',
        isCurrent: true,
        description: 'Overseeing FP&A, treasury, and capital markets for a global payment platform.',
        highlights: [
          'Structured $180M Series D debt and equity financing round with leading Silicon Valley venture funds.',
          'Built dynamic revenue forecast models with <2% variance over 8 consecutive quarters.'
        ]
      },
      {
        id: 'exp-5-2',
        title: 'Vice President - Technology M&A',
        company: 'Goldman Sachs',
        location: 'New York, NY',
        startDate: '2016',
        endDate: '2021',
        isCurrent: false,
        description: 'Advised enterprise SaaS and internet software companies on $12B+ in cumulative transaction volume.'
      }
    ],
    certifications: [
      {
        id: 'cert-5-1',
        name: 'Chartered Financial Analyst (CFA) Charterholder',
        issuer: 'CFA Institute',
        issueDate: '2016',
        credentialId: 'CFA-194012',
        verified: true
      },
      {
        id: 'cert-5-2',
        name: 'Financial Modeling & Valuation Analyst (FMVA®)',
        issuer: 'Corporate Finance Institute (CFI)',
        issueDate: '2018',
        verified: true
      }
    ],
    offerings: [
      {
        id: 'off-5-1',
        title: 'Tech Finance & FP&A Case Interview Prep',
        durationMinutes: 45,
        description: 'Live case study on SaaS unit economics, cohort retention, and 3-statement financial forecasting.',
        price: 75,
        iconName: 'BarChart3'
      },
      {
        id: 'off-5-2',
        title: 'Offer Evaluation & Equity / Stock Option Strategy',
        durationMinutes: 30,
        description: 'Understand strike prices, 409A valuations, RSUs, vesting cliffs, and how to negotiate your offer.',
        price: 50,
        iconName: 'ShieldCheck'
      }
    ],
    availability: [
      { id: 'av-5-1', date: '2026-08-25', dayOfWeek: 'Tuesday', startTime: '06:00 PM', endTime: '06:45 PM', isBooked: false, timezone: 'CST' },
      { id: 'av-5-2', date: '2026-08-27', dayOfWeek: 'Thursday', startTime: '06:30 PM', endTime: '07:15 PM', isBooked: false, timezone: 'CST' }
    ],
    reviews: [
      {
        id: 'rev-5-1',
        candidateName: 'Kunal Deshmukh',
        candidateRole: 'Investment Banking Associate',
        rating: 5,
        date: 'July 18, 2026',
        comment: 'Tariq gave me crystal-clear direction on how to position my IB deal experience for tech strategic finance roles. Landed two top-tier tech offers within 6 weeks.',
        sessionTopic: 'Offer Evaluation'
      }
    ]
  },
  {
    id: 'mentor-6',
    name: 'Sarah Jenkins',
    title: 'Head of Growth Marketing',
    company: 'Notion',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    location: 'Austin, TX',
    timezone: 'CST (UTC-6)',
    category: 'Marketing & Growth',
    bio: 'Product-led growth expert. Scaled user acquisition from 500k to 20M+ users. Specializing in organic growth loops, B2B viral loops, and marketing leadership.',
    aboutStory: 'I love helping marketers transition from paid ads dependency to sustainable product-led growth engines and community-driven acquisition. Over my 9 years in tech, I have built growth pods at early startups and high-scale consumer productivity brands.',
    yearsOfExperience: 9,
    rating: 4.93,
    reviewCount: 26,
    totalMenteesHelped: 60,
    hourlyRate: 40,
    languages: ['English'],
    skills: ['Product-Led Growth (PLG)', 'Viral Loops & Referral Engine', 'SEO & Content Moats', 'B2B Lifecycle Marketing', 'Growth Experimentation', 'Community Building'],
    targetCandidates: ['Growth Marketers', 'Product Marketing Managers', 'Founders scaling initial acquisition', 'Marketing Specialists seeking Head of Growth'],
    featured: false,
    availableThisWeek: true,
    socialLinks: {
      linkedin: 'https://linkedin.com/in/sarah-jenkins-growth-demo',
      twitter: 'https://x.com/sarah_growthops',
      website: 'https://sarahgrowth.io',
      substack: 'https://growthframeworks.substack.com'
    },
    education: [
      {
        id: 'edu-6-1',
        degree: 'Bachelor of Arts (B.A.)',
        fieldOfStudy: 'Marketing & Communications',
        institution: 'University of Texas at Austin (McCombs)',
        yearStart: 2012,
        yearEnd: 2016,
        honors: 'Distinguished Scholar',
        location: 'Austin, TX'
      }
    ],
    experience: [
      {
        id: 'exp-6-1',
        title: 'Head of Growth Marketing',
        company: 'Notion',
        location: 'Austin, TX / Remote',
        startDate: '2021',
        endDate: 'Present',
        isCurrent: true,
        description: 'Leading global user acquisition, creator partner programs, and activation workflows.',
        highlights: [
          'Architected template creator ecosystem generating 35% of top-of-funnel inbound signups.',
          'Built internal rapid experimentation engine running 12 A/B tests per sprint.'
        ]
      },
      {
        id: 'exp-6-2',
        title: 'Lead Growth Marketer',
        company: 'Canva',
        location: 'Austin, TX',
        startDate: '2017',
        endDate: '2021',
        isCurrent: false,
        description: 'Scaled organic search landing pages and educational onboarding campaigns across US market.'
      }
    ],
    certifications: [
      {
        id: 'cert-6-1',
        name: 'Reforge Growth Series & Advanced Growth Strategy',
        issuer: 'Reforge',
        issueDate: '2020',
        verified: true
      },
      {
        id: 'cert-6-2',
        name: 'Google Analytics 4 & Measurement Master',
        issuer: 'Google',
        issueDate: '2023',
        verified: true
      }
    ],
    offerings: [
      {
        id: 'off-6-1',
        title: 'Growth Strategy & Acquisition Teardown',
        durationMinutes: 45,
        description: 'Evaluate your startup or product funnel with high-impact tactics to unlock organic growth loops.',
        price: 40,
        iconName: 'Rocket'
      },
      {
        id: 'off-6-2',
        title: 'Marketing Career Coaching & Interview Prep',
        durationMinutes: 30,
        description: 'How to stand out for Head of Growth and Product Marketing Manager roles in modern tech.',
        price: 30,
        iconName: 'Target'
      }
    ],
    availability: [
      { id: 'av-6-1', date: '2026-08-20', dayOfWeek: 'Thursday', startTime: '01:00 PM', endTime: '01:45 PM', isBooked: false, timezone: 'CST' },
      { id: 'av-6-2', date: '2026-08-22', dayOfWeek: 'Saturday', startTime: '03:00 PM', endTime: '03:45 PM', isBooked: false, timezone: 'CST' }
    ],
    reviews: [
      {
        id: 'rev-6-1',
        candidateName: 'Clara Bennett',
        candidateRole: 'Marketing Specialist',
        rating: 5,
        date: 'August 02, 2026',
        comment: 'Sarah’s growth loop breakdown completely changed how our team prioritizes experiments. Within two weeks, our conversion rate jumped 19%!',
        sessionTopic: 'Growth Strategy Teardown'
      }
    ]
  },
  {
    id: 'mentor-7',
    name: 'Marcus Sterling',
    title: 'VP of Engineering & Former CTO',
    company: 'Scale AI (formerly Atlassian)',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=400',
    location: 'San Francisco, CA',
    timezone: 'PST (UTC-8)',
    category: 'Leadership & Exec',
    bio: 'Scaled engineering organizations from 15 to 300+ engineers. Expert in engineering culture, executive communication, and high-performance engineering management.',
    aboutStory: 'I have been an IC engineer, founder, VP of Engineering, and CTO. Having built systems and teams that survived 100x traffic scaling, I now mentor Engineering Managers, Directors, and aspiring VP/CTOs on organizational architecture, delegation, hiring bar preservation, and managing up with C-Suite executives.',
    yearsOfExperience: 18,
    rating: 5.0,
    reviewCount: 44,
    totalMenteesHelped: 120,
    hourlyRate: 0, // Volunteer
    languages: ['English'],
    skills: ['Engineering Management', 'Org Scaling & Reorgs', 'CTO Leadership', 'Performance Management', 'Technical Hiring & Culture', 'Executive Presence'],
    targetCandidates: ['Engineering Managers', 'Directors of Engineering', 'Founding Engineers / CTOs', 'Staff+ Engineers stepping into Management'],
    featured: true,
    availableThisWeek: true,
    socialLinks: {
      linkedin: 'https://linkedin.com/in/marcus-sterling-demo',
      twitter: 'https://x.com/marcus_englead',
      website: 'https://marcussterling.tech',
      substack: 'https://leadingscale.substack.com'
    },
    education: [
      {
        id: 'edu-7-1',
        degree: 'Bachelor of Science (B.S.)',
        fieldOfStudy: 'Electrical Engineering & Computer Science',
        institution: 'Massachusetts Institute of Technology (MIT)',
        yearStart: 2004,
        yearEnd: 2008,
        honors: 'Tau Beta Pi National Engineering Honor Society',
        location: 'Cambridge, MA'
      }
    ],
    experience: [
      {
        id: 'exp-7-1',
        title: 'VP of Engineering',
        company: 'Scale AI',
        location: 'San Francisco, CA',
        startDate: '2021',
        endDate: 'Present',
        isCurrent: true,
        description: 'Leading 180+ engineers building enterprise data labeling and LLM benchmark evaluation platforms.',
        highlights: [
          'Scaled org 3x while reducing employee turnover to under 4%.',
          'Established global follow-the-sun on-call architecture.'
        ]
      },
      {
        id: 'exp-7-2',
        title: 'Head of Engineering - Core Platform',
        company: 'Atlassian (Jira & Confluence)',
        location: 'San Francisco, CA',
        startDate: '2014',
        endDate: '2021',
        isCurrent: false,
        description: 'Led migration from on-premise Jira software to multi-tenant cloud architecture serving 10M+ daily active enterprise users.'
      }
    ],
    certifications: [
      {
        id: 'cert-7-1',
        name: 'Executive Leadership Program',
        issuer: 'Stanford Graduate School of Business',
        issueDate: '2019',
        verified: true
      }
    ],
    offerings: [
      {
        id: 'off-7-1',
        title: 'Engineering Management & Director Coaching',
        durationMinutes: 45,
        description: 'Handling difficult team dynamics, low performers, delegation traps, and executive stakeholder management.',
        price: 0,
        iconName: 'Users'
      },
      {
        id: 'off-7-2',
        title: 'CTO / VP Engineering Interview Preparation',
        durationMinutes: 45,
        description: 'Leadership mock interview covering vision, incident postmortems, org design, and budgeting.',
        price: 0,
        iconName: 'Award'
      }
    ],
    availability: [
      { id: 'av-7-1', date: '2026-08-20', dayOfWeek: 'Thursday', startTime: '08:00 AM', endTime: '08:45 AM', isBooked: false, timezone: 'PST' },
      { id: 'av-7-2', date: '2026-08-21', dayOfWeek: 'Friday', startTime: '08:30 AM', endTime: '09:15 AM', isBooked: false, timezone: 'PST' },
      { id: 'av-7-3', date: '2026-08-24', dayOfWeek: 'Monday', startTime: '05:00 PM', endTime: '05:45 PM', isBooked: false, timezone: 'PST' }
    ],
    reviews: [
      {
        id: 'rev-7-1',
        candidateName: 'Derek Zhao',
        candidateRole: 'First-time Engineering Manager',
        rating: 5,
        date: 'August 09, 2026',
        comment: 'Marcus shared pragmatic frameworks for 1-on-1s and conflict resolution that saved my team’s morale during our last crunch quarter.',
        sessionTopic: 'Engineering Management Coaching'
      }
    ]
  }
];

export const INITIAL_BOOKINGS = [
  {
    id: 'booking-demo-1',
    mentorId: 'mentor-1',
    mentorName: 'Elena Rostova',
    mentorTitle: 'Staff Software Engineer & Tech Lead',
    mentorCompany: 'Google Cloud',
    mentorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    offeringTitle: 'System Design Mock & Architecture Deep Dive',
    durationMinutes: 45,
    date: '2026-08-20',
    timeSlot: '10:00 AM - 10:45 AM',
    timezone: 'PST',
    price: 0,
    status: 'confirmed' as const,
    candidateName: 'Alex Rivera',
    candidateEmail: 'alex.rivera.dev@example.com',
    candidateReferenceRole: 'Senior Backend Developer (4 YOE)',
    candidateGoals: 'Prepare for Staff Engineer interview round at Stripe and AWS. Focus on distributed caching and event-driven architectures.',
    candidateQuestions: 'How do you structure the first 5 minutes of a system design interview when requirements are intentionally vague?',
    meetingLink: 'https://meet.mentorconnect.dev/room-9428-elena',
    createdAt: '2026-08-16T14:30:00Z',
    notes: 'Reviewed Kafka vs RabbitMQ trade-offs in preparation.'
  }
];

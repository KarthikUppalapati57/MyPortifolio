
import { Skill, Certification, Experience } from './types';



export const EXPERIENCE: Experience[] = [
  {
    company: 'Mindful Tech Solutions',
    role: 'AI Engineer',
    location: 'Knoxville, TN',
    period: 'Jun 2026 – Present',
    bullets: [
      'Launched RestOps 360 (restops-360.com), a multi-tenant restaurant operations SaaS with 31 modules used by 10 locations, building its React interfaces, REST APIs, and PostgreSQL data model, plus Node.js integrations with 5 POS and accounting systems and 4 payment providers.',
      'Cut invoice processing from 2–3 hours to 30 seconds per invoice, and caught 20+ duplicate or mispriced invoices, with a Python/FastAPI service using Docling and Vertex AI Gemini.',
      'Automated inventory replenishment, saving staff 8 hours/week, with purchase orders generated at reorder thresholds from the lowest-cost vendor and approved by SMS.',
      'Isolated tenant data for 5 user roles with RBAC, PostgreSQL row-level security, and Microsoft and Google single sign-on, verified by 39 regression tests; contributed SOC 2 audit logging.',
      'Gated every deploy on 260+ test files and cross-browser accessibility checks through a GitHub Actions CI/CD pipeline with required peer review.'
    ]
  },
  {
    company: 'Mindful Tech Solutions',
    role: 'Research Volunteer, Business Scoping',
    location: 'Knoxville, TN',
    period: 'Jan 2026 – May 2026',
    bullets: [
      'Defined RestOps 360\'s initial scope by turning 4 restaurant workflows (inventory, purchasing, invoice review, recipe costing) into product requirements.',
      'Set roadmap priorities by analyzing 50+ competing restaurant operations products.',
      'Validated document AI and procurement automation before the build (both later shipped) through feasibility research.'
    ]
  },
  {
    company: 'Mindful Tech Solutions',
    role: 'AI & ML Engineer Intern',
    location: 'Knoxville, TN',
    period: 'May 2025 – Aug 2025',
    bullets: [
      'Automated invoice data capture at 98% accuracy with a Python OCR pipeline that flags pricing inconsistencies.',
      'Prototyped agentic AI purchase recommendations from inventory and seasonality data, and trialed LLM-based recipe costing.',
      'Co-developed Insight Engine on Azure Databricks, turning POS data into dashboard-ready datasets through bronze, silver, and gold layers.'
    ]
  },
  {
    company: 'Aquaechange Agritech Private Limited',
    role: 'Python Developer',
    location: 'Hyderabad, India',
    period: 'Oct 2023 – Jul 2024',
    bullets: [
      'Delivered real-time telemetry from 25 edge IoT devices with Python/Flask REST APIs and async ingestion.',
      'Reduced manual monitoring by flagging 300+ anomalous sensor readings with event-driven alerts.',
      'Kept services at 99.5% uptime through automated tests, code reviews, and pair programming.'
    ]
  },
  {
    company: 'Brain O Vision',
    role: 'Web Developer Intern',
    location: 'Hyderabad, India',
    period: 'May 2022 – Jul 2022',
    bullets: [
      'Shipped full-stack web features with Python and cloud services.',
      'Designed relational database schemas for those applications.',
      'Fixed cross-browser compatibility issues in front-end interfaces.'
    ]
  },
];

export const SKILLS: Skill[] = [
  { name: 'Python', category: 'Languages' },
  { name: 'TypeScript', category: 'Languages' },
  { name: 'JavaScript', category: 'Languages' },
  { name: 'SQL', category: 'Languages' },
  { name: 'C++ (coursework)', category: 'Languages' },
  { name: 'Generative AI', category: 'AI / ML' },
  { name: 'LLMs', category: 'AI / ML' },
  { name: 'Prompt Engineering', category: 'AI / ML' },
  { name: 'AI Agents', category: 'AI / ML' },
  { name: 'RAG', category: 'AI / ML' },
  { name: 'NLP', category: 'AI / ML' },
  { name: 'Computer Vision', category: 'AI / ML' },
  { name: 'Document AI', category: 'AI / ML' },
  { name: 'OCR', category: 'AI / ML' },
  { name: 'Embeddings', category: 'AI / ML' },
  { name: 'PyTorch', category: 'AI / ML' },
  { name: 'TensorFlow', category: 'AI / ML' },
  { name: 'scikit-learn', category: 'AI / ML' },
  { name: 'Hugging Face', category: 'AI / ML' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express', category: 'Backend' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'Flask', category: 'Backend' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'API Gateways', category: 'Backend' },
  { name: 'Stripe', category: 'Backend' },
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Vite', category: 'Frontend' },
  { name: 'Azure (Databricks, Data Lake, Document Intelligence, OpenAI, Functions, Entra ID)', category: 'Cloud & Data' },
  { name: 'GCP Vertex AI', category: 'Cloud & Data' },
  { name: 'Supabase', category: 'Cloud & Data' },
  { name: 'PostgreSQL', category: 'Cloud & Data' },
  { name: 'Vercel', category: 'Cloud & Data' },
  { name: 'AWS', category: 'Cloud & Data' },
  { name: 'ETL', category: 'Cloud & Data' },
  { name: 'RBAC', category: 'Security' },
  { name: 'Row-Level Security', category: 'Security' },
  { name: 'Single Sign-On', category: 'Security' },
  { name: 'MFA', category: 'Security' },
  { name: 'Audit Logging', category: 'Security' },
  { name: 'Vitest', category: 'Testing & Delivery' },
  { name: 'Playwright', category: 'Testing & Delivery' },
  { name: 'GitHub Actions CI/CD', category: 'Testing & Delivery' },
  { name: 'Docker', category: 'Testing & Delivery' },
  { name: 'Git', category: 'Testing & Delivery' },
  { name: 'Agile', category: 'Testing & Delivery' },
  { name: 'Claude Code', category: 'Testing & Delivery' },
  { name: 'Codex', category: 'Testing & Delivery' },
];



export const CERTIFICATIONS: Certification[] = [
  {
    name: 'McKinsey.org Forward Program (2025)',
    issuer: 'McKinsey.org',
    description: 'Business skills, leadership capabilities, and digital transformation.',
    url: 'https://www.credly.com/badges/9f7423f1-757d-4d0a-ab77-1b86ac633094/public_url',
    category: 'McKinsey',
  },
  {
    name: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    description: 'Comprehensive program covering the complete data analysis process.',
    category: 'Coursera',
  },
  {
    name: 'Introduction to Big Data with Spark and Hadoop',
    issuer: 'IBM',
    description: 'Big data processing with Spark and Hadoop.',
    category: 'Coursera',
  },
  {
    name: 'Google Cloud Skill Badges',
    issuer: 'Google Cloud',
    description: 'Vertex AI Gemini API, Multimodal RAG, Gemini and Streamlit, Gemini and Imagen.',
    url: 'https://www.credly.com/users/siva-sai-pavan-karthik-uppalapati',
    category: 'Generative AI',
  },
  {
    name: 'Prompt Design in Vertex AI',
    issuer: 'Cloud Skills Boost',
    description: 'Advanced techniques for designing effective prompts for LLMs.',
    url: 'https://www.cloudskillsboost.google/public_profiles/cf97ee7a-dc09-44a0-aea8-af1961e3d424/badges/16377587',
    category: 'Generative AI',
  },
];

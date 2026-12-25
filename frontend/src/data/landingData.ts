import {
  AlertTriangle,
  BrainCircuit,
  Code2,
  Container as ContainerIcon,
  Cpu,
  Database,
  Eye,
  FileWarning,
  Globe2,
  Layers,
  Lock,
  Monitor,
  Radar,
  ScanSearch,
  ScrollText,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TestTube2,
  UserCheck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

export interface ProblemItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface FeatureItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  statusLabel: string;
}

export interface PipelineStep {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ArchitectureLayer {
  id: string;
  layer: string;
  title: string;
  icon: LucideIcon;
  status: 'Configured' | 'Planned';
  summary: string;
  responsibilities: string[];
}

export interface TechItem {
  name: string;
  category: string;
  icon: LucideIcon;
  status: 'Configured' | 'Planned';
  description: string;
}

export const SUPPORTED_PII_TARGETS: string[] = [
  'Aadhaar Numbers',
  'PAN Numbers',
  'Indian Phone Numbers',
  'Email Addresses',
  'UPI IDs',
  'Bank Account Numbers',
  'IFSC Codes',
  'Personal Addresses',
];

export const PROBLEMS: ProblemItem[] = [
  {
    id: 'prompt-leakage',
    icon: AlertTriangle,
    title: 'Accidental Prompt Leakage',
    description:
      'Support tickets, KYC notes, and internal text pasted into external AI tools can inadvertently expose sensitive identifiers outside your trust boundary.',
  },
  {
    id: 'western-tooling',
    icon: Globe2,
    title: 'Western-Centric Scanners',
    description:
      'Generic PII filters frequently target US/EU formats and miss Indian identifiers such as Aadhaar, PAN, UPI handles, IFSC codes, and local phone formats.',
  },
  {
    id: 'false-positives',
    icon: FileWarning,
    title: 'Noisy False Positives',
    description:
      'Naive pattern matching flags invoice numbers, timestamps, and order IDs as personal data when structural validation and context are missing.',
  },
  {
    id: 'no-review-gate',
    icon: ShieldAlert,
    title: 'Missing Pre-Flight Controls',
    description:
      'Without a reviewable privacy gateway, teams lack visibility into what sensitive fields are leaving their systems before third-party API calls run.',
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'indian-pii-detection',
    icon: ScanSearch,
    title: 'Indian PII Detection',
    description:
      'Designed to detect Aadhaar, PAN, phone numbers, email, UPI IDs, bank account numbers, IFSC codes, and addresses using modular recognizers.',
    statusLabel: 'Planned',
  },
  {
    id: 'smart-redaction',
    icon: Layers,
    title: 'Smart Redaction',
    description:
      'Supports full redaction, partial masking, and category-based placeholder strategies so text stays useful without exposing sensitive values.',
    statusLabel: 'Planned',
  },
  {
    id: 'privacy-gateway',
    icon: ShieldCheck,
    title: 'Privacy Gateway',
    description:
      'A dedicated inspection boundary intended to enforce fail-closed checks before sanitized text is forwarded to external AI providers.',
    statusLabel: 'Planned',
  },
  {
    id: 'context-classification',
    icon: Radar,
    title: 'Context-Aware Classification',
    description:
      'Combines format validation with surrounding context cues to classify risk tiers and reduce false alarms on non-sensitive numbers.',
    statusLabel: 'Planned',
  },
  {
    id: 'human-review',
    icon: UserCheck,
    title: 'Human-in-the-Loop Review',
    description:
      'Interactive review step planned to let users inspect flagged spans and sanitized output before approving any outbound transfer.',
    statusLabel: 'Planned',
  },
  {
    id: 'audit-metadata',
    icon: ScrollText,
    title: 'Secure Audit Metadata',
    description:
      'Event logging designed to capture categories, counts, and policy outcomes without persisting raw prompts or unredacted PII.',
    statusLabel: 'Planned',
  },
];

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    step: '01',
    title: 'User Input',
    description: 'Text payload, support note, or prompt enters the gateway.',
    icon: Code2,
  },
  {
    step: '02',
    title: 'PII Detection',
    description: 'Recognizers and validators scan for Indian identifier spans.',
    icon: ScanSearch,
  },
  {
    step: '03',
    title: 'Risk Classification',
    description: 'Matched entities are categorized by type and sensitivity tier.',
    icon: ShieldAlert,
  },
  {
    step: '04',
    title: 'Redaction',
    description: 'Configured masking or placeholder rules transform sensitive fields.',
    icon: Lock,
  },
  {
    step: '05',
    title: 'User Review',
    description: 'Optional human-in-the-loop verification prior to forwarding.',
    icon: UserCheck,
  },
  {
    step: '06',
    title: 'Sanitized Output',
    description: 'Protected payload is returned or routed safely downstream.',
    icon: Eye,
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'frontend-layer',
    layer: 'Layer 01',
    title: 'Frontend Interface',
    icon: Monitor,
    status: 'Configured',
    summary: 'React, TypeScript, Vite, and Tailwind CSS client application.',
    responsibilities: [
      'Landing page & responsive UI components (implemented)',
      'Planned: interactive scan, diff review & policy views',
      'Planned: typed API client for backend communication',
    ],
  },
  {
    id: 'backend-layer',
    layer: 'Layer 02',
    title: 'Backend API & Gateway',
    icon: Server,
    status: 'Configured',
    summary: 'FastAPI service providing REST endpoints and orchestration.',
    responsibilities: [
      'Health & root endpoints + Swagger docs (implemented)',
      'Planned: fail-closed privacy gateway & policy engine',
      'Planned: JWT authentication & API key verification',
    ],
  },
  {
    id: 'detection-layer',
    layer: 'Layer 03',
    title: 'Detection & Redaction Engine',
    icon: BrainCircuit,
    status: 'Planned',
    summary: 'Modular Indian PII analysis and transformation pipeline.',
    responsibilities: [
      'Microsoft Presidio & spaCy integration',
      'Custom Indian recognizers & format validators',
      'Full redaction, partial masking & overlap resolution',
    ],
  },
  {
    id: 'storage-layer',
    layer: 'Layer 04',
    title: 'Storage & Audit Layer',
    icon: Database,
    status: 'Planned',
    summary: 'PostgreSQL persistence managed via SQLAlchemy and Alembic.',
    responsibilities: [
      'Users, hashed API keys & redaction policies',
      'PII-free audit event metadata and counts',
      'No raw prompt storage by default',
    ],
  },
];

export const TECH_STACK: TechItem[] = [
  {
    name: 'React & TypeScript',
    category: 'Frontend',
    icon: Monitor,
    status: 'Configured',
    description: 'Type-safe component architecture for the web interface.',
  },
  {
    name: 'Vite & Tailwind CSS',
    category: 'Frontend',
    icon: Sparkles,
    status: 'Configured',
    description: 'Fast bundling and responsive dark-mode design system.',
  },
  {
    name: 'Python & FastAPI',
    category: 'Backend',
    icon: Server,
    status: 'Configured',
    description: 'High-performance async API with OpenAPI documentation.',
  },
  {
    name: 'Pytest & HTTPX',
    category: 'Testing',
    icon: TestTube2,
    status: 'Configured',
    description: 'Automated backend endpoint and integration testing.',
  },
  {
    name: 'Presidio & spaCy',
    category: 'Detection',
    icon: Cpu,
    status: 'Planned',
    description: 'Extensible NER and custom Indian PII recognizer pipeline.',
  },
  {
    name: 'PostgreSQL & SQLAlchemy',
    category: 'Database',
    icon: Database,
    status: 'Planned',
    description: 'Relational store for policies, auth, and audit metadata.',
  },
  {
    name: 'JWT & Argon2id',
    category: 'Security',
    icon: Lock,
    status: 'Planned',
    description: 'Token-based authentication and modern password hashing.',
  },
  {
    name: 'Docker & GitHub Actions',
    category: 'DevOps',
    icon: ContainerIcon,
    status: 'Planned',
    description: 'Containerized runtime and automated CI/CD workflows.',
  },
  {
    name: 'Evaluation Harness',
    category: 'Quality',
    icon: Workflow,
    status: 'Planned',
    description: 'Synthetic datasets measuring precision, recall, and F1.',
  },
];

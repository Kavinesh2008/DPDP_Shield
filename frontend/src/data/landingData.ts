import {
  Eye,
  FileCheck2,
  Globe,
  Layers,
  Lock,
  ScanSearch,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';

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

export interface TechGroup {
  title: string;
  badge: string;
  badgeTone: 'configured' | 'planned';
  items: { name: string; role: string }[];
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

export const FEATURES: FeatureItem[] = [
  {
    id: 'pii-detection',
    icon: ScanSearch,
    title: 'Intelligent PII Detection',
    description:
      'Designed to recognize Indian personal identifiers using pattern matching, structural validation, and future ML-assisted recognizers.',
    statusLabel: 'Planned',
  },
  {
    id: 'smart-redaction',
    icon: Layers,
    title: 'Smart Data Redaction',
    description:
      'Configurable masking, placeholder substitution, and tokenization strategies to replace sensitive spans before text leaves your boundary.',
    statusLabel: 'Planned',
  },
  {
    id: 'privacy-gateway',
    icon: ShieldCheck,
    title: 'Privacy Gateway',
    description:
      'A dedicated inspection layer intended to sit between internal applications and external AI or third-party APIs to reduce accidental exposure.',
    statusLabel: 'Planned',
  },
  {
    id: 'policy-protection',
    icon: SlidersHorizontal,
    title: 'Policy-Based Protection',
    description:
      'Rule-driven controls planned to let teams specify which identifier categories should be flagged, masked, blocked, or left intact.',
    statusLabel: 'Planned',
  },
  {
    id: 'audit-trail',
    icon: ScrollText,
    title: 'Secure Audit Trail',
    description:
      'Structured event logging planned to record redaction metadata and policy decisions without storing raw sensitive payloads.',
    statusLabel: 'Planned',
  },
  {
    id: 'multilingual',
    icon: Globe,
    title: 'Multilingual Text Support',
    description:
      'Future roadmap capability aimed at handling regional Indian scripts and code-mixed text alongside English. Not yet implemented.',
    statusLabel: 'Planned · Future',
  },
];

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    step: '01',
    title: 'User Input',
    description: 'Text payload, support note, or prompt enters the gateway.',
    icon: FileCheck2,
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
    description: 'Matched entities are categorized by identifier type and sensitivity.',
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
    description: 'Optional human-in-the-loop check before forwarding content.',
    icon: UserCheck,
  },
  {
    step: '06',
    title: 'Protected Output',
    description: 'Sanitized payload is returned or routed downstream safely.',
    icon: Eye,
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    title: 'Backend Foundation',
    badge: 'Configured',
    badgeTone: 'configured',
    items: [
      { name: 'Python & FastAPI', role: 'Core API service framework' },
      { name: 'Uvicorn', role: 'ASGI development & runtime server' },
      { name: 'Pydantic', role: 'Request & response schema validation' },
      { name: 'Pytest & HTTPX', role: 'Testing foundation & async client' },
    ],
  },
  {
    title: 'Frontend Foundation',
    badge: 'Configured',
    badgeTone: 'configured',
    items: [
      { name: 'React & TypeScript', role: 'Modular, type-safe UI layer' },
      { name: 'Vite', role: 'Fast dev server & bundler' },
      { name: 'Tailwind CSS', role: 'Utility-first responsive styling' },
      { name: 'Lucide React', role: 'Consistent security & UI icons' },
    ],
  },
  {
    title: 'Planned Integrations',
    badge: 'Not Yet Implemented',
    badgeTone: 'planned',
    items: [
      { name: 'Recognizer & Validator Engine', role: 'Indian PII detection pipeline' },
      { name: 'Database & Audit Store', role: 'Metadata & policy persistence' },
      { name: 'AI Gateway Connectors', role: 'Outbound prompt scrubbing layer' },
      { name: 'Evaluation Harness', role: 'Benchmark datasets & metrics' },
    ],
  },
];

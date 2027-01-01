export type DestinationId =
  | 'intro'
  | 'foundations'
  | 'projects'
  | 'experience'
  | 'research'
  | 'robotics'
  | 'connect';

export interface DestinationMeta {
  id: DestinationId;
  index: number;
  code: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  mapPos: { x: number; y: number };
}

export interface FoundationCluster {
  id: string;
  title: string;
  category: string;
  summary: string;
  items: string[];
  accent: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  tone?: 'cyan' | 'teal' | 'blue' | 'amber' | 'neutral';
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  year: string;
  category: string;
  tagline: string;
  overview: string;
  problem: string;
  implementation: string[];
  technologies: string[];
  githubUrl: string;
  diagram: {
    width: number;
    height: number;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
  orbitAngle: number;
  geometryType: 'octahedron' | 'icosahedron' | 'torus' | 'dodecahedron' | 'box' | 'cone';
}

export interface ExperienceSubsystem {
  id: string;
  label: string;
  badge: string;
  summary: string;
  details: string[];
  accent: 'cyan' | 'teal' | 'blue' | 'amber';
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  mode?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  subsystems?: ExperienceSubsystem[];
  diagram?: {
    title: string;
    width: number;
    height: number;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  fullVenue: string;
  year: string;
  summary: string;
  topics: string[];
  award?: string;
  githubUrl?: string;
}

export interface RoboticsPhase {
  phase: number;
  weeks: string;
  title: string;
  status: 'in_progress' | 'upcoming';
  detail: string;
  topics: string[];
}

export interface RoboticsDomain {
  id: string;
  title: string;
  status: 'building' | 'exploring' | 'target';
  description: string;
}

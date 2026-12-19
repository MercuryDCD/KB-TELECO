export type AreaId = string;
export type ConceptStatus = "seed" | "consolidated";
export type ThemeMode = "dark" | "light";
export type VisualStyle = "classic" | "ethereal" | "tactile";
export type SidebarMode = "routes" | "areas";
export type SupportedLocale = "en" | "es";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BacklinkRef {
  slug: string;
  title: string;
  area: AreaId;
  subarea?: string;
  areas: AreaId[];
  relation: "prerequisite" | "link";
}

export interface SiteMeta {
  id: string;
  title: string;
  brandName: string;
  kicker: string;
  lead: string;
  metaDescription: string;
  storagePrefix: string;
  defaultLanguage: string;
  languages: string[];
  langDotColors?: Record<string, string>;
}

export interface ConceptNode {
  slug: string;
  title: string;
  area: AreaId;
  subarea?: string;
  areas: AreaId[];
  status: ConceptStatus;
  sources: string[];
  aliases: string[];
  prerequisites: string[];
  updated: string;
  summary: string;
  toc: TocHeading[];
  outgoingLinks: string[];
  backlinks: BacklinkRef[];
}

export interface ConceptContent {
  slug: string;
  lang: string;
  html: string;
  updated: string;
}

export interface MapItem {
  slug: string;
  title: string;
  area: AreaId;
  subarea?: string;
  areas: AreaId[];
  description: string;
}

export interface MapBlock {
  id: string;
  title: string;
  description: string;
  items: MapItem[];
}

export interface MapPeriodMeta {
  year: number | null;
  term: number | null;
  periodKey: string | null;
}

export interface StudyMap {
  slug: string;
  title: string;
  subject: string;
  shortTitle: string;
  subtitle: string;
  semester: string | null;
  period: MapPeriodMeta;
  category: "period" | "thematic";
  sourceLabel: string | null;
  status: string;
  updated: string;
  summary: string;
  blocks: MapBlock[];
  orderedSlugs: string[];
}

export interface StudyMapContent {
  slug: string;
  lang: string;
  html: string;
  updated: string;
}

export interface GraphNode {
  slug: string;
  title: string;
  area: AreaId;
  subarea?: string;
  areas: AreaId[];
  status: ConceptStatus;
  sources?: string[];
  maps?: string[];
  degree: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: "prerequisite" | "link";
}

export interface AreaGroup {
  area: AreaId;
  label: string;
  color: string;
  orderedSlugs: string[];
  secondarySlugs: string[];
}

export interface KbDataset {
  generatedAt: string;
  meta: SiteMeta;
  concepts: Record<string, ConceptNode>;
  maps: Record<string, StudyMap>;
  mapOrder: string[];
  areas: AreaGroup[];
  graph: {
    nodes: GraphNode[];
    edges: GraphEdge[];
  };
}

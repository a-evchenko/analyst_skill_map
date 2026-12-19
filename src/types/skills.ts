export type SkillLevel =
  | "junior"
  | "middle"
  | "senior"
  | "staff";

export type SkillCategory =
  | "analytics skills"
  | "sql"
  | "python"
  | "bi"
  | "excel"
  | "ml"
  | "statistics"
  | "analytics_methods"
  | "soft_skills"
  | "domain_expertise"
  | "data_platform";

export type InterviewPriority =
  | "mandatory"
  | "recommended";


export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  levels: SkillLevel[];
  interview: InterviewPriority[];
  dependencies?: string[];
  description?: string;
  parentId?: string;
  treeLevel: number;
  order: number;
}
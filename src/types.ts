export interface StudentInput {
  digital_content_type: string;
  title: string;
  reason: string;
  student_name: string;
}

export interface AnalysisData {
  refined_reason: string;
  content_description: string;
  ai_educational_note: string;
  image_prompt: string;
}

export interface SavedCard {
  id: string;
  student_name: string;
  title: string;
  digital_content_type: string;
  refined_reason: string;
  content_description: string;
  ai_educational_note: string;
  image_prompt: string;
  createdAt: string;
}

export interface GroundingSource {
  title: string;
  url: string;
}

export interface GroundingMetadata {
  sources: GroundingSource[];
  queries: string[];
}

export interface AnalysisResponse {
  success: boolean;
  data: AnalysisData;
  grounding: GroundingMetadata;
}

export enum AppPhase {
  INPUT = "INPUT",
  ANALYZING = "ANALYZING",
  RESULT = "RESULT",
  DASHBOARD = "DASHBOARD",
}

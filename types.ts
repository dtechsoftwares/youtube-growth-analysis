
export interface GrowthPlanStep {
  step: number;
  action: string;
  description: string;
}

export interface AnalysisResult {
  overallReview: string;
  seoOpportunities: string[];
  thumbnailSuggestions: string[];
  titleOptimizations: string[];
  tagRecommendations: string[];
  growthPlan: GrowthPlanStep[];
}

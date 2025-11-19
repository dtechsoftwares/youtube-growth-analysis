
import React from 'react';
import { ResultCard } from './ResultCard';

interface GrowthPlanStep {
  step: number;
  action: string;
  description: string;
}

interface AnalysisResult {
  overallReview: string;
  seoOpportunities: string[];
  thumbnailSuggestions: string[];
  titleOptimizations: string[];
  tagRecommendations: string[];
  growthPlan: GrowthPlanStep[];
}

interface AnalysisResultsProps {
  results: AnalysisResult;
}

const icons = {
  review: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  ),
  seo: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
  ),
  thumbnail: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
  ),
  title: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
  ),
  tags: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-5 5a2 2 0 01-2.828 0l-7-7A2 2 0 013 8V3a2 2 0 012-2h2z" /></svg>
  ),
  plan: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
  )
};

const CheckmarkIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);


export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ results }) => {
  return (
    <div id="analysis-results-container" className="space-y-8 mt-12 animate-[fadeIn_0.5s_ease-in-out]">
      <ResultCard title="Overall Review" icon={icons.review}>
        <p className="text-lg">{results.overallReview}</p>
      </ResultCard>

      <div className="grid md:grid-cols-2 gap-8">
        <ResultCard title="SEO Opportunities" icon={icons.seo}>
          <ul className="space-y-3">
            {results.seoOpportunities.map((item, index) => (
              <li key={index} className="flex items-start gap-3"><CheckmarkIcon /><span>{item}</span></li>
            ))}
          </ul>
        </ResultCard>
        <ResultCard title="Thumbnail Suggestions" icon={icons.thumbnail}>
          <ul className="space-y-3">
            {results.thumbnailSuggestions.map((item, index) => (
              <li key={index} className="flex items-start gap-3"><CheckmarkIcon /><span>{item}</span></li>
            ))}
          </ul>
        </ResultCard>
        <ResultCard title="Title Optimizations" icon={icons.title}>
          <ul className="space-y-3">
            {results.titleOptimizations.map((item, index) => (
               <li key={index} className="flex items-start gap-3"><CheckmarkIcon /><span>{item}</span></li>
            ))}
          </ul>
        </ResultCard>
        <ResultCard title="Tag Recommendations" icon={icons.tags}>
          <div className="flex flex-wrap gap-2">
            {results.tagRecommendations.map((tag, index) => (
              <span key={index} className="bg-gray-700 text-cyan-300 text-sm font-medium px-3 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </ResultCard>
      </div>

      <div>
        <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-400">
                Your 4-Step Growth Plan
            </h2>
        </div>
        <div className="space-y-6">
          {[...results.growthPlan].sort((a,b) => a.step - b.step).map((step, index) => (
             <div key={index} className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 flex flex-col md:flex-row items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-fuchsia-600 to-cyan-500 rounded-full flex items-center justify-center text-white font-extrabold text-2xl shadow-lg">
                    {step.step}
                </div>
                <div>
                    <h4 className="font-bold text-xl mb-1 text-gray-100">{step.action}</h4>
                    <p className="text-gray-300">{step.description}</p>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

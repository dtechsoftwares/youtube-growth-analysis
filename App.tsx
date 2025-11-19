
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ChannelInput } from './components/ChannelInput';
import { AnalysisResults } from './components/AnalysisResults';
import { LoadingSpinner } from './components/LoadingSpinner';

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

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async (channelUrl: string) => {
    if (!channelUrl) {
      setError('Please enter a YouTube channel URL.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const { analyzeChannel } = await import('./services/geminiService');
      const result = await analyzeChannel(channelUrl);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the channel. The AI may be busy, or the URL is invalid. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = () => {
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
  };

  const handleDownloadPdf = async () => {
    const reportElement = document.getElementById('analysis-results-container');
    if (!reportElement) {
      setError("Could not find report content to download.");
      return;
    }

    setIsDownloadingPdf(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).default;

      const canvas = await html2canvas(reportElement, {
          scale: 2, // Higher scale for better quality
          backgroundColor: '#111827', // Match body bg color
          useCORS: true,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save('YouTube_Growth_Analysis.pdf');

    } catch (err) {
      console.error("Error generating PDF:", err);
      setError("Sorry, there was an issue creating the PDF. Please try again.");
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <Header />
        
        {!analysisResult && !isLoading && (
          <div className="max-w-3xl mx-auto mt-8">
            <ChannelInput onSubmit={handleAnalyze} isLoading={isLoading} />
          </div>
        )}

        {isLoading && (
          <div className="text-center mt-12">
            <LoadingSpinner />
            <p className="mt-4 text-lg text-fuchsia-400 animate-pulse">
              AI is analyzing your channel... This may take a moment.
            </p>
          </div>
        )}

        {error && (
          <div className="max-w-3xl mx-auto mt-8 text-center bg-red-900/50 border border-red-700 p-4 rounded-lg">
            <p className="font-semibold">An Error Occurred</p>
            <p className="text-red-300">{error}</p>
          </div>
        )}

        {analysisResult && !isLoading && (
          <>
            <AnalysisResults results={analysisResult} />
            <div className="text-center mt-12 flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={handleDownloadPdf}
                disabled={isDownloadingPdf}
                className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-500/50 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100"
              >
                {isDownloadingPdf ? 'Downloading...' : 'Download PDF'}
              </button>
              <button
                onClick={handleReset}
                className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-fuchsia-500/50"
              >
                Analyze Another Channel
              </button>
            </div>
          </>
        )}
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by DTECHSOFTWARES. For educational and demonstrative purposes only.</p>
      </footer>
    </div>
  );
};

export default App;

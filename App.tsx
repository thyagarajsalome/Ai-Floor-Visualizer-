import React, { useState, useCallback } from 'react';
import { AppStep } from './types';
import type { RoomAnalysis, FlooringRecommendation, Product } from './types';
import { analyzeImage, getRecommendations, visualizeFloor } from './services/geminiService';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import AnalysisView from './components/AnalysisView';
import RecommendationView from './components/RecommendationView';
import VisualizationView from './components/VisualizationView';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.UPLOAD);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  
  // State for data across steps
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [roomAnalysis, setRoomAnalysis] = useState<RoomAnalysis | null>(null);
  const [recommendations, setRecommendations] = useState<FlooringRecommendation[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const resetState = () => {
    setStep(AppStep.UPLOAD);
    setError(null);
    setLoadingMessage('');
    setImageFile(null);
    setImageUrl('');
    setRoomAnalysis(null);
    setRecommendations([]);
    setSelectedCategory('');
  }

  const handleFileUpload = async (file: File) => {
    setLoadingMessage('Analyzing your room...');
    setImageFile(file);
    setImageUrl(URL.createObjectURL(file));
    setError(null);

    try {
      const analysis = await analyzeImage(file);
      setRoomAnalysis(analysis);
      setStep(AppStep.ANALYSIS);
    } catch (e) {
      console.error(e);
      setError('Failed to analyze the image. Please try another one.');
      resetState();
    } finally {
      setLoadingMessage('');
    }
  };

  const handleAnalysisConfirm = async (confirmedAnalysis: RoomAnalysis) => {
    setLoadingMessage('Getting recommendations...');
    setRoomAnalysis(confirmedAnalysis);
    setStep(AppStep.RECOMMENDATION);
    setError(null);
    
    try {
        const recs = await getRecommendations(confirmedAnalysis);
        setRecommendations(recs);
    } catch(e) {
        console.error(e);
        setError('Failed to get recommendations. Please try again.');
        setStep(AppStep.ANALYSIS); // Go back to analysis step
    } finally {
        setLoadingMessage('');
    }
  };
  
  const handleCategorySelect = (category: string) => {
      setSelectedCategory(category);
      setStep(AppStep.VISUALIZE);
  };

  const handleVisualize = useCallback(async (product: Product): Promise<string> => {
    if (!imageFile) {
        throw new Error("Original image file is missing.");
    }
    return await visualizeFloor(imageFile, product.description);
  }, [imageFile]);

  const renderContent = () => {
    if (loadingMessage) {
      return <div className="flex justify-center items-center h-64"><Spinner message={loadingMessage} /></div>;
    }

    switch (step) {
      case AppStep.UPLOAD:
        return <FileUpload onFileUpload={handleFileUpload} isLoading={!!loadingMessage} />;
      case AppStep.ANALYSIS:
        if (roomAnalysis && imageUrl) {
            return <AnalysisView 
                        initialAnalysis={roomAnalysis} 
                        imageUrl={imageUrl} 
                        onConfirm={handleAnalysisConfirm}
                        onBack={resetState}
                   />;
        }
        return null;
      case AppStep.RECOMMENDATION:
        if(roomAnalysis) {
            return <RecommendationView 
                        analysis={roomAnalysis}
                        recommendations={recommendations}
                        isLoading={recommendations.length === 0}
                        onSelectCategory={handleCategorySelect}
                        onBack={() => setStep(AppStep.ANALYSIS)}
                    />
        }
        return null;
      case AppStep.VISUALIZE:
        if (imageFile && imageUrl && selectedCategory) {
            return <VisualizationView 
                        originalImageFile={imageFile}
                        originalImageUrl={imageUrl}
                        selectedCategory={selectedCategory}
                        onVisualize={handleVisualize}
                        onBack={() => setStep(AppStep.RECOMMENDATION)}
                    />
        }
        return null;
      default:
        return <div>Invalid step</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header />
      <main>
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}
          {renderContent()}
        </div>
      </main>
      <footer className="text-center py-4 mt-8 text-gray-500 text-sm">
        <p>Powered by Gemini AI. For demonstration purposes only.</p>
      </footer>
    </div>
  );
};

export default App;

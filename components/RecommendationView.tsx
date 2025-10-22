import React from 'react';
import type { FlooringRecommendation, RoomAnalysis } from '../types';
import Button from './Button';
import Card from './Card';
import Spinner from './Spinner';

interface RecommendationViewProps {
  analysis: RoomAnalysis;
  recommendations: FlooringRecommendation[];
  isLoading: boolean;
  onSelectCategory: (category: string) => void;
  onBack: () => void;
}

const RecommendationView: React.FC<RecommendationViewProps> = ({ analysis, recommendations, isLoading, onSelectCategory, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Flooring Recommendations</h2>
      <p className="text-lg text-gray-600 mb-8">Based on your {analysis.interiorStyle} {analysis.roomType}, here's what we suggest:</p>

      {isLoading && <Card><Spinner message="Generating recommendations..." /></Card>}
      
      {!isLoading && (
        <div className="grid md:grid-cols-3 gap-8">
          {recommendations.map(rec => (
            <Card key={rec.type} className="flex flex-col">
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-semibold text-gray-900">{rec.type}</h3>
                <p className="mt-2 text-gray-600">{rec.reason}</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-b-xl">
                 <Button onClick={() => onSelectCategory(rec.type)} className="w-full">
                    View Options
                 </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
      <div className="mt-12">
        <Button onClick={onBack} variant="secondary">Back to Analysis</Button>
      </div>
    </div>
  );
};

export default RecommendationView;

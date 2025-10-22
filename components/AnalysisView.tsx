import React, { useState, useEffect } from 'react';
import type { RoomAnalysis } from '../types';
import { INTERIOR_STYLES, ROOM_TYPES, FLOOR_TYPES } from '../constants';
import Button from './Button';
import Card from './Card';

interface AnalysisViewProps {
  initialAnalysis: RoomAnalysis;
  imageUrl: string;
  onConfirm: (analysis: RoomAnalysis) => void;
  onBack: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ initialAnalysis, imageUrl, onConfirm, onBack }) => {
  const [analysis, setAnalysis] = useState<RoomAnalysis>(initialAnalysis);

  useEffect(() => {
    setAnalysis(initialAnalysis);
  }, [initialAnalysis]);

  const handleConfirm = () => {
    onConfirm(analysis);
  };

  const handleSelectChange = (field: keyof RoomAnalysis, value: string) => {
    setAnalysis(prev => ({ ...prev, [field]: value }));
  };
  
  const SelectField: React.FC<{label: string, value: string, options: string[], field: keyof RoomAnalysis}> = ({label, value, options, field}) => (
    <div>
        <label htmlFor={field} className="block text-sm font-medium text-gray-700">{label}</label>
        <select
            id={field}
            name={field}
            value={value}
            onChange={(e) => handleSelectChange(field, e.target.value)}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        >
            {options.map(option => <option key={option} value={option}>{option}</option>)}
        </select>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
        <Card>
            <div className="grid md:grid-cols-2">
                <div className="p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Confirm Room Details</h2>
                    <p className="text-gray-600 mb-6">Our AI detected the following. Adjust if needed to get the best recommendations.</p>
                    <div className="space-y-4">
                        <SelectField label="Room Type" value={analysis.roomType} options={ROOM_TYPES} field="roomType" />
                        <SelectField label="Interior Style" value={analysis.interiorStyle} options={INTERIOR_STYLES} field="interiorStyle" />
                        <SelectField label="Current Floor" value={analysis.currentFloor} options={FLOOR_TYPES} field="currentFloor" />
                    </div>
                    <div className="mt-8 flex items-center justify-between">
                        <Button onClick={onBack} variant="secondary">Upload New</Button>
                        <Button onClick={handleConfirm}>Confirm & Get Recommendations</Button>
                    </div>
                </div>
                <div className="hidden md:block">
                    <img src={imageUrl} alt="User's room" className="object-cover h-full w-full rounded-r-xl"/>
                </div>
            </div>
        </Card>
    </div>
  );
};

export default AnalysisView;

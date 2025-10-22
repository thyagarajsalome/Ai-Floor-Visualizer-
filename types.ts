export enum AppStep {
  UPLOAD = 'UPLOAD',
  ANALYSIS = 'ANALYSIS',
  RECOMMENDATION = 'RECOMMENDATION',
  VISUALIZE = 'VISUALIZE',
}

export interface RoomAnalysis {
  roomType: string;
  interiorStyle: string;
  currentFloor: string;
}

export interface FlooringRecommendation {
    type: string;
    reason: string;
}

export interface Product {
  id: string;
  name: string;
  imageUrl: string;
  retailer: string;
  affiliateLink: string;
  description: string;
}

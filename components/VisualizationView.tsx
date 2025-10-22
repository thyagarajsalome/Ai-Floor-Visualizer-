import React, { useState } from 'react';
import type { Product } from '../types';
import Button from './Button';
import Card from './Card';
import Spinner from './Spinner';
import { PRODUCT_CATEGORIES } from '../constants';

interface VisualizationViewProps {
  originalImageFile: File;
  originalImageUrl: string;
  selectedCategory: string;
  onVisualize: (product: Product) => Promise<string>;
  onBack: () => void;
}

const VisualizationView: React.FC<VisualizationViewProps> = ({ originalImageUrl, selectedCategory, onVisualize, onBack }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [visualizedImageUrl, setVisualizedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const products = PRODUCT_CATEGORIES[selectedCategory] || [];

  const handleProductSelect = async (product: Product) => {
    setSelectedProduct(product);
    setVisualizedImageUrl(null);
    setIsLoading(true);
    setError(null);
    try {
        const newImageUrl = await onVisualize(product);
        setVisualizedImageUrl(newImageUrl);
    } catch (e) {
        console.error("Visualization failed:", e);
        setError("Sorry, we couldn't visualize this floor. Please try another one.");
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Visualizer */}
            <div className="lg:col-span-2">
                <Card>
                    <div className="relative aspect-w-4 aspect-h-3">
                        {isLoading ? (
                            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                                <Spinner message="Applying new flooring..." />
                            </div>
                        ) : (
                            <>
                                <img src={visualizedImageUrl || originalImageUrl} alt="Room with flooring" className="object-cover w-full h-full rounded-t-xl" />
                                {visualizedImageUrl && (
                                    <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white text-sm px-3 py-1 rounded-full">
                                        ✨ Visualized ✨
                                    </div>
                                )}
                            </>
                        )}
                         {error && <div className="absolute inset-0 flex items-center justify-center bg-red-100 text-red-700 p-4">{error}</div>}
                    </div>
                    {selectedProduct && (
                        <div className="p-6 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">{selectedProduct.name}</h3>
                                <p className="text-gray-600">Available at {selectedProduct.retailer}</p>
                            </div>
                            <Button onClick={() => window.open(selectedProduct.affiliateLink, '_blank')} variant="primary">
                                Buy at {selectedProduct.retailer}
                            </Button>
                        </div>
                    )}
                </Card>
            </div>
            {/* Product Selector */}
            <div className="lg:col-span-1">
                <Card>
                   <div className="p-6 border-b">
                     <h3 className="text-xl font-semibold text-gray-800">Choose a Product</h3>
                     <p className="text-gray-600 mt-1">Select a flooring option from <span className="font-bold">{selectedCategory}</span> to visualize it.</p>
                   </div>
                   <div className="max-h-[60vh] overflow-y-auto">
                     {products.map(product => (
                       <div 
                         key={product.id} 
                         onClick={() => handleProductSelect(product)}
                         className={`flex items-center p-4 border-b cursor-pointer transition-colors ${selectedProduct?.id === product.id ? 'bg-indigo-100' : 'hover:bg-gray-50'}`}
                       >
                         <img src={product.imageUrl} alt={product.name} className="w-16 h-16 rounded-md object-cover mr-4" />
                         <div>
                            <p className="font-semibold text-gray-800">{product.name}</p>
                            <p className="text-sm text-gray-500">{product.retailer}</p>
                         </div>
                       </div>
                     ))}
                   </div>
                </Card>
                 <div className="mt-8 text-center">
                    <Button onClick={onBack} variant="secondary">Back to Recommendations</Button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default VisualizationView;

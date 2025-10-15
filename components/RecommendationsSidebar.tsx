import React, { useState, useEffect } from 'react';
import { UserInput, CalculationResults } from '../types';
import { getRecommendations } from '../services/geminiService';
import { BulbIcon } from './Icons';

interface RecommendationsSidebarProps {
  userInput: UserInput;
  results: CalculationResults | null;
}

const RecommendationsSidebar: React.FC<RecommendationsSidebarProps> = ({ userInput, results }) => {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!results) {
      return;
    }

    const fetchRecommendations = async () => {
      setLoading(true);
      setError(null);
      setRecommendations([]); // Clear previous recommendations
      try {
        const newRecs = await getRecommendations(userInput, results);
        setRecommendations(newRecs);
      } catch (e: any) {
        setError(e.message || "Öneriler alınamadı.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [userInput, results]);

  if (!results) return null;

  const renderContent = () => {
    if (loading) {
      return (
        <div className="space-y-4 animate-pulse">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 bg-yellow-300 rounded-full mt-1 flex-shrink-0"></div>
              <div className="flex-1 space-y-2 py-1">
                 <div className="h-2 bg-slate-300 rounded col-span-2"></div>
                 <div className="h-2 bg-slate-300 rounded col-span-1 mt-2"></div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return <p className="text-sm text-red-700 bg-red-100 p-3 rounded-md">{error}</p>;
    }

    if (recommendations.length === 0) {
      return <p className="text-sm text-slate-600">Şu anda gösterilecek bir öneri bulunmuyor.</p>;
    }

    return (
      <ul className="space-y-4">
        {recommendations.map((o, index) => (
          <li key={index} className="flex items-start gap-3">
            <BulbIcon className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
            <p className="text-sm text-slate-700">{o}</p>
          </li>
        ))}
      </ul>
    );
  };


  return (
    <aside className="w-full lg:w-1/3 xl:w-1/4">
      <div className="sticky top-8 bg-blue-50 border border-blue-200 p-6 rounded-xl">
        <h2 className="text-xl font-bold mb-4 text-blue-800">🧠 Yapay Zeka Önerileri</h2>
        {renderContent()}
      </div>
    </aside>
  );
};

export default RecommendationsSidebar;

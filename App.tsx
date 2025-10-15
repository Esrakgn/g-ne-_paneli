
import React, { useState, useEffect, useCallback } from 'react';
import { UserInput, CalculationResults, PanelType, User } from './types';
import { PANEL_DATA } from './constants';
import { getCoordinatesForCity, getYearlySunshineHours } from './services/apiService';
import { analyzeFeedback } from './services/geminiService';
import { HeaderIcon, SunIcon } from './components/Icons';
import InputSection from './components/InputSection';
import ResultsSection from './components/ResultsSection';
import StorageSection from './components/StorageSection';
import ComparisonSection from './components/ComparisonSection';
import RecommendationsSidebar from './components/RecommendationsSidebar';
import FeedbackSection from './components/FeedbackSection';
import LoginPanel from './components/LoginPanel';
import ProfileSection from './components/ProfileSection';
import ShareSection from './components/ShareSection';

type Tab = 'calculator' | 'user';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<UserInput>({
    sehir: 'Ankara',
    panelTipi: 'Monokristalin',
    alan: 20,
    verimlilik: 85,
  });
  const [results, setResults] = useState<CalculationResults | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('calculator');
  const [user, setUser] = useState<User | null>(null);

  const performCalculations = useCallback(async () => {
    setLoading(true);
    setError(null);
    setResults(null); // Clear previous results immediately
    try {
      const coords = await getCoordinatesForCity(userInput.sehir);
      
      const yearlySunshineHours = await getYearlySunshineHours(coords.lat, coords.lon);

      const panelInfo = PANEL_DATA[userInput.panelTipi];
      const effectivePowerKw = userInput.alan * 1 * panelInfo.verimlilik * (userInput.verimlilik / 100);
      const yearlyEnergyKwh = effectivePowerKw * yearlySunshineHours;
      const dailyEnergyKwh = yearlyEnergyKwh / 365;
      const carbonSavingsKg = yearlyEnergyKwh * 0.4;
      const totalCost = userInput.alan * panelInfo.fiyat;
      const yearlySavingsTl = yearlyEnergyKwh * 1.5;

      setResults({
        dailyEnergyKwh,
        yearlyEnergyKwh,
        carbonSavingsKg,
        totalCost,
        yearlySavingsTl,
        yearlySunshineHours,
      });
    } catch (e: any) {
      setError(e.message || 'Hesaplama sırasında bir hata oluştu.');
      setResults(null);
    } finally {
      setLoading(false);
    }
  }, [userInput]);

  useEffect(() => {
    performCalculations();
  }, [performCalculations]);

  const handleLoginSuccess = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleFeedbackSubmit = async (feedback: string) => {
    try {
      const category = await analyzeFeedback(feedback);
      return `Geri bildiriminiz başarıyla gönderildi ve '${category}' olarak kategorize edildi. Teşekkürler!`;
    } catch (e) {
      console.error("Feedback analysis failed:", e);
      // Propagate the error to the UI component to be displayed
      throw e;
    }
  };

  const TabButton: React.FC<{ tabName: Tab; label: string }> = ({ tabName, label }) => (
      <button
        onClick={() => setActiveTab(tabName)}
        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors duration-200
          ${activeTab === tabName
            ? 'border-b-2 border-blue-600 text-blue-600'
            : 'text-slate-500 hover:text-blue-600'
          }`}
      >
        {label}
      </button>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <HeaderIcon />
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            Güneş Paneli Platformu
          </h1>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <main className="flex-1">
             <div className="border-b border-slate-200 mb-6">
                <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                    <TabButton tabName="calculator" label="Hesaplayıcı" />
                    <TabButton tabName="user" label={user ? 'Kullanıcı Paneli' : 'Kullanıcı Girişi'} />
                </nav>
            </div>
            
            {activeTab === 'calculator' && (
               <div className="space-y-8">
                <InputSection userInput={userInput} setUserInput={setUserInput} />

                {loading && (
                  <div className="flex justify-center items-center h-64 bg-white rounded-xl shadow">
                    <SunIcon className="w-16 h-16 text-yellow-500 animate-spin" />
                    <p className="ml-4 text-lg font-semibold text-slate-600">Hesaplanıyor...</p>
                  </div>
                )}

                {error && (
                  <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                    <strong>Hata:</strong> {error}
                  </div>
                )}

                {results && !loading && !error && (
                  <>
                    <ResultsSection results={results} userInput={userInput} />
                    <StorageSection dailyEnergyKwh={results.dailyEnergyKwh} />
                    <ComparisonSection
                      baseUserInput={userInput}
                      baseResults={results}
                    />
                    <FeedbackSection onSubmit={handleFeedbackSubmit} />
                    <ShareSection results={results} userInput={userInput} />
                  </>
                )}
              </div>
            )}

            {activeTab === 'user' && (
              <>
                {user ? (
                  <ProfileSection user={user} onLogout={handleLogout} />
                ) : (
                  <LoginPanel onLoginSuccess={handleLoginSuccess} />
                )}
              </>
            )}

          </main>
          
          {activeTab === 'calculator' && (
            <RecommendationsSidebar
              userInput={userInput}
              results={results}
            />
          )}
        </div>
      </div>

      <footer className="text-center py-4 text-sm text-slate-500 mt-8">
        <p>&copy; {new Date().getFullYear()} Güneş Paneli Platformu. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
};

export default App;

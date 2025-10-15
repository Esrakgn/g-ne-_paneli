import React from 'react';
import { UserInput, PanelType } from '../types';
import { TURKIYE_ILLER, PANEL_DATA } from '../constants';

interface InputSectionProps {
  userInput: UserInput;
  setUserInput: React.Dispatch<React.SetStateAction<UserInput>>;
}

const InputSection: React.FC<InputSectionProps> = ({ userInput, setUserInput }) => {
  const handleInputChange = <K extends keyof UserInput,>(key: K, value: UserInput[K]) => {
    setUserInput(prev => ({ ...prev, [key]: value }));
  };

  return (
    <section className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4 text-slate-700">Giriş Parametreleri</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <label htmlFor="sehir" className="block text-sm font-medium text-slate-600 mb-1">Şehir</label>
          <select
            id="sehir"
            value={userInput.sehir}
            onChange={(e) => handleInputChange('sehir', e.target.value)}
            className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-yellow-50"
          >
            {TURKIYE_ILLER.map(il => <option key={il} value={il}>{il}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="panelTipi" className="block text-sm font-medium text-slate-600 mb-1">Panel Tipi</label>
          <select
            id="panelTipi"
            value={userInput.panelTipi}
            onChange={(e) => handleInputChange('panelTipi', e.target.value as PanelType)}
            className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-yellow-50"
          >
            {Object.keys(PANEL_DATA).map(tip => <option key={tip} value={tip}>{tip}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="alan" className="block text-sm font-medium text-slate-600 mb-1">Panel Alanı (m²)</label>
          <input
            type="number"
            id="alan"
            value={userInput.alan}
            onChange={(e) => handleInputChange('alan', Math.max(1, parseInt(e.target.value, 10) || 1))}
            min="1"
            max="1000"
            className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-yellow-50"
          />
        </div>
        <div className="md:col-span-2 lg:col-span-4">
            <label htmlFor="verimlilik" className="block text-sm font-medium text-slate-600 mb-1">
                Sistem Verimliliği ({userInput.verimlilik}%)
            </label>
            <input
                type="range"
                id="verimlilik"
                min="10"
                max="100"
                value={userInput.verimlilik}
                onChange={(e) => handleInputChange('verimlilik', parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-yellow-500"
            />
        </div>
      </div>
    </section>
  );
};

export default InputSection;
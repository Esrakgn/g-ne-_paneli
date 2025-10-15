
import React, { useState, useEffect, useCallback } from 'react';
import { UserInput, CalculationResults, PanelType } from '../types';
import { TURKIYE_ILLER, PANEL_DATA } from '../constants';
import { getCoordinatesForCity, getYearlySunshineHours } from '../services/apiService';
import { SunIcon } from './Icons';

interface ComparisonSectionProps {
  baseUserInput: UserInput;
  baseResults: CalculationResults;
}

const ComparisonSection: React.FC<ComparisonSectionProps> = ({ baseUserInput, baseResults }) => {
  const [compareCity, setCompareCity] = useState<string>(TURKIYE_ILLER.find(c => c !== baseUserInput.sehir) || 'İstanbul');
  const [compareResults, setCompareResults] = useState<CalculationResults | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const filteredCities = TURKIYE_ILLER.filter(c => c !== baseUserInput.sehir);

  const performComparison = useCallback(async () => {
    if (!compareCity || compareCity === baseUserInput.sehir) {
        setCompareResults(null);
        return;
    }
    setLoading(true);
    setError(null);
    try {
      const coords = await getCoordinatesForCity(compareCity);
      if (!coords) throw new Error('Şehir koordinatları alınamadı.');

      const yearlySunshineHours = await getYearlySunshineHours(coords.lat, coords.lon);
      if (yearlySunshineHours <= 0) throw new Error('Güneşlenme verisi alınamadı.');

      const panelInfo = PANEL_DATA[baseUserInput.panelTipi as PanelType];
      const effectivePowerKw = baseUserInput.alan * 1 * panelInfo.verimlilik * (baseUserInput.verimlilik / 100);
      const yearlyEnergyKwh = effectivePowerKw * yearlySunshineHours;
      
      setCompareResults({
        dailyEnergyKwh: yearlyEnergyKwh / 365,
        yearlyEnergyKwh,
        carbonSavingsKg: yearlyEnergyKwh * 0.4,
        totalCost: baseUserInput.alan * panelInfo.fiyat,
        yearlySavingsTl: yearlyEnergyKwh * 1.5,
        yearlySunshineHours,
      });

    } catch (e: any) {
      setError(e.message);
      setCompareResults(null);
    } finally {
      setLoading(false);
    }
  }, [compareCity, baseUserInput.sehir, baseUserInput.alan, baseUserInput.panelTipi, baseUserInput.verimlilik]);

  useEffect(() => {
    performComparison();
  }, [performComparison]);
  
  const data = [
      {kriter: 'Yıllık Güneşlenme', unit: 'saat', base: baseResults.yearlySunshineHours, compare: compareResults?.yearlySunshineHours},
      {kriter: 'Yıllık Enerji Üretimi', unit: 'kWh', base: baseResults.yearlyEnergyKwh, compare: compareResults?.yearlyEnergyKwh},
      {kriter: 'Yıllık Tasarruf', unit: 'TL', base: baseResults.yearlySavingsTl, compare: compareResults?.yearlySavingsTl},
      {kriter: 'Yıllık Karbon Engelleme', unit: 'kg CO₂', base: baseResults.carbonSavingsKg, compare: compareResults?.carbonSavingsKg},
  ]

  return (
    <section className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4 text-slate-700">🌍 Farklı Lokasyon Karşılaştırması</h2>
      <div className="mb-4">
        <label htmlFor="compareCity" className="block text-sm font-medium text-slate-600 mb-1">Karşılaştırılacak Şehir</label>
        <select
          id="compareCity"
          value={compareCity}
          onChange={(e) => setCompareCity(e.target.value)}
          className="w-full md:w-1/2 p-2 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
        >
          {filteredCities.map(il => <option key={il} value={il}>{il}</option>)}
        </select>
      </div>

      {loading && <div className="flex items-center justify-center p-4"><SunIcon className="w-8 h-8 text-yellow-500 animate-spin" /> <span className="ml-2">Veriler Yükleniyor...</span></div>}
      {error && <div className="p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>}
      
      {compareResults && !loading && (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Kriter</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">{baseUserInput.sehir}</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">{compareCity}</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {data.map(row => (
                  <tr key={row.kriter} className="hover:bg-slate-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{row.kriter}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{row.base.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} {row.unit}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{row.compare?.toLocaleString('tr-TR', { maximumFractionDigits: 0 }) ?? '-'} {row.unit}</td>
                  </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ComparisonSection;
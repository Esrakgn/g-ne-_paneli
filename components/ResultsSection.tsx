
import React, { useState } from 'react';
import jsPDF from 'jspdf';
import { CalculationResults, UserInput } from '../types';
import MetricCard from './MetricCard';
import { SunIcon, EnergyIcon, LeafIcon, MoneyIcon, PdfIcon } from './Icons';

interface ResultsSectionProps {
  results: CalculationResults;
  userInput: UserInput;
}

const ResultsSection: React.FC<ResultsSectionProps> = ({ results, userInput }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPdf = () => {
    if (!results) return;
    setIsDownloading(true);
    
    try {
        const doc = new jsPDF();
        const pageHeight = doc.internal.pageSize.height;
        const pageWidth = doc.internal.pageSize.width;
        let y = 20;

        // ---- PDF Header ----
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(22);
        doc.setTextColor(40, 40, 40);
        doc.text('Güneş Paneli Analiz Raporu', 15, y);
        
        y += 8;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Oluşturma Tarihi: ${new Date().toLocaleDateString('tr-TR')}`, 15, y);
        y += 15;

        const addSectionTitle = (title: string) => {
            doc.setFontSize(14);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(255, 255, 255); // White text
            doc.setFillColor(75, 85, 99); // bg-slate-600
            doc.rect(15, y - 5, pageWidth - 30, 10, 'F');
            doc.text(title, 20, y);
            y += 15;
        };

        const addKeyValuePair = (key: string, value: string) => {
            doc.setFontSize(11);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(50, 50, 50);
            doc.text(key, 20, y);
            
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(80, 80, 80);
            doc.text(value, 90, y);
            y += 9;
            if (y > pageHeight - 30) { // Add new page if content overflows
              doc.addPage();
              y = 20;
            }
        };

        // ---- Input Section ----
        addSectionTitle('Giriş Parametreleri');
        addKeyValuePair('Şehir:', userInput.sehir);
        addKeyValuePair('Panel Tipi:', userInput.panelTipi);
        addKeyValuePair('Panel Alanı:', `${userInput.alan} m²`);
        addKeyValuePair('Sistem Verimliliği:', `%${userInput.verimlilik}`);
        y += 5;

        // ---- Results Section ----
        addSectionTitle('Hesaplama Sonuçları');
        addKeyValuePair('Yıllık Güneşlenme Süresi:', `${results.yearlySunshineHours.toFixed(0)} saat`);
        addKeyValuePair('Günlük Enerji Üretimi:', `${results.dailyEnergyKwh.toFixed(2)} kWh`);
        addKeyValuePair('Yıllık Enerji Üretimi:', `${results.yearlyEnergyKwh.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} kWh`);
        addKeyValuePair('Yıllık Karbon Engelleme:', `${results.carbonSavingsKg.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} kg CO₂`);
        addKeyValuePair('Tahmini Panel Maliyeti:', `${results.totalCost.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} TL`);
        addKeyValuePair('Tahmini Yıllık Tasarruf:', `${results.yearlySavingsTl.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} TL`);
        
        // ---- PDF Footer ----
        const footerY = pageHeight - 20;
        doc.setDrawColor(220, 220, 220);
        doc.setLineWidth(0.5);
        doc.line(15, footerY - 5, pageWidth - 15, footerY - 5);
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text('Bu rapor, sağlanan verilere dayalı bir tahmindir. Gerçek sonuçlar değişiklik gösterebilir.', 15, footerY);
        doc.text(`© ${new Date().getFullYear()} Güneş Paneli Platformu`, 15, footerY + 5);

        doc.save(`Gunes_Paneli_Raporu_${userInput.sehir}.pdf`);

    } catch (error) {
        console.error("PDF oluşturulurken hata oluştu:", error);
        alert("PDF oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
        setIsDownloading(false);
    }
  };


  return (
    <section className="bg-white p-6 rounded-xl shadow">
      <div className="flex flex-wrap justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-700">📈 Hesap Sonuçları</h2>
        <button
          onClick={handleDownloadPdf}
          disabled={isDownloading}
          className="flex items-center gap-2 bg-slate-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 disabled:bg-slate-400 disabled:cursor-wait transition-colors"
        >
          {isDownloading ? (
            <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>İndiriliyor...</span>
            </>
          ) : (
            <>
              <PdfIcon className="w-5 h-5" />
              <span>PDF İndir</span>
            </>
          )}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <MetricCard
          title="Günlük Enerji Üretimi"
          value={results.dailyEnergyKwh.toFixed(2)}
          unit="kWh"
          icon={<EnergyIcon className="w-6 h-6 text-white" />}
          color="bg-blue-500"
        />
        <MetricCard
          title="Yıllık Enerji Üretimi"
          value={results.yearlyEnergyKwh.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}
          unit="kWh"
          icon={<SunIcon className="w-6 h-6 text-white" />}
          color="bg-yellow-500"
        />
        <MetricCard
          title="Yıllık Karbon Engelleme"
          value={results.carbonSavingsKg.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}
          unit="kg CO₂"
          icon={<LeafIcon className="w-6 h-6 text-white" />}
          color="bg-green-500"
        />
        <MetricCard
          title="Toplam Panel Maliyeti"
          value={results.totalCost.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}
          unit="TL"
          icon={<MoneyIcon className="w-6 h-6 text-white" />}
          color="bg-red-500"
        />
        <MetricCard
          title="Yıllık Tasarruf"
          value={results.yearlySavingsTl.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}
          unit="TL"
          icon={<MoneyIcon className="w-6 h-6 text-white" />}
          color="bg-teal-500"
        />
      </div>
    </section>
  );
};

export default ResultsSection;
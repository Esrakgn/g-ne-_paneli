import React, { useState, useMemo } from 'react';
import MetricCard from './MetricCard';
import { BatteryIcon, EnergyIcon } from './Icons';

interface StorageSectionProps {
  dailyEnergyKwh: number;
}

const StorageSection: React.FC<StorageSectionProps> = ({ dailyEnergyKwh }) => {
  const [yedekGun, setYedekGun] = useState(1);

  const bataryaKapasitesiWh = useMemo(() => {
    return dailyEnergyKwh * 1000 * yedekGun;
  }, [dailyEnergyKwh, yedekGun]);
  
  const depolamaDegerlendirmesi = useMemo(() => {
    if (bataryaKapasitesiWh < 5000) {
      return "Bu kapasite, temel cihazları çalıştırmak için küçük sistemlere yeterlidir.";
    } else if (bataryaKapasitesiWh < 10000) {
      return "Orta büyüklükte bir evin günlük enerji ihtiyacını karşılamak için uygundur.";
    } else {
      return "Yüksek enerji ihtiyacı olan evler veya küçük işletmeler için idealdir.";
    }
  }, [bataryaKapasitesiWh]);

  return (
    <section className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4 text-slate-700">🔋 Enerji Depolama Sistemi</h2>
      <p className="text-slate-600 mb-4">
        Sisteminizin güneşsiz günlerde de çalışması için gereken batarya kapasitesini hesaplayın.
      </p>
      
      <div className="mb-6">
        <label htmlFor="yedekGun" className="block text-sm font-medium text-slate-600 mb-2">
          Kaç Günlük Enerji Yedeklenmeli? ({yedekGun} gün)
        </label>
        <input
          type="range"
          id="yedekGun"
          min="1"
          max="10"
          value={yedekGun}
          onChange={(e) => setYedekGun(parseInt(e.target.value, 10))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         <MetricCard
          title="Depolanabilir Enerji"
          value={dailyEnergyKwh.toFixed(2)}
          unit="kWh/gün"
          icon={<EnergyIcon className="w-6 h-6 text-white" />}
          color="bg-blue-500"
        />
         <MetricCard
          title={`Gerekli Batarya Kapasitesi (${yedekGun} gün)`}
          value={bataryaKapasitesiWh.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}
          unit="Wh"
          icon={<BatteryIcon className="w-6 h-6 text-white" />}
          color="bg-green-600"
        />
      </div>
      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">{depolamaDegerlendirmesi}</p>
      </div>
    </section>
  );
};

export default StorageSection;
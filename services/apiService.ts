import { Coordinates } from '../types';

export const getCoordinatesForCity = async (city: string): Promise<Coordinates> => {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)},Turkey&limit=1`;
  try {
    const response = await fetch(url, {
      headers: {
        // A descriptive User-Agent is required by Nominatim's policy.
        'User-Agent': 'GunesPaneliHesaplayici/1.0 (bilgi@example.com)'
      }
    });
    if (!response.ok) {
        throw new Error(`Nominatim API hatası (${response.status})`);
    }
    const data = await response.json();
    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lon: parseFloat(data[0].lon),
      };
    }
    throw new Error(`'${city}' şehri için konum verisi bulunamadı.`);
  } catch (error) {
    console.error("Error fetching coordinates:", error);
    if (error instanceof Error) {
        // Re-throw with a more user-friendly context
        throw new Error(`Konum servisi hatası: ${error.message}`);
    }
    throw new Error("Konum bilgisi alınırken bilinmeyen bir hata oluştu.");
  }
};

export const getYearlySunshineHours = async (lat: number, lon: number): Promise<number> => {
  const formatDate = (date: Date) => date.toISOString().split('T')[0];

  const endDate = new Date();
  // Go back 2 days to ensure data availability, as yesterday might not be fully processed.
  endDate.setDate(endDate.getDate() - 2); 
  
  const startDate = new Date(endDate);
  startDate.setFullYear(startDate.getFullYear() - 1);
  
  const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${formatDate(startDate)}&end_date=${formatDate(endDate)}&daily=sunshine_duration&timezone=auto`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const reason = errorData.reason || response.statusText;
        throw new Error(`Open-Meteo API hatası: ${reason}`);
    }
    const data = await response.json();
    if (data && data.daily && Array.isArray(data.daily.sunshine_duration)) {
      const durationsInSeconds = (data.daily.sunshine_duration as any[]).filter(
        (d): d is number => typeof d === 'number' && isFinite(d)
      );
      
      // A full year should have at least ~300 days of data.
      if (durationsInSeconds.length < 300) {
        throw new Error(`Bu konum için yetersiz hava durumu verisi bulundu (${durationsInSeconds.length} gün). Lütfen başka bir şehir deneyin.`);
      }
      
      const totalSeconds = durationsInSeconds.reduce((sum, current) => sum + current, 0);
      const totalHours = totalSeconds / 3600;

      if (totalHours <= 100) { // Unrealistically low for a year in Turkey.
          throw new Error("Hesaplanan güneşlenme süresi beklenmedik şekilde düşük. Veri kaynağında bir sorun olabilir.");
      }

      return Math.round(totalHours);
    }
    throw new Error('Hava durumu API yanıtı beklenen formatta değil.');
  } catch (error) {
    console.error("Error fetching sunshine data:", error);
     if (error instanceof Error) {
        throw new Error(`Hava durumu verisi alınamadı: ${error.message}`);
    }
    throw new Error("Hava durumu verisi alınırken bilinmeyen bir hata oluştu.");
  }
};
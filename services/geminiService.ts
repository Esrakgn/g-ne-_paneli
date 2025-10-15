
import { GoogleGenAI } from "@google/genai";
import type { UserInput, CalculationResults } from '../types';

// Conditionally initialize the AI client based on the presence of the API key.
const apiKey = process.env.API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Helper function to check if the AI service is available before use.
const checkAiIsAvailable = () => {
    if (!ai) {
        throw new Error("Yapay zeka servisi şu anda kullanılamıyor (API anahtarı yapılandırılmamış).");
    }
}

export const analyzeFeedback = async (feedback: string): Promise<string> => {
  checkAiIsAvailable();
  
  if (!feedback.trim()) {
    return "Boş Geri Bildirim";
  }

  const prompt = `Aşağıdaki kullanıcı geri bildirimini şu kategorilerden birine ayır: Hata Raporu, Özellik İsteği, Olumlu Geri Bildirim, Genel Yorum. Sadece kategori adını döndür. Geri bildirim: "${feedback}"`;

  try {
    const response = await ai!.models.generateContent({
      model: 'gemini-2.5-flash-preview-04-17',
      contents: prompt,
    });
    
    const category = response.text.trim();
    return category || "Analiz Edilemedi";

  } catch (error) {
    console.error("Error analyzing feedback with Gemini:", error);
    throw new Error("Geri bildirim analizi sırasında bir hata oluştu.");
  }
};

export const getRecommendations = async (userInput: UserInput, results: CalculationResults): Promise<string[]> => {
  checkAiIsAvailable();
    
  const prompt = `
    Sen bir güneş enerjisi uzmanısın. Türkiye'deki bir kullanıcı için, onun güneş paneli kurulumu ve konumuna göre kişiselleştirilmiş, uygulanabilir öneriler ve ipuçları sun.

    Önemli bir görev olarak, kullanıcının seçtiği şehir olan '${userInput.sehir}' için hangi panel tipinin (örneğin Monokristalin, Polikristalin, İnce Film) daha verimli olacağını analiz et. Bu analizi, şehrin genel iklim koşulları (örneğin sıcaklık, bulutluluk oranı) ile panel tiplerinin performans karakteristiklerini (örneğin sıcaklık katsayısı) ilişkilendirerek yap ve bu bilgiyi önerilerinden biri olarak sun.

    Yanıtını, 'recommendations' adında bir anahtar içeren ve bu anahtarın değerinin her biri kısa bir ipucu olan bir dizi dizeden (string array) oluştuğu bir JSON nesnesi olarak döndür. 5-7 arası ipucu ver.

    Kullanıcı Bilgileri:
    - Şehir: ${userInput.sehir}
    - Seçilen Panel Tipi: ${userInput.panelTipi}
    - Panel Alanı: ${userInput.alan} m²
    - Sistem Verimliliği: %${userInput.verimlilik}

    Hesaplama Sonuçları:
    - Yıllık Güneşlenme: ${results.yearlySunshineHours.toFixed(0)} saat
    - Yıllık Enerji Üretimi: ${results.yearlyEnergyKwh.toFixed(0)} kWh
    - Yıllık Tasarruf: ${results.yearlySavingsTl.toLocaleString('tr-TR')} TL
  `;

  try {
    const response = await ai!.models.generateContent({
      model: "gemini-2.5-flash-preview-04-17",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    let jsonStr = response.text.trim();
    const fenceRegex = /^```(\w*)?\s*\n?(.*?)\n?\s*```$/s;
    const match = jsonStr.match(fenceRegex);
    if (match && match[2]) {
      jsonStr = match[2].trim();
    }
    
    const parsedData = JSON.parse(jsonStr);

    if (parsedData && Array.isArray(parsedData.recommendations)) {
      return parsedData.recommendations;
    }

    return [];
  } catch (error) {
    console.error("Error getting recommendations from Gemini:", error);
    throw new Error("Yapay zeka önerileri alınırken bir hata oluştu.");
  }
};

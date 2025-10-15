import { PanelDataMap } from './types';

export const PANEL_DATA: PanelDataMap = {
  // Yaygın Kristal Silikon Paneller
  "Polikristalin": { verimlilik: 0.18, fiyat: 1500 },
  "Monokristalin": { verimlilik: 0.22, fiyat: 2000 },
  // Gelişmiş Kristal Silikon Paneller
  "PERC": { verimlilik: 0.23, fiyat: 2100 },
  "TOPCon": { verimlilik: 0.24, fiyat: 2500 },
  "Bifacial": { verimlilik: 0.22, fiyat: 2400 },
  "Hibrid": { verimlilik: 0.25, fiyat: 2200 },
  // İnce Film Teknolojileri
  "İnce Film": { verimlilik: 0.14, fiyat: 1000 },
  "CIGS": { verimlilik: 0.17, fiyat: 1800 }
};

export const TURKIYE_ILLER: string[] = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara", "Antalya", "Artvin", "Aydın",
  "Balıkesir", "Bartın", "Batman", "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa",
  "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ", "Erzincan", "Erzurum",
  "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkâri", "Hatay", "Iğdır", "Isparta", "İstanbul", "İzmir",
  "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kırıkkale", "Kırklareli", "Kırşehir", "Kilis",
  "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş", "Nevşehir",
  "Niğde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas", "Şanlıurfa",
  "Şırnak", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat", "Zonguldak"
];
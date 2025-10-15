
☀️ Güneş Paneli Enerji Hesaplama ve Analiz Uygulaması

Bu proje, React + TypeScript kullanılarak geliştirilen, kullanıcıların konum, panel tipi, çatı alanı ve diğer parametrelere göre güneş enerjisi üretimini, maliyet analizini ve geri dönüş süresini hesaplayabildiği bir web uygulamasıdır.

Amaç, sürdürülebilir enerjiye geçişte bireylerin ve kurumların veriye dayalı kararlar almasını desteklemektir.

🚀 Özellikler
🌞 Enerji Üretim Hesaplama: Şehir bazlı güneşlenme sürelerine göre tahmini enerji üretimi.
💸 Maliyet & Geri Dönüş Analizi: Kurulum maliyeti, yıllık kazanç ve yatırım geri dönüş süresi hesaplama.
🔋 Depolama Sistemi Analizi: Batarya kapasitesi ve enerji depolama önerileri.
🏙️ Şehirler Arası Karşılaştırma: Farklı şehirlerin enerji potansiyelini karşılaştırmalı olarak görüntüleme.
🧠 Yapay Zeka Destekli Öneriler: Gemini API üzerinden akıllı öneri sistemi (örneğin optimum panel tipi seçimi).
📬 Geri Bildirim Sistemi: Kullanıcıların e-posta aracılığıyla uygulamaya öneri göndermesi.




📦 gunes-paneli-hesaplama
├── components/        # UI bileşenleri
├── services/          # API servisleri
├── constants.ts       # Sabit değerler
├── types.ts           # Tip tanımlamaları
├── App.tsx            # Ana uygulama
├── index.tsx          # Giriş noktası
├── vite.config.ts     # Vite yapılandırması
└── package.json       # Bağımlılıklar


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
   
👩‍💻 Geliştirici: Esra Akgün

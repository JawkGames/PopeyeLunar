# Popeye Lunar
A civilian 3D lunar cargo and precision landing arcade game by Jawk Games. Deliver supplies to glowing landing pads, conserve fuel, and slow down before touching down. Six original moons with unique gravity and gusts; 30 missions including six final rescue runs. Stars, wardrobe, daily rewards, optional rewarded continues, bilingual English/Turkish and local progress.
Controls: arrow/WASD lateral steering, Space/up thrust, down brake, E spinach fuel boost; touch controls on mobile. Web rewards are clearly marked test simulation. Separate Android/iOS AdMob configurations.
Development: npm ci, npm test, npm run build, npm run check (Chromium path via CHROME_PATH). Capacitor Android/iOS: npx cap sync, Android Studio and Xcode. Real-device FPS and real ad serving are not verified. No store publication or signed build.

## Jawk Games — UI / ses ve AAB öncesi kontrol
- Mevcut kapak yükleme ilerledikçe soldan sağa renklenir. Web: sağ üst tam ekran / O; destekleyen tarayıcıda portre kilidi. Native: sistem çubukları gizlenir, iOS ana ekran çizgisi otomatik gizlenir.
- Ses ayarı: müzik + efekt → yalnız efekt → sessiz → ilk durum. Seçim kayıtlıdır. Arka plana geçince, odak kaybolunca veya tam ekran reklamdayken ses üretilmez.
- **AAB almadan önce** tüm oyun içi arayüz, öğretici, mesaj ve açıklamalar şu 16 dile çevrilip test edilecek: en-US, tr-TR, es-ES, fr-FR, de-DE, pt-BR, ru-RU, id, vi, ja-JP, zh-CN, ko-KR, hi-IN, ar, bn-BD, ur. Bu güncellemede çeviri yapılmadı. Dil seçimi açılır liste; mevcut İngilizce/Türkçe korunur. Popeye adı değişmez.
- Sesler mevcut projedeki özgün prosedürel efekt ve müzik kodudur (`src/audio.js`); yeni ses/görsel varlığı eklenmedi. Mağaza yayını veya AAB işlemi yapılmadı.
